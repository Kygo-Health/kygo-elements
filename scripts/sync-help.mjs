#!/usr/bin/env node
/**
 * Copies the app's help into kygo-help-center.js and rebuilds the FAQ JSON-LD.
 *
 *   node scripts/sync-help.mjs            # app repo at ~/food-health-tracker (read only)
 *   node scripts/sync-help.mjs <app repo>
 *
 * Writes: the HELP:START..HELP:END block (answers, picture guides, icons), assets/help/*.jpg and
 * seo/faq-page-jsonld.json (one FAQPage block per line; paste each into the Wix SEO panel of /faq).
 * Stops if a link is broken or an answer breaks a copy rule. Needs the network for the icons.
 */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = path.join(process.argv[2] || path.join(os.homedir(), 'food-health-tracker'), 'mobile');
const file = path.join(root, 'kygo-help-center.js');
const src = fs.readFileSync(file, 'utf8');

const load = f => import('data:text/javascript,' + encodeURIComponent('const isWeb=false;\n'
  + fs.readFileSync(path.join(app, 'src/data', f), 'utf8').replace(/^import .*$/gm, '')
    .replace(/require\('(.*?help\/.*?)'\)/g, "'$1'")));
const { FAQ_DATA } = await load('faqData.js');
const { HELP_GUIDES } = await load('helpGuides.js');
const ABOUT = new Function(src.match(/const ABOUT = \[[\s\S]*?\n {2}\];/)[0] + 'return ABOUT;')();

// Slips in the app's text, corrected here until the app is.
const FIXES = { 'barcode-scanning': [/^Yes\. /, ''] };

const pick = (o, keys) => Object.fromEntries(keys.filter(k => o[k] != null).map(k => [k, o[k]]));
const HELP = FAQ_DATA.map(t => ({ ...pick(t, ['id', 'icon', 'title']), questions: t.questions.map(q => {
  const out = pick(q, ['id', 'title', 'question', 'subsection', 'search', 'icons', 'answer']);
  if (FIXES[q.id]) out.answer = out.answer.replace(...FIXES[q.id]);
  return out;
}) }));
const GUIDES = HELP_GUIDES.map(g => ({ ...pick(g, ['question', 'title']), cover: path.basename(g.cover),
  steps: g.steps.map(s => ({ ...pick(s, ['title', 'text']), image: path.basename(s.image) })) }));

// ── Checks ──
const all = [...HELP, ...ABOUT].flatMap(t => t.questions), ids = new Set(all.map(q => q.id)), bad = [];
if (ids.size !== all.length) bad.push('two questions share an id');
GUIDES.forEach(g => ids.has(g.question) || bad.push(`guide for a missing question: ${g.question}`));
ABOUT.flatMap(t => t.questions).forEach(q => { if (q.more && !ids.has(q.more)) bad.push(`${q.id} links to a missing answer: ${q.more}`); });
all.forEach(q => /[–—]/.test(q.answer) && bad.push(`dash in ${q.id}`));
HELP.flatMap(t => t.questions).forEach(q => /\bAI\b|\$\d|\d.day (free )?trial/i.test(q.answer) && bad.push(`AI, price or trial length in ${q.id}`));
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }

// ── Pictures ──
const dir = path.join(root, 'assets/help');
fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
HELP_GUIDES.flatMap(g => [g.cover, ...g.steps.map(s => s.image)])
  .forEach(p => fs.copyFileSync(path.join(app, 'src/data', p), path.join(dir, path.basename(p))));

// ── Icons (Ionicons, the app's own set) ──
const names = [...new Set(['search-outline', 'chevron-forward', 'chevron-down', 'image-outline', 'arrow-back', 'close-circle',
  'chatbubble-ellipses-outline', ...[...HELP, ...ABOUT].map(t => t.icon),
  ...HELP.flatMap(t => t.questions).flatMap(q => q.icons || []).filter(n => !n.startsWith('dot-'))])].sort();
const ICONS = Object.fromEntries(await Promise.all(names.map(async n => {
  const r = await fetch(`https://unpkg.com/ionicons@7.4.0/dist/svg/${n}.svg`);
  if (!r.ok) throw new Error(`icon ${n}: ${r.status}`);
  return [n, (await r.text()).trim()];
})));

const json = v => JSON.stringify(v, null, 1).replace(/\n/g, '\n  ');
const old = src.slice(src.indexOf('/* HELP:START'), src.indexOf('/* HELP:END'));
const body = `const HELP = ${json(HELP)};\n\n  const GUIDES = ${json(GUIDES)};\n\n  const ICONS = ${json(ICONS)};\n  `;
const stamp = old.includes(body) ? old.match(/UPDATED = '(.*?)'/)[1] : new Date().toLocaleDateString('en-CA');
fs.writeFileSync(file, src.replace(old, () => `/* HELP:START (written by scripts/sync-help.mjs) */\n  const UPDATED = '${stamp}';\n\n  ${body}`));

// ── FAQPage JSON-LD for Wix, split because Wix caps a script tag at 4,096 bytes ──
const text = a => a.replace(/\[(.+?)\]\((.+?)\)/g, '$1 ($2)').replace(/\*\*/g, '').replace(/\n+(- )?/g, ' ');
const page = qs => JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qs });
const blocks = [[]];
ABOUT.flatMap(t => t.questions).forEach(q => {
  const e = { '@type': 'Question', name: q.question, acceptedAnswer: { '@type': 'Answer', text: text(q.answer) } };
  if (Buffer.byteLength(page([...blocks.at(-1), e])) > 4000) blocks.push([]);
  blocks.at(-1).push(e);
});
fs.writeFileSync(path.join(root, 'seo/faq-page-jsonld.json'), blocks.map(page).join('\n') + '\n');

console.log(`${HELP.flatMap(t => t.questions).length} help answers, ${GUIDES.length} guides, ${ABOUT.flatMap(t => t.questions).length} FAQ answers, ${blocks.length} JSON-LD blocks (${blocks.map(b => Buffer.byteLength(page(b))).join(', ')} bytes)`);
