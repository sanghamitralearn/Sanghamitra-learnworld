// Grade 4 misconception catalog: named misconceptions that the Grade 4 question bank's wrong
// options are tagged with (by convertG4Json.js). Matching works as in g9Misconceptions.js: the
// author's feedback is matched against `match` (first entry wins, error clause first, then the
// whole feedback). `family` is the consolidated family in
// Front/client/src/shared/misconceptionTaxonomy.js that `label` must map to;
// Server/test/g4Misconceptions.test.js checks it.
//
// The Grade 4 entries come first. After them come the general Grade 9 entries that also fit
// Grade 4 feedback (rounding, wrong operation, unfinished working …), with Grade 4 ids.
const G9 = require('./g9Misconceptions');

const G4_ENTRIES = [
  { id: 'G4-INVERSE', label: 'Inverse Operation Not Used to Check', family: 'reversed-operation',
    fix: 'Check a sum by taking one part from the total, and a difference by adding; to work back, undo each change with its inverse.',
    match: [/\binverse\b/i, /\bundoe?s?\b|undo each|undoing/i, /applies the changes forward|treats a gain as a loss|change not undone/i, /\bthe check\b|right check|answer is right/i] },
  { id: 'G4-MISSINGPART', label: 'Missing Part Found With the Wrong Operation', family: 'reversed-operation',
    fix: 'The missing part is the total take away the part you know; check by adding it back.',
    match: [/missing (part|number)/i, /total take away the part|part from the total|takes? the total from a part/i, /adds the (two )?(numbers|parts) shown/i] },
  { id: 'G4-NEARMULT', label: 'Adjustment Made the Wrong Way (Rounding and Compensating)', family: 'rounding-estimation',
    fix: 'Use the nearest ten, hundred or thousand, then put right the difference once, in the opposite direction to the change you made.',
    match: [/\badjust/i, /near multiple/i] },
  { id: 'G4-CARRY', label: 'Carry Missed or Doubled When Adding', family: 'computation-slip',
    fix: 'When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once.',
    match: [/\bcarr(y|ied|ies|ying)\b/i, /regroup in the sum|regrouped ten/i] },
  { id: 'G4-BORROW', label: 'Borrowing Error in Subtraction', family: 'computation-slip',
    fix: 'When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9.',
    match: [/\bborrow/i, /regroup/i, /smaller digit from the larger/i, /\b(tens|hundreds) (was )?(dropped|went down|down) (again|twice)|reduced the tens/i,
      /9 is needed|9 from every digit|must make 10|10 from every digit/i] },
  { id: 'G4-DIGITORDER', label: 'Digits Arranged in the Wrong Order', family: 'place-value',
    fix: 'For the largest number put the largest digit in the greatest place; for the smallest, the smallest non-zero digit goes first.',
    match: [/smallest first|largest first|digits are written|in the order (they stand|the parts are given)/i, /wrong way round|swapped|swaps the digits|wrong order/i] },
  { id: 'G4-PLACEVALUE', label: 'Place Value Confused (Digit Value)', family: 'place-value',
    fix: 'Name each digit\'s place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place.',
    match: [/\bplace value|place-value/i, /\b(ones|tens|hundreds|thousands|lakhs?) place\b/i, /zeros? (too many|too few)|zeros? after it|which has \d+ zeros?|one zero too/i,
      /one place (too|to the)|place too (low|high)|too far to the left|one place too small|written one place too far|shifted one place|spare nought|three noughts/i,
      /digits? too (many|few)|wrong number of digits|\d+-digit number|full \d-digit|six-digit number/i, /are the digits, not|value of the (new )?digit|its value is|stands for|worth/i,
      /place that gives|its place, not its value|digits to the right of|holds a place|teen number/i,
      /places? with no part|zero place|zero in the|leaves out a zero|zero (in the number )?was dropped|zero is (in the wrong place|put)|zero as it is/i,
      /thousand as hundred|factor of ten|ten times|tens as \d+ ones/i, /line(s)? (a number )?up under the wrong place|line up the places|lining the places up/i] },
  { id: 'G4-MONEY', label: 'Money Value Miscounted (Notes and Coins)', family: 'units-measures',
    fix: 'Multiply the number of notes or coins by the value of each one, then add the amounts.',
    match: [/notes? of ₹|coins? of ₹|each ₹ ?\d+ note/i, /amount paid|price of one item|money given/i] },
  { id: 'G4-NEGATIVE', label: 'Negative Number Error (Temperature)', family: 'negatives-signs',
    fix: 'Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative.',
    match: [/(below|above|past|through|to) zero|warmest|coldest|warmer|colder|\bdegrees?\b|temperature|thermometer|readings?/i, /wrong sign|without its sign/i, /\bnegative\b|\bpositive\b/i] },
  { id: 'G4-NUMLINE', label: 'Number Line Reading Error', family: 'coordinates-graphs',
    fix: 'Work out how much one gap between marks is worth, then count the gaps from a labelled number.',
    match: [/\bmarks?\b/i, /unlabelled|labelled number/i, /\bhops?\b/i, /middle of the line|end of the line|other end/i, /halfway is|half the distance|half of the sum/i] },
  { id: 'G4-STEPCOUNT', label: 'Counting Pattern Step Misapplied', family: 'patterns-sequences',
    fix: 'Find the size of one step, check the direction (up or down), and count the steps one at a time.',
    match: [/\bsteps?\b/i, /goes the wrong way|counts? (forward|back|in ones)|count goes|count starts/i, /\bthe gap\b|number (before|after) the gap|first number (shown|of the count)|last number (shown|given)/i] },
  { id: 'G4-ORDER', label: 'Numbers Compared or Ordered Incorrectly', family: 'guess-no-check',
    fix: 'Compare the number of digits first, then the digits place by place from the left.',
    match: [/digit sum/i, /first digit only|leading digits|first digit is the same|next digits|ranks? by|ranking/i, /opposite order|order from warmest|neighbouring (numbers|points)/i, /\bbetween\b|outside the two|above the range|below the range/i, /second greatest|third greatest/i,
      /(hundreds|thousands) digit is above|are equal|not the same number|sign of size/i] },
  { id: 'G4-CLUE', label: 'Clue Not Checked (Number Puzzle)', family: 'guess-no-check',
    fix: 'Test your answer against every clue, one at a time, before choosing it.',
    match: [/\bclues?\b/i, /every condition|other condition/i, /\beven\b|\bodd\b/i, /digit twice|digit more than once|digits must be different/i] },
  { id: 'G4-PAIRS', label: 'Adding in a Good Order Not Used (Method Choice)', family: 'rule-misapplied',
    fix: 'Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers.',
    match: [/\bpairs?\b|pairing|make 100|makes 100/i, /\bmethod\b|quickest/i] },
  { id: 'G4-DOUBLE', label: 'Number Counted Twice or Left Out', family: 'counting-off-by-one',
    fix: 'Tick each number as you use it, so every number is used exactly once.',
    match: [/\btwice\b|a second time/i, /leaves out (one|two|a whole)|uses only some|only one of the amounts|one item only|two of the items|one column only/i] }
];

