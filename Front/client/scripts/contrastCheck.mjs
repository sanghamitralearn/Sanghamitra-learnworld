// WCAG 2.x contrast for every text/background pair on the maths school pages (Math.css).
// The "after" token values mirror the variables at the top of Math.css; update both together.
// Usage: node scripts/contrastCheck.mjs [after]     (results: docs/ACCESSIBILITY.md)
const hex = (h) => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const parse = (c) => {
  const m = /rgba?\(([^)]+)\)/.exec(c);
  if (m) { const [r, g, b, a = 1] = m[1].split(',').map(Number); return { rgb: [r, g, b], a }; }
  return { rgb: hex(c), a: 1 };
};
const blend = (fg, bg) => fg.rgb.map((v, i) => Math.round(v * fg.a + bg[i] * (1 - fg.a)));
const lum = (rgb) => { const [r, g, b] = rgb.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (fgC, bgC, under = '#ffffff') => {
  const bgP = parse(bgC); const bg = bgP.a < 1 ? blend(bgP, hex(under)) : bgP.rgb;
  const fg = blend(parse(fgC), bg);
  const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
};

const after = process.argv[2] === 'after';
const T = after ? {
  muted: '#55655e', body: '#3e4e47', cardBg: '#eaf0f5', cardInk: '#3f5f77', cardMuted: '#4b5d6b', cardAccent: '#80a1ba', chipNextBg: '#3f5f77',
  amber: '#8a5510', heroMuted: 'rgba(255,255,255,.78)', heroStat: 'rgba(255,255,255,.78)', heroLede: 'rgba(255,255,255,.86)', crumbSep: 'rgba(255,255,255,.78)'
} : {
  muted: '#7b8a83', body: '#4a5b53', cardBg: '#dce6ee', cardInk: '#4e6f88', cardMuted: '#7b8a83', cardAccent: '#80a1ba', chipNextBg: '#80a1ba',
  amber: '#b4741a', heroMuted: 'rgba(255,255,255,.62)', heroStat: 'rgba(255,255,255,.6)', heroLede: 'rgba(255,255,255,.76)', crumbSep: 'rgba(255,255,255,.62)'
};
const HERO = '#0b503a'; // lightest stop of the hero gradient (worst case for light text)
const pairs = [
  // [where, fg, bg, size: 'small' | 'large', under]
  ['Chapter card · "4 short tests" caption (.mx-card-count, 12px)', T.cardMuted, T.cardBg, 'small'],
  ['Chapter card · grade after kicker (.mx-card-grade, 11px caps)', T.cardMuted, T.cardBg, 'small'],
  ['Chapter card · "Chapter 04" kicker (.mx-card-kicker, 11px caps)', T.cardInk, T.cardBg, 'small'],
  ['Chapter card · title (h3, 17px bold)', '#0d1713', T.cardBg, 'small'],
  ['Chapter card · description (p, 14px)', T.body, T.cardBg, 'small'],
  ['Chapter card · "Read more" (.mx-more, 13px)', '#0f6b47', T.cardBg, 'small'],
  ['Chapter card · completed caption (green, 12px)', '#0f6b47', T.cardBg, 'small'],
  ['Level card · "Level 2" label (.mx-test-lvl, 10.5px caps)', T.cardMuted, T.cardBg, 'small'],
  ['Level card · "Open / Redo" (.mx-test-go, 12px)', T.cardMuted, T.cardBg, 'small'],
  ['Level card (later) · description (12.8px)', T.cardMuted, T.cardBg, 'small'],
  ['Level card · description (.mx-test-text, 12.8px)', T.body, T.cardBg, 'small'],
  ['Level card · "Up next" chip (white on accent, 10.5px)', '#ffffff', T.chipNextBg, 'small'],
  ['Level card · "Timed" chip (amber, 10.5px)', T.amber, '#fdf4e4', 'small'],
  ['Level card · "Practice" chip (green, 10.5px)', '#0f6b47', '#eefaf3', 'small'],
  ['Level card · "Done" chip (green, 10.5px)', '#0f6b47', '#d8f3e3', 'small'],
  ['Level card · Start button (white on card ink, 12.8px)', '#ffffff', T.cardInk, 'small'],
  ['Level card (up next, white card) · "Level 2" label', T.cardMuted, '#ffffff', 'small'],
  ['Note under levels (.mx-tests-note, 12.5px)', T.body, 'rgba(255,255,255,.6)', 'small', T.cardBg],
  ['Grade header · "N chapters" meta (.mx-grade-meta, 13.6px)', T.muted, '#f6f9f7', 'small'],
  ['Toolbar · "Grade" label (.mx-tabs-label, 11.5px caps)', T.muted, 'rgba(255,255,255,.88)', 'small', '#f6f9f7'],
  ['Toolbar · grade tab text (13.6px)', T.body, '#ffffff', 'small'],
  ['Toolbar · tab count badge (11px)', T.muted, '#eff4f1', 'small'],
  ['Toolbar · search placeholder (14.8px)', T.muted, '#f6f9f7', 'small'],
  ['How it works · "Level 1" label (.lvl, 10.9px caps)', T.muted, '#f6f9f7', 'small'],
  ['How it works · step text (12.5px)', T.body, '#f6f9f7', 'small'],
  ['Hero · breadcrumbs (13px)', T.heroMuted, HERO, 'small'],
  ['Hero · lede paragraph (16-17px)', T.heroLede, HERO, 'small'],
  ['Hero · stat captions (11.5px caps)', T.heroStat, 'rgba(255,255,255,.06)', 'small', HERO],
  ['Start-here button (white on green-700)', '#ffffff', '#0f6b47', 'small']
];
let fails = 0;
const rows = pairs.map(([where, fg, bg, size, under]) => {
  const r = ratio(fg, bg, under);
  const need = size === 'large' ? 3 : 4.5;
  if (r < need) fails += 1;
  return `${r < need ? 'FAIL' : 'pass'}  ${r.toFixed(2).padStart(5)}:1  ${where}`;
});
console.log(rows.join('\n'));
console.log(`\n${fails} of ${pairs.length} pairs below WCAG AA`);
