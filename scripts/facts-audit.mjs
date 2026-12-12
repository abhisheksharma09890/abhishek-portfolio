// Facts audit: every number in content/ must appear in the build brief, and every
// [ADD] / [CONFIRM] placeholder must be listed in TODO.md.
// The brief is kept out of the repo, so run this locally: node scripts/facts-audit.mjs [path/to/brief.md]
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const brief = process.argv[2] || 'CLAUDE.md';
const strip = (s) => s.replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '');
const literals = (s) =>
  [...strip(s).matchAll(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`([^`]*)`/g)].map(
    (m) => m[1] ?? m[2] ?? m[3],
  );
const isCode = (t) => /^(@\/|#|\/|https?:|rgba?\(|linear-gradient|rotate|M ?-?\d)/.test(t.trim());
const numbers = (t) =>
  t.match(/\d[\d,]*(?:\.\d+)?/g)?.map((n) => n.replace(/,/g, '').replace(/^0+(?=\d)/, '')) ?? [];

let bad = 0;
const texts = readdirSync('content').map((f) => [f, literals(readFileSync(`content/${f}`, 'utf8'))]);

if (existsSync(brief)) {
  const known = new Set(numbers(readFileSync(brief, 'utf8')));
  let count = 0;
  for (const [f, list] of texts)
    for (const t of list.filter((x) => !isCode(x)))
      for (const n of numbers(t)) {
        count++;
        if (!known.has(n)) {
          bad++;
          console.log(`NOT IN BRIEF  ${n}  ${f}: "${t.slice(0, 90)}"`);
        }
      }
  console.log(`${count} numbers checked against ${brief}`);
} else console.log(`No brief at ${brief}; skipped the number check.`);

const todo = readFileSync('TODO.md', 'utf8');
const placeholders = new Set(
  [...texts.flatMap(([, l]) => l), readFileSync('components/sections/Contact/Contact.tsx', 'utf8')].flatMap(
    (t) => t.match(/\[(?:ADD|CONFIRM)[^\]]*\]/g) ?? [],
  ),
);
for (const p of placeholders)
  if (!todo.includes(p)) {
    bad++;
    console.log(`NOT IN TODO.md  ${p}`);
  }
console.log(`${placeholders.size} placeholders: ${[...placeholders].join(' ')}`);
process.exit(bad ? 1 : 0);