// Entries for Ch3 (multiplication and division) and Ch4 (factors, multiples and patterns),
// matched before the Ch1-2 entries above.
const G4_CH34 = [
  { id: 'G4-COUNTEREX', label: 'Claim Accepted Without Checking It', family: 'guess-no-check',
    fix: 'To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it.',
    match: [/\bclaims?\b|statement|workings? (that has|are right|is right)|both workings/i, /proves? (him|her)|cannot (prove|test)|says nothing about|shows? (him|her|kiran|meena|nikhil|vijay|lakshmi) (is )?wrong/i] },
  { id: 'G4-DIVTEST', label: 'Divisibility Test Misapplied', family: 'factors-multiples',
    fix: 'Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00.',
    match: [/test for \d+|divisible by|\bending (in )?\d|ends? in 00|last two digits|final zeros?|ending zero/i] },
  { id: 'G4-PARITY', label: 'Odd or Even Judged by the Wrong Digit', family: 'place-value',
    fix: 'Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd.',
    match: [/\b(odd|even)\b/i, /parity/i] },
  { id: 'G4-REPEAT', label: 'Repeating Pattern Position Miscounted', family: 'patterns-sequences',
    fix: 'Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item).',
    match: [/\bgroups? (of|has|holds|repeats|ends|finishes|begins|starts)\b|\bthe group\b|full groups/i, /\bbeads?\b|\blights?\b|\bshapes?\b/i] },
  { id: 'G4-SQUARE', label: 'Square Number Confused', family: 'powers-roots',
    fix: 'A square number is a number times itself, like 6 × 6 = 36; the two factors must be equal.',
    match: [/\bsquares?\b|times itself|factors must be equal|two equal factors/i] },
  { id: 'G4-FACTFAMILY', label: 'Wrong Inverse Fact Used (Fact Family)', family: 'reversed-operation',
    fix: 'A fact family keeps the same three numbers: 3 × 7 = 21, 21 ÷ 3 = 7, 21 ÷ 7 = 3. Read the fact backwards to divide.',
    match: [/fact family|family of \d/i, /divisor itself|read backwards|swaps the missing number|product where a factor belongs|number of the fact/i] },
  { id: 'G4-DOZEN', label: 'Dozen Counted as Ten (Unit Conversion)', family: 'units-measures',
    fix: 'A dozen is 12, not 10: multiply the number of dozens by 12.',
    match: [/dozens?/i] },
  { id: 'G4-REMAINDER', label: 'Remainder Dropped or Misplaced (Division)', family: 'missing-step',
    fix: 'Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group.',
    match: [/remainder|left over|leftover|\br \d/i, /quotient|part-full|rounds up a second time|rounds down and leaves/i] },
  { id: 'G4-MULTIPLES', label: 'Multiple Missed When Counting in a Table', family: 'factors-multiples',
    fix: 'Count in the table from the start (8, 16, 24 …) and check the number is actually said.',
    match: [/counting in \w+|counts? in \w+s\b|the \w+ count|\bmultiples? of\b|times table|\btable\b(?! (fact|row))/i] },
  { id: 'G4-FACTORS', label: 'Factor Left Off the List (or a Non-factor Added)', family: 'factors-multiples',
    fix: 'List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over.',
    match: [/\bfactors?\b|factor pair|divides? exactly|ignored the remainder/i] },
  { id: 'G4-TABLES', label: 'Times-Table Fact Recalled Wrongly (Calculation Slip)', family: 'computation-slip',
    fix: 'Say the table fact slowly or count up in the table, then check it with the inverse.',
    match: [/table fact|table row|row off|recalls one table fact/i, /\b(Took|Multiplied) \d+ × \d+ as \d+|\bUsed \d+ × \d+ = \d+ in place of/i, /one digit of the (product|working)/i,
      /\bMultiplied \d+ (×|by) \d+(,| and got)|\bTook \d+ (÷|into) \d+ as|one group too many/i] },
  { id: 'G4-RULE', label: 'Sequence Rule Misread', family: 'patterns-sequences',
    fix: 'Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide.',
    match: [/\bgaps?\b|\bthe rule\b|\bjump\b/i] },
  { id: 'G4-ZERO', label: 'Zeros Placed Wrongly (Place Value)', family: 'place-value',
    fix: 'Multiply the plain numbers, then count every zero back on; a 0 in the middle of a number does not make it a multiple of 10.',
    match: [/\bzero after|extra zero|0 in the middle|0 inside|0 at the end|in the middle of \d+/i] },
  { id: 'G4-SPLIT', label: 'Partial Product Missed or Misplaced', family: 'missing-step',
    fix: 'Split the number by place, multiply every part, and add all the parts; the tens row ends in 0.',
    match: [/partial products?|ones part|the split|splits? the number|tens row|ones row|keeps one part whole|multiplies by the ones digit only/i] }
];

