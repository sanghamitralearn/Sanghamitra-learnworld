// Idempotent fixes to diagrams in Server/seed/g8-json (ch21 Areas and Solids), found by the
// headless-Chrome label check. Usage: node fixG8Diagrams.js <g8-json dir>
const fs = require('fs');
const path = require('path');
const dir = process.argv[2];
let changed = 0;
const edit = (file, key, fn) => {
  const p = path.join(dir, file + '.json');
  const j = JSON.parse(fs.readFileSync(p, 'utf8'));
  const before = j.diagrams[key];
  if (before === undefined) throw new Error(`${file}: no diagram ${key}`);
  const after = fn(before);
  if (after !== before) { j.diagrams[key] = after; fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n', 'utf8'); changed += 1; console.log(`fixed ${file} ${key}`); }
};

// circleFigure SVGs without a width blow up to the full card: give them their natural 260px.
const addSize = (s) => (/<svg[^>]*\swidth=/.test(s) ? s : s.replace('<svg ', '<svg width="260" height="260" '));
for (const f of fs.readdirSync(dir).filter((x) => /^ch2[0-3]-.*\.json$/.test(x))) {
  const j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  for (const k of Object.keys(j.diagrams || {})) if (/circleFigure/.test(k)) edit(f.replace('.json', ''), k, addSize);
}

// L3 D9: 1188-wide canvas shown at ~798px makes 13-unit labels 9px; use 20 units (about 13px).
// The bigger "30 cm" no longer fits left of the dimension line, so it goes just inside the left
// side; dimension lines and ticks go from 1 to 1.5 units so they are not hairlines.
edit('ch21-areas-solids-level-3', 'D9_shape', (s) => s
  .replace(/(class="dimlabel"[^>]*?)font-size="13"/g, '$1font-size="20"')
  .replace('x="48.0" y="468.0" text-anchor="end"', 'x="86.0" y="468.0" text-anchor="start"')
  .replace(/(class="(?:dim|tick)"[^>]*?)stroke-width="1"/g, '$1stroke-width="1.5"'));

// L3 R12: 1720 canvas makes the 15-unit label 7px and the 2.5 lines about 1px. Label 34 units,
// placed inside the square beside its left edge; lines 5 units.
edit('ch21-areas-solids-level-3', 'R12_solidFigure', (s) => s
  .replace('x="624.99" y="860" text-anchor="middle" dominant-baseline="central" font-size="15"', 'x="624" y="860" text-anchor="start" dominant-baseline="central" font-size="34"')
  .replace(/(class="face"[^>]*?)stroke-width="2\.5"/g, '$1stroke-width="5"'));

// Labels under 12px at the app's 798px width: scale every font-size so the smallest is about 14px.
// Skipped once a diagram carries data-labels-scaled, so re-running does not grow them again.
const scaleText = (factor) => (s) => (s.includes('data-labels-scaled') ? s : s
  .replace('<svg ', '<svg data-labels-scaled="1" ')
  .replace(/font-size="([\d.]+)"/g, (m, n) => `font-size="${Math.round(Number(n) * factor)}"`));
edit('ch21-areas-solids-level-1', 'D16_shape', scaleText(14 / 11.8));
edit('ch21-areas-solids-level-3', 'D24_solidFigure', scaleText(14 / 9.4));
edit('ch21-areas-solids-level-3', 'R3_shape', scaleText(14 / 10.1));

// L2 R4: "18 cm" sat inside the hole, so it read as the hole's size. Put it on the ring, left of
// the hole, and label the hole 6 cm.
edit('ch21-areas-solids-level-2', 'R4_circleFigure', (s) => s
  .replace('<text class="lab-d" x="130" y="125" text-anchor="middle" font-size="13" fill="#1f2937">18 cm</text>',
    '<text class="lab-d" x="58" y="123" text-anchor="middle" font-size="13" fill="#1f2937">18 cm</text>\n<text class="lab-d_in" x="130" y="149" text-anchor="middle" font-size="13" fill="#1f2937">6 cm</text>'));

// L3 D4 and D22: the stem says the shape is cut from a rectangular sheet, but only the circle was
// drawn. Redrawn to scale with the sheet.
const sheetStyle = 'fill="#f3f4f6" stroke="#1f2937" stroke-width="2"';
const lab = (x, y, t, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="13" fill="#1f2937">${t}</text>`;
// 20 cm by 10 cm sheet at 12 px per cm; semicircle of radius 7 cm on the middle of the bottom edge.
const D4 = `<svg width="330" height="190" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 190" role="img" aria-label="A rectangular sheet 20 cm by 10 cm with a shaded semicircle of radius 7 cm on the middle of its bottom edge." data-kind="circle" data-shade="sector">
<rect x="30" y="30" width="240" height="120" ${sheetStyle}/>
<path class="shade sector" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2" d="M 66 150 A 84 84 0 0 1 234 150 Z"/>
<circle cx="150" cy="150" r="2.5" fill="#1f2937"/>
<line x1="150" y1="150" x2="150" y2="66" stroke="#1f2937" stroke-width="1.5" stroke-dasharray="4 3"/>
${lab(156, 112, '7 cm', 'start')}
${lab(150, 172, '20 cm')}
${lab(278, 94, '10 cm', 'start')}
</svg>`;
// 30 cm by 25 cm sheet at 8 px per cm; ring of radii 11 cm and 4 cm at its centre, hole white.
const D22 = `<svg width="320" height="260" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 260" role="img" aria-label="A rectangular sheet 30 cm by 25 cm with a shaded ring of outer radius 11 cm and inner radius 4 cm at its centre." data-kind="circle" data-shade="ring">
<rect x="30" y="20" width="240" height="200" ${sheetStyle}/>
<path class="shade" fill-rule="evenodd" fill="#bfdbfe" d="M 62 120 A 88 88 0 1 0 238 120 A 88 88 0 1 0 62 120 Z M 118 120 A 32 32 0 1 0 182 120 A 32 32 0 1 0 118 120 Z"/>
<circle cx="150" cy="120" r="88" fill="none" stroke="#1d4ed8" stroke-width="2"/>
<circle cx="150" cy="120" r="32" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>
<circle cx="150" cy="120" r="2.5" fill="#1f2937"/>
<line x1="150" y1="120" x2="232.69" y2="89.9" stroke="#1f2937" stroke-width="1.5" stroke-dasharray="4 3"/>
${lab(200, 96, '11 cm')}
<line x1="150" y1="120" x2="119.93" y2="130.94" stroke="#1f2937" stroke-width="1.5" stroke-dasharray="4 3"/>
${lab(150, 110, '4 cm')}
${lab(150, 242, '30 cm')}
${lab(276, 124, '25 cm', 'start')}
</svg>`;
edit('ch21-areas-solids-level-3', 'D4_circleFigure', () => D4);
edit('ch21-areas-solids-level-3', 'D22_circleFigure', () => D22);

console.log(`${changed} diagram edits`);