// Entries for Ch5 (fractions), matched right after the error-location / wrong-question entries.
const G4_CH5 = [
  { id: 'G4-FRACADD', label: 'Denominators Added as Well as Numerators', family: 'fractions',
    fix: 'When the pieces are the same size, add or subtract the numerators and keep the denominator: 3/8 + 4/8 = 7/8.',
    match: [/denominators? as well|added the (two |three )?denominators/i] },
  { id: 'G4-WHOLECAP', label: 'Fraction Total Capped at One Whole', family: 'fractions',
    fix: 'A fraction can be more than one whole: 8/12 + 7/12 = 15/12, which is one whole and 3/12 more.',
    match: [/most a fraction can show|capped the total|looked impossible|stopped at one whole|squares past|idlis past|only the \w+ past/i] },
  { id: 'G4-FRACLINE', label: 'Number Line Steps Miscounted', family: 'counting-off-by-one',
    fix: 'Count the equal steps (the spaces), not the marks, from the 0 end; work out what one step is worth before counting.',
    match: [/\b(steps?|marks?|spaces?)\b|from the 0|the (0|1) (end|line|mark)|\d m (line|mark|end)|halfway|top downwards|highest level|reading from the|read the (jug|ribbon)|towards 0/i] },
  { id: 'G4-MIXED', label: 'Mixed Number Converted Wrongly (Wholes and Parts)', family: 'fractions',
    fix: 'Divide the numerator by the denominator: the quotient is the number of wholes, the remainder goes over the same denominator. To go back, wholes × denominator + numerator.',
    match: [/quotient|remainder|whole-number part|number of full (jars|bottles|overs|strings)|count of (full |whole )?(jars|bottles|overs)|as the number of (full )?(jars|bottles|overs)|(string|bottle|over|jar)s? (twice|a second time)|second (bottle|watermelon) as (if it were )?(already )?full|filled the second|into (one more|\d+) whole|whole number \d+ to the numerator|by the numerator \d+ rather than by the denominator|\d+ (full|whole) (overs?|jars?|bottles?)|over the numerator|leftover (thirds|bowl|quarters|parts)|once only|over and a bit|full string|loose beads|how many (jars|bottles) are full/i] },
  { id: 'G4-COMPAREFRAC', label: 'Fractions Compared by One Number Only', family: 'fractions',
    fix: 'Compare fractions with the same denominator by their numerators; otherwise write them over a common denominator first (3/4 = 6/8).',
    match: [/(compared|ordered|ranked|sorted|judged|singled out|matched)( only)? (the |by )?(their )?(two )?(equal )?(top|bottom) numbers?|(top|bottom) numbers? (alone|by themselves|on their own)|same number on top|compared (only )?the (denominators|numerators)|(bigger|larger|smaller) bottom number|falls? short of|fall(s|ing)? short|short of a whole|shortages?|same side of a half|against half a|only the denominators|the slices left instead|weighed up the size of one piece|offset the smaller piece|by eye|doubled the whole share|counted slices without|ranked the two|smaller top number|3 on top with|bowlers on each side|the same size" and/i] },
  { id: 'G4-EQUIV', label: 'Equivalent Fraction Built Wrongly (Add or Multiply One Number)', family: 'fractions',
    fix: 'An equivalent fraction multiplies (or divides) the top and the bottom by the same number: 2/5 = 4/10. Adding to both changes the amount.',
    match: [/above (the line )?and (\d+ )?below|(added|adding) \d+ (to|above)|to (both|each)( of the two)? numbers|to the top and|both numbers|left the top|top number (alone|unchanged|standing|stayed|never changed)|copied the \d+ on top|left the \d+ (on top|standing|below)|multiplied the bottom number|doubled (only )?the bottom number|only the bottom number|halved the \d+ (above|on top)|bottom number (grew|rose|had)|growth of the bottom|old bottom number|new (top|bottom) number|multiplier|equivalen|subtraction does not build|taking away does not build|no form in|divides? into \d+|largest bottom number|bottom number (available|above|lying)|two different multipliers|opposite directions|move the same way|difference between the two bottom|answer on top|as the top number|unchanged fraction|multiplying done|link|\bbands?\b|\btiles?\b|wrote the \d+ again|inside each fraction|across the line|one bottom number from the other|doubling both numbers|doubled both numbers|divided the bottom number|halved the \d+ because the top/i] },
  { id: 'G4-FRACWHOLE', label: 'Fraction Written Over the Wrong Whole (Denominator)', family: 'fractions',
    fix: 'The denominator counts all the equal parts of the whole; the numerator counts the parts you are asked about.',
    match: [/as the (total|whole)|instead of over|rather than over|not over the|over the \d+ (\w+ )?(left|plain|kept|remain|eaten|taken|empty|coloured|yellow|holding|starred|filled|sections of the outer)|wrote .* over|underneath as the total|as the number of parts|count over|used \d+ as the total|whole over as \d+|setting one group of parts against/i] },
  { id: 'G4-FRACQTY', label: 'Fraction of an Amount Found Wrongly (Equal Groups)', family: 'fractions',
    fix: 'To find 3/4 of 36, share 36 into 4 equal groups (9 each) and take 3 of them (27). To find the whole from a part, find one part first.',
    match: [/\bgroups?\b|one (part|sixth|eighth|fifth|third|quarter|tenth|twelfth)\b|single part|a single group|shared .* by the|by the (\d+ )?(on top|above the line|top number)|the \d+ (on top|above the line)|instead of (splitting|dividing|making|sharing|building|cutting|arranging)|rather than (splitting|dividing|making|sharing|building|cutting)|(took|lifted|removed|crossed off|counted|knocked|deducted|subtracted) \d+ (\w+ )?(out of|off|away|from)|took away \d+|as (pages|marbles|ladoos|bananas) to (take away|remove)|share (is )?finished|after sharing|tacked the|added the \d+ (back on|to the)|not blue|not green|not lemon|besan|rava|jars? which|both numbers of the fraction on|two bottom numbers together|pile|parts outside|parts? (which|that) (are|have) not|leftover ladoos|one banana among/i] },
  { id: 'G4-UNEQUAL', label: 'Parts Not Checked for Equal Size', family: 'guess-no-check',
    fix: 'A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part.',
    match: [/\bsizes?\b|same size|one size|matching (pieces|sets|pairs)|match(es)? in size|bigger than (the rest|a small)|pattern of sizes|wedge|\bfolds?\b|fold lines|lines cross|different wholes|wholes differ|size of each (cake|pizza)|smaller (cake|pizza)|larger pizza|without checking|look like halves|small (pieces|sections)|big (piece|section)/i] }
];

// Entries for Ch6 (decimals, percentages and ratio).
const G4_CH6 = [
  { id: 'G4-PERCENT', label: 'Percentage Read as a Plain Number', family: 'percent-ratio',
    fix: 'A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing.',
    match: [/percent|\\%|%|in every (hundred|100)|percentage/i] },
  { id: 'G4-RATIO', label: 'Ratio Scaled by Adding Instead of Multiplying', family: 'percent-ratio',
    fix: 'Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9.',
    match: [/one for one|trade one|\bfactor\b|scal|recipe|ratio|\bwalls?\b|\bpanels?\b|\brows?\b|\bbeds?\b|\bguests?\b|\bpatches\b|\btrays?\b|\bcolours?\b|one (wall|panel|row|bed|guest|patch)'?s? share|lemon saplings|rose saplings/i] },
  { id: 'G4-DECROUND', label: 'Rounded to the Wrong Whole Number', family: 'rounding-estimation',
    fix: 'Look only at the tenths digit: 5 or more rounds up, less than 5 keeps the whole number. Round once, straight to the whole number.',
    match: [/halfway|next whole|digit (that follows|after) the point (by itself|alone|on its own|out of the number)|offered it alone|on its own, so|took a \w+ down|pushed the|lifted every|carried every|sent (every|the)|digit in front of the point to decide|nearer|near enough|cut the digits|keeping the \d+ already|fall away|let everything after|kept only the whole|whole (kilograms|metres|millimetres) (standing )?(already written|in front)/i] },
  { id: 'G4-SHIFT10', label: 'Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100)', family: 'place-value',
    fix: '× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing.',
    match: [/(one|two|three) places?|annexed a zero|moved (every|each|the|both|only)|slid the digits|digits (one|two) place|moving (its|the) digits|moving the digit|rather than moving|instead of moving|instead of multiplying|instead of taking ten lots|ten lots|10 (drums?|bottles?|reels?|boxes|bricks|strings|crates|stacks) to one|whole (litres|kilograms|metres) by 10/i] },
  { id: 'G4-DECCOMPARE', label: 'Decimals Compared as Whole Numbers', family: 'place-value',
    fix: 'Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger.',
    match: [/as whole numbers|numerals?|digits after the point only|compared the (whole|digits|first digit|tenths digit)|judged the masses by|fewer digits|more digits|shortest|shorter|longer|largest digit|last digit|digit after the point( alone|\b.*largest)|the zero (in|fall)|let the zero|dropped the zero|ignored the zero|zero .* fall|by the digits? after|the first digit after the point alone|tenths digit (alone|only)|whole (metres|kilograms|millimetres) only|places tell|two-place|number of places|bigger digit|biggest number|lightest .* rather|shortest jump rather|longest jump rather|wettest first|longest first|reverse|opposite|the other way|turned? the comparison/i] },
  { id: 'G4-HALFDOUBLE', label: 'Only Part Doubled or Halved (Calculation Slip)', family: 'computation-slip',
    fix: 'Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more.',
    match: [/standing|copied the \d+ (tenths|hundredths) (down|across|straight)|threw away|left the odd|dropping the leftover|left (it|them|the \d+ \w+) out of the (doubling|halving|cutting|sharing)|halved only|doubled only|out of the (doubling|halving|cutting|sharing)|halving|doubling|halved|doubled|lost the tenth|dropped the tenth|carries|carried|tens carried/i] },
  { id: 'G4-DECALIGN', label: 'Decimal Places Not Lined Up (Adding and Subtracting)', family: 'place-value',
    fix: 'Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short.',
    match: [/exchanged (a|for)|without exchang|skips both exchanges|instead of exchanging|(read|treated) (the|it) [\w ]*as \d+\.\d+|as \d+\.\d+ (kg|m|metres|kilograms|millimetres)|its \d+ (read|placed|dropped)|left (its|the) \d+ (tenths|hundredths)|left both tenths|counted (on|back)|stopped at the whole|took away only|added only|added the whole|took away the whole|treating \d+\.\d+ (metres|kg) as/i] },
  { id: 'G4-DECPLACE', label: 'Tenths and Hundredths Confused (Decimal Place Value)', family: 'place-value',
    fix: 'After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped.',
    match: [/tenths?|hundredths?|the point|columns?|\bzero\b|ones|whole (number|grams|litres|kilometres|millimetres)/i] }
];

// Grade 4 wording that the reused general entries should also catch.
const EXTRA_MATCH = {
  // Error-location items: the "why" clause starts "Step 2 is …" or names a step.
  'G9-STEP': [/\bStep \d/, /first (mistake|error|wrong step)|no mistake/i],
  'G9-WRONGQ': [/not the one asked about|is the total, not|not the digit that makes/i],
  'G9-WRONGOP': [/takes? (the \w+|one \w+) away|but they are added/i]
};

// General Grade 9 entries that also fit Grade 4 feedback, in their Grade 9 order.
const REUSED = ['G9-STEP', 'G9-WRONGQ', 'G9-OPSWAP', 'G9-ROUND', 'G9-DECIMAL', 'G9-TIME', 'G9-UNITS', 'G9-PARTIAL', 'G9-REARRANGE',
  'G9-SIGN', 'G9-SWAP', 'G9-COUNT', 'G9-COMPARE', 'G9-INCOMPLETE', 'G9-WRONGOP', 'G9-ARITH', 'G9-CONSTRAINT'];
const g9 = Object.fromEntries(G9.map((e) => [e.id, e]));
const reused = (id) => {
  if (!g9[id]) throw new Error(`g4Misconceptions: no Grade 9 entry ${id}`);
  const { late, ...e } = g9[id];
  return { ...e, id: id.replace(/^G9-/, 'G4-'), match: [...e.match, ...(EXTRA_MATCH[id] || [])] };
};
const byId = Object.fromEntries(G4_ENTRIES.map((e) => [e.id, e]));

// Matching order (first match wins): error location, wrong question and explicit "instead of"
// first; then the Ch3-4 entries; then checking, missing parts, compensating, number clues and rounding; then the other Grade 4
// entries; then the remaining general ones.
const build = (withCh34) => [
  ...['G9-STEP', 'G9-WRONGQ', 'G9-OPSWAP'].map(reused),
  ...(withCh34 ? G4_CH34 : []),
  byId['G4-INVERSE'], byId['G4-MISSINGPART'], byId['G4-NEARMULT'], byId['G4-CLUE'], reused('G9-ROUND'),
  ...G4_ENTRIES.filter((e) => !['G4-INVERSE', 'G4-MISSINGPART', 'G4-NEARMULT', 'G4-CLUE'].includes(e.id)),
  ...REUSED.filter((id) => !['G9-STEP', 'G9-WRONGQ', 'G9-OPSWAP', 'G9-ROUND'].includes(id)).map(reused)
];
const FALLBACK = {
  id: 'G4-OTHER', label: 'Not Yet Grouped (Grade 4)', family: 'other',
  fix: G9.FALLBACK.fix, match: []
};
// Ch1-2 were tagged before the Ch3-4 entries existed and keep their original catalog.
const CH12 = Object.assign(build(false), { FALLBACK });

// Ch3-4 catalog.
const CH34 = Object.assign(build(true), { FALLBACK });

// Ch5 and Ch6 each get their own entries first, then only the general entries that fit their
// wording (the whole-number entries such as squares, repeating patterns or temperature would
// misfire on words like "squares of chocolate", "beads" or "readings").
const GENERAL = () => [
  reused('G9-INCOMPLETE'), reused('G9-WRONGOP'), reused('G9-COMPARE'), reused('G9-COUNT'),
  byId['G4-DOUBLE'], reused('G9-ARITH'), byId['G4-INVERSE']
];
// In Ch5 the general "rather than / instead of" wording mostly describes a fraction slip, so the
// fraction entries go before the wrong-question and swapped-operation entries.
const CH5 = Object.assign([reused('G9-STEP'), ...G4_CH5, reused('G9-WRONGQ'), reused('G9-OPSWAP'), ...GENERAL()], { FALLBACK });
const CH6 = Object.assign([
  reused('G9-STEP'), G4_CH6[0], G4_CH6[1], reused('G9-ROUND'), G4_CH6[4], G4_CH6[2], byId['G4-CARRY'], G4_CH6[3], G4_CH6[5],
  byId['G4-BORROW'], ...G4_CH6.slice(6), reused('G9-WRONGQ'), reused('G9-OPSWAP'), ...GENERAL()
], { FALLBACK });

// Ch7-12 (measures, time, shapes, angles and position, data, problem solving). Each chapter gets
// its own entries, then only general entries: the whole-number entries above misfire on their
// wording ("square corner", "degrees", "squares on a bar chart", "all the way round").
const G4_CH7 = [
  { id: 'G4-UNITCHOICE', label: 'Unsuitable Unit Chosen for the Size Measured', family: 'units-measures',
    fix: 'Picture the thing next to one of each unit (a millimetre, a centimetre, a metre, a kilometre) and pick the unit that gives a sensible small number.',
    match: [/(picked|chose|used|gave) the (smallest|largest|biggest|unit)|unit (for|used for)|smallest unit|largest unit|estimated with|thousands of times too|too (big|small) a unit|unit (word|name)/i] },
  { id: 'G4-UNITCONV', label: 'Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly)', family: 'units-measures',
    fix: '1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1000 g, 1 litre = 1000 ml: change every amount to the smaller unit before working.',
    match: [/\b1000\b|by 100\b|\b100 (centimetres|metres|millilitres|grams)|hundred times|\bby 10\b|metres in a kilometre|changed only the unit|nothing was converted|without changing to one unit|one unit|small unit|unit grams/i,
      /read \d+(\.\d+)? (metres?|kilograms?|litres?) as \d+ (metres?|kilograms?|litres?) \d+|as \d+ (centimetres|grams|millilitres)\b|\d+ metres as \d+ centimetres/i] }
];
// Scale readings are matched before conversions: their feedback also quotes "× 100" step values.
G4_CH7.splice(1, 0, { id: 'G4-INSTRUMENT', label: 'Ruler, Jug or Dial Misread (Step Value in Units)', family: 'units-measures',
  fix: 'Find what one step between marks is worth, then count the steps from a printed number up to the end, the needle or the surface.',
  match: [/\bmarks?\b|needle|printed number|step size|step counts|top step|\bdial\b|surface|\bsteps? (above|below|up|down|short|from|past|to)\b|counted \d+ steps|did not count up/i] });
const G4_CH8 = [
  { id: 'G4-CLOCKREAD', label: 'Clock Face Misread (Past and To, Hour Hand)', family: 'units-measures',
    fix: 'Read the minute hand first ("past" on the right half, "to" on the left half), then the hour the hour hand has passed.',
    match: [/quarter (to|past)|minutes? (to|past) \d|hour hand|minute hand|half past|o'clock|pictured the hour/i] },
  { id: 'G4-24HOUR', label: '24-Hour Clock and a.m./p.m. Confused', family: 'units-measures',
    fix: 'For p.m. times after 12 noon add 12 to the hour; 12 midnight is 00:00. Write a.m. or p.m. with every 12-hour time.',
    match: [/a\.m\.|p\.m\.|24-hour|12-hour|midnight|noon|\badd(ed|ing)? (10|12) to the hour|hour away from 12|\b0\d\{?:\}?\d\d/i] },
  { id: 'G4-CALENDAR', label: 'Calendar Days Miscounted (Days, Weeks and Dates)', family: 'units-measures',
    fix: 'A week has 7 days; check how many days each month has (February 28, or 29 in a leap year) and decide whether the first and last days count.',
    match: [/\bdays?\b|\bweeks?\b|\bmonths?\b|leap|February|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|January|June|\bdate\b/i] },
  { id: 'G4-YEARS', label: 'Year Count Error (Ages and Calendar Years)', family: 'units-measures',
    fix: 'Take the earlier year from the later one; for ages, work out each person in turn from the clue that names them.',
    match: [/\byears?\b|older|younger|\bage\b|born/i] }
];
const G4_CH9 = [
  { id: 'G4-PERIMAREA', label: 'Perimeter and Area Confused', family: 'shape-geometry',
    fix: 'Perimeter is the distance all the way round (add every side); area is the surface covered (length × width, in square units).',
    match: [/length by the width|by width|side lengths|flat surface|surface covered|squares the mat covers|the area and not|area of the whole|instead of multiplying length|area\b.*\bnot\b|not\b.*\barea\b|corner squares twice/i] },
  { id: 'G4-PERIMSIDES', label: 'Perimeter With Sides Missing (Not All the Way Round)', family: 'missing-step',
    fix: 'Go all the way round the shape and add every side: a rectangle has two lengths and two widths.',
    match: [/(left|leaves|leaving) out (a|the|one|two|both|the other)?\s?(short|long|other|third)?\s?sides?\b|two sides only|three sides|other two sides|one long side and one short|only the length and the width|fence along two|one side was left/i] },
  { id: 'G4-VIEWNET', label: 'View or Net of a Solid Misread', family: 'shape-geometry',
    fix: 'Imagine standing where the viewer stands and draw only the faces that point at you; for a net, count one flat piece for every face.',
    match: [/\bviews?\b|from (the )?(top|front|above|side|back)|\bnets?\b|lid and the base as|could be seen/i] },
  { id: 'G4-PARPERP', label: 'Parallel and Perpendicular Lines Confused', family: 'shape-geometry',
    fix: 'Parallel lines stay the same distance apart and never meet; perpendicular lines meet at a square corner.',
    match: [/parallel|perpendicular|square corner|stay apart|never meet|meet at/i] },
  { id: 'G4-SOLIDCOUNT', label: 'Faces, Edges, Sides or Corners Miscounted', family: 'shape-geometry',
    fix: 'Count one kind at a time (sides, corners; for a solid, faces, edges and corners), ticking each as you go so none is missed or counted twice.',
    match: [/\bfaces?\b|\bedges?\b|\bcorners?\b|vertices/i] },
  { id: 'G4-SHAPENAME', label: 'Shape Named From Its Look, Not Its Properties', family: 'shape-geometry',
    fix: 'Name a shape from its properties: the number of sides, which sides are equal and whether the corners are square.',
    match: [/square|rectangle|triangle|circle|hexagon|pentagon|scalene|isosceles|equilateral|cube|cuboid|cylinder|cone|sphere|prism|equal sides|leaning|slanted|round shape|curved/i] }
];
const G4_CH10 = [
  { id: 'G4-GRIDCOUNT', label: 'Grid Lines Counted Instead of Steps', family: 'counting-off-by-one',
    fix: 'Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0.',
    match: [/grid lines?|lines? (standing|along each)|as the first step|gaps between|one step of the|one line before/i] },
  { id: 'G4-ANGLELINE', label: 'Angles on a Straight Line Not Totalled to 180 Degrees', family: 'shape-geometry',
    fix: 'Angles together on a straight line add up to 180 degrees: take the angles you know away from 180.',
    match: [/\b180\b|straight line|on a line|off the (bar|ground|road)/i] },
  { id: 'G4-PROTRACTOR', label: 'Angle Read on the Wrong Protractor Ring', family: 'shape-geometry',
    fix: 'Start from the ring that reads 0 on the arm lying along the base line, then count on to the other arm.',
    match: [/outer|inner|protractor|mark (above|below)|reading between|one mark too far|wrong scale|\bscales?\b/i] },
  { id: 'G4-REFLECT', label: 'Reflection or Translation Moved Wrongly', family: 'shape-geometry',
    fix: 'A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up.',
    match: [/mirror|reflect|slid|slide|moved the \d+ steps|carried (it )?across|halfway number|work(ing)? backwards/i] },
  { id: 'G4-COORD', label: 'Coordinates Read in the Wrong Order (Across and Up)', family: 'coordinates-graphs',
    fix: 'The first number is how far across, the second how far up: "along the corridor, then up the stairs".',
    match: [/across number|up number|first number|second number|across measurement|up measurement|numbers? of the (pair|swing)|\bpair\b|other way round/i] },
  { id: 'G4-ROTSYM', label: 'Order of Rotational Symmetry Miscounted', family: 'shape-geometry',
    fix: 'Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once.',
    match: [/\bturns?\b|positions?|fits onto|starting position|\b360\b/i] },
  { id: 'G4-SYMLINE', label: 'Lines of Symmetry Miscounted', family: 'shape-geometry',
    fix: 'Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly.',
    match: [/\bfolds?\b|folded|symmetry|layers?|\bcuts?\b/i] },
  { id: 'G4-ANGLESIZE', label: 'Angle Size Misjudged (Acute, Right or Obtuse)', family: 'shape-geometry',
    fix: 'Compare the angle with a right angle (90 degrees): smaller is acute, between 90 and 180 is obtuse.',
    match: [/right angle|acute|obtuse|reflex|degrees|halfway|half of 90|opening|bigger one|smaller opening/i] }
];
const G4_CH11 = [
  { id: 'G4-TALLY', label: 'Tally Marks Miscounted (Groups of Five)', family: 'counting-off-by-one',
    fix: 'Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks.',
    match: [/tally|groups? of five|five marks|loose marks|single marks?/i] },
  { id: 'G4-CHANCE', label: 'Chance Judged Without Checking Every Outcome', family: 'guess-no-check',
    fix: 'Compare how many of each kind there are: more of a kind means more likely; none means impossible; all of one kind means certain.',
    match: [/likely|certain|impossible|chance|spinner|\bpicks?\b|without looking|outnumber/i] },
  { id: 'G4-MODE', label: 'Mode Confused With the Largest Value or a Majority', family: 'coordinates-graphs',
    fix: 'The mode is the value that appears most often; it need not be more than half, and it is not the biggest value.',
    match: [/\bmode\b|more than half|biggest size/i] },
  { id: 'G4-KEY', label: 'Pictogram Key Not Used', family: 'coordinates-graphs',
    fix: 'Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that.',
    match: [/\bkey\b|symbols?|circles?|half (square|circle|symbol)|stands for/i] },
  { id: 'G4-LINEGRAPH', label: 'Line Graph Read Wrongly (Level Parts and Corners)', family: 'coordinates-graphs',
    fix: 'Read each corner across to the side axis; a level part means no change, a rising part an increase.',
    match: [/\blevel\b|\bcorners?\b|the line|line ends|half way between the|between the two readings/i] },
  { id: 'G4-BARHEIGHT', label: 'Bar Height Read Without the Value of One Grid Line', family: 'coordinates-graphs',
    fix: 'Work out what one square on the side axis stands for, then read the top of the bar across to the axis.',
    match: [/squares?|grid line|\bbars?\b|\baxis\b|\bchart\b/i] },
  { id: 'G4-SURVEY', label: 'Survey Steps Put in the Wrong Order (Data Collection Method)', family: 'rule-misapplied',
    fix: 'Decide the question, ask everyone, record with a tally, then count and show the results.',
    match: [/asked about|asking|\bsurvey\b|yes or no|before the asking/i] }
];
const G4_CH12 = [
  { id: 'G4-BRACKETS', label: 'Brackets Not Worked First (Order of Working)', family: 'order-brackets',
    fix: 'Work out brackets first, then multiply and divide, then add and subtract from left to right.',
    match: [/bracket|from the left|multiplied first|added first|left to right/i] },
  { id: 'G4-CHECKMETHOD', label: 'Check That Proves Nothing (Same Working Repeated)', family: 'guess-no-check',
    fix: 'Check with a different calculation, usually the inverse: check a subtraction by adding, a division by multiplying.',
    match: [/repeated the same|nothing is proved|is not the error|so the first step is right|any error would/i] },
  { id: 'G4-STORY', label: 'Word Problem Matched to a Number Sentence That Does Not Fit', family: 'misreads-question',
    fix: 'Say what each number in the story stands for and what is being found, then write the sentence that does exactly that.',
    match: [/\bstory\b|every number in the/i] },
  { id: 'G4-ESTIMATE', label: 'Estimate and Exact Answer Mixed Up', family: 'rounding-estimation',
    fix: 'An estimate rounds every number first and gives the size; an exact answer uses the numbers as given.',
    match: [/exact numbers|asks for an estimate|took the estimate as the answer|estimate only shows/i] }
];
// Story-problem slips common to Ch7-12 (Ch1-6 keep their catalogs unchanged).
const G4_STORY = [
  { id: 'G4-STOPPED', label: 'Last Step Missing (Stopped Too Soon)', family: 'missing-step',
    fix: 'Before answering, reread what the question asks for and check that your last number is that, not a halfway result.',
    match: [/\bstopped\b|did not (share|halve|add|take|multiply|divide)|never (took|used|added|shared|halved|doubled|multiplied|taken|carried)|before (taking|adding|halving|sharing|multiplying|doubling)|forgot to (take|add|share)/i] },
  { id: 'G4-JOINTAKE', label: 'Added Where the Story Takes Away (or the Reverse)', family: 'reversed-operation',
    fix: 'Ask whether the amount gets bigger or smaller in the story: "left", "used" and "cut off" take away; "more" and "altogether" add.',
    match: [/must be less than|should be taken away|where (it|they) should be|(added|put) the [\w ]+ (to|on top of) the|added the \d+ [\w ]+ to|joined the whole and the part|reverse of what was asked/i] },
  { id: 'G4-EQUALGROUPS', label: 'Addition Instead of Multiplication for Equal Groups', family: 'reversed-operation',
    fix: 'Equal groups (trays, tickets, rows of the same size) are multiplied: number of groups × size of one group.',
    match: [/(added|put) the (number of [\w ]+|seats|trays|pens|tickets|price)[\w ,]* (to|and) the|price by itself|equal groups|found by multiplying|are multiplied|has to be paid for separately/i] }
];
const GENERAL_TAIL = () => [
  reused('G9-WRONGQ'), ...G4_STORY, reused('G9-INCOMPLETE'), reused('G9-WRONGOP'), reused('G9-COMPARE'), reused('G9-COUNT'),
  byId['G4-DOUBLE'], byId['G4-CARRY'], byId['G4-BORROW'], reused('G9-ARITH'), byId['G4-INVERSE']
];
const CH7 = Object.assign([reused('G9-STEP'), ...G4_CH7, reused('G9-ROUND'), reused('G9-OPSWAP'), ...GENERAL_TAIL()], { FALLBACK });
const CH8 = Object.assign([reused('G9-STEP'), G4_CH8[0], G4_CH8[1], reused('G9-OPSWAP'), G4_CH8[2], G4_CH8[3], reused('G9-TIME'), ...GENERAL_TAIL()], { FALLBACK });
const CH9 = Object.assign([reused('G9-STEP'), ...G4_CH9, reused('G9-OPSWAP'), ...GENERAL_TAIL()], { FALLBACK });
const CH10 = Object.assign([reused('G9-STEP'), ...G4_CH10, reused('G9-OPSWAP'), ...GENERAL_TAIL()], { FALLBACK });
const CH11 = Object.assign([reused('G9-STEP'), ...G4_CH11, reused('G9-OPSWAP'), ...GENERAL_TAIL()], { FALLBACK });
const CH12CAT = Object.assign([reused('G9-STEP'), ...G4_CH12, reused('G9-ROUND'), reused('G9-OPSWAP'), byId['G4-MISSINGPART'],
  ...GENERAL_TAIL(), reused('G9-TIME'), reused('G9-UNITS')], { FALLBACK });

// The full catalog: every entry once.
module.exports = [...CH34, ...G4_CH5, ...G4_CH6, ...G4_CH7, ...G4_CH8, ...G4_CH9, ...G4_CH10, ...G4_CH11, ...G4_CH12, ...G4_STORY];
module.exports.FALLBACK = FALLBACK;
module.exports.forChapter = (chapterKey) => {
  if (/^ch0[12]-/.test(chapterKey)) return CH12;
  if (/^ch05-/.test(chapterKey)) return CH5;
  if (/^ch06-/.test(chapterKey)) return CH6;
  if (/^ch07-/.test(chapterKey)) return CH7;
  if (/^ch08-/.test(chapterKey)) return CH8;
  if (/^ch09-/.test(chapterKey)) return CH9;
  if (/^ch10-/.test(chapterKey)) return CH10;
  if (/^ch11-/.test(chapterKey)) return CH11;
  if (/^ch12-/.test(chapterKey)) return CH12CAT;
  return CH34;
};
