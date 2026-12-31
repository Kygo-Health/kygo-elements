#!/usr/bin/env node
/**
 * Copies the app's help into kygo-help-center.js and rebuilds the FAQ JSON-LD.
 *
 *   node scripts/sync-help.mjs            # app repo at ~/food-health-tracker (read only)
 *   node scripts/sync-help.mjs <app repo>
 *
 * Writes: the HELP:START..HELP:END block (picture guides, icons), assets/help/*.jpg and
 * seo/faq-page-jsonld.json (one FAQPage block per line, for /faq: see docs/schemas-and-tracking.md for where each question is live).
 * Guides in scripts/help-held.mjs keep the released app's wording until the next update is out.
 * Guides only the website has are in scripts/help-extra.mjs.
 * Stops if a link is broken or an answer breaks a copy rule. Needs the network for the icons.
 */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import HELD from './help-held.mjs';
import EXTRA from './help-extra.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = path.join(process.argv[2] || path.join(os.homedir(), 'food-health-tracker'), 'mobile');
const file = path.join(root, 'kygo-help-center.js');
const src = fs.readFileSync(file, 'utf8');

const data = path.join(app, 'src/data/help');
// The phone wording is the one people read: isWeb is only true inside the app's own web version.
const load = f => import('data:text/javascript,' + encodeURIComponent('const isWeb=false;\n'
  + fs.readFileSync(path.join(data, f + '.js'), 'utf8').replace(/^import .*$/gm, '')
    .replace(/require\('(.*?help\/.*?)'\)/g, "'$1'")));
const TOPICS = [...fs.readFileSync(path.join(data, 'index.js'), 'utf8')
  .matchAll(/\{ id: '(.*?)', icon: '(.*?)', title: '(.*?)', guides: (\w+) \}/g)];
const ABOUT = new Function(src.match(/const ABOUT = \[[\s\S]*?\n {2}\];/)[0] + 'return ABOUT;')();

const pick = (o, keys) => Object.fromEntries(keys.filter(k => o[k] != null).map(k => [k, o[k]]));
const pictures = [];
const image = p => { pictures.push(p); return path.basename(p); };
const HELP = await Promise.all(TOPICS.map(async ([, id, icon, title, f]) => ({ id, icon, title,
  questions: (await load(f)).default.map(g => ({ ...pick(g, ['id', 'title', 'summary', 'intro', 'before']),
    ...(g.cover && { cover: image(g.cover) }),
    ...(g.steps && { steps: g.steps.map(x => ({ ...pick(x, ['title', 'text']), image: image(x.image) })) }),
    ...pick(g, ['after', 'next', 'search', 'was']) })) })));

const bad = [];
Object.entries(EXTRA).forEach(([id, list]) => {
  const t = HELP.find(x => x.id === id);
  if (t) t.questions.push(...list); else bad.push(`help-extra.mjs: no topic ${id}`);
});
const guides = HELP.flatMap(t => t.questions), about = ABOUT.flatMap(t => t.questions);

// ── Wording held at the released app (help-held.mjs) ──
Object.entries(HELD).forEach(([id, h]) => {
  const g = guides.find(x => x.id === id);
  if (!g) return bad.push(`help-held.mjs: no guide ${id}`);
  Object.entries(h).forEach(([k, v]) => {
    if (typeof v !== 'object' || Array.isArray(v)) { g[k] = v; return; }
    Object.keys(v).forEach(t => (g[k] || []).some(r => r.title === t) || bad.push(`help-held.mjs: ${id} has no "${t}"`));
    g[k] = (g[k] || []).flatMap(r => (v[r.title] === null ? [] : [{ ...r, ...v[r.title] }]));
  });
});
const used = new Set(guides.flatMap(g => [g.cover, ...(g.steps || []).map(s => s.image)]).filter(Boolean));

// ── Checks ──
const ids = new Set([...guides, ...about].map(q => q.id)), topicIds = HELP.map(t => t.id);
if (!guides.length) bad.push('no guides found: did the shape of src/data/help/index.js change?');
if (ids.size !== guides.length + about.length) bad.push('two answers share an id');
topicIds.forEach(id => ids.has(id) && bad.push(`topic and guide share an id: ${id}`));
guides.forEach(g => (g.next || []).forEach(n => ids.has(n) || bad.push(`${g.id} leads to a missing guide: ${n}`)));
about.forEach(q => q.more && !ids.has(q.more) && bad.push(`${q.id} links to a missing guide: ${q.more}`));
const words = g => [g.title, g.summary, g.intro, ...['before', 'steps', 'after'].flatMap(k => (g[k] || []).flatMap(r => [r.title, r.text || '']))].join('\n');
guides.forEach(g => {
  if (/[–—]/.test(words(g))) bad.push(`dash in ${g.id}`);
  if (/\bAI\b|\$\d|\d.day (free )?trial/i.test(words(g))) bad.push(`AI, price or trial length in ${g.id}`);
});
about.forEach(q => /[–—]/.test(q.answer) && bad.push(`dash in ${q.id}`));
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }

// ── Pictures ──
const dir = path.join(root, 'assets/help');
fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
new Set(pictures.filter(p => used.has(path.basename(p)))).forEach(p => fs.copyFileSync(path.join(data, p), path.join(dir, path.basename(p))));

// ── Icons (Ionicons, the app's own set) ──
const names = [...new Set(['search-outline', 'chevron-forward', 'chevron-down', 'arrow-back', 'close-circle',
  'chatbubble-ellipses-outline', ...[...HELP, ...ABOUT].map(t => t.icon),
  ...guides.flatMap(g => [...(g.before || []), ...(g.after || [])].map(r => r.icon)).filter(Boolean)])].sort();
const ICONS = Object.fromEntries(await Promise.all(names.map(async n => {
  const r = await fetch(`https://unpkg.com/ionicons@7.4.0/dist/svg/${n}.svg`);
  if (!r.ok) throw new Error(`icon ${n}: ${r.status}`);
  return [n, (await r.text()).trim()];
})));

const json = v => JSON.stringify(v, null, 1).replace(/\n/g, '\n  ');
const old = src.slice(src.indexOf('/* HELP:START'), src.indexOf('/* HELP:END'));
const body = `const HELP = ${json(HELP)};\n\n  const ICONS = ${json(ICONS)};\n  `;
const stamp = old.includes(body) ? old.match(/UPDATED = '(.*?)'/)[1] : new Date().toLocaleDateString('en-CA');
fs.writeFileSync(file, src.replace(old, () => `/* HELP:START (written by scripts/sync-help.mjs) */\n  const UPDATED = '${stamp}';\n\n  ${body}`));

// ── FAQPage JSON-LD for Wix, split because Wix caps a script tag at 4,096 bytes ──
const text = a => a.replace(/\[(.+?)\]\((.+?)\)/g, '$1 ($2)').replace(/\*\*/g, '').replace(/^- /, '')
  .replace(/([^.!?:\n])\n+(- )?/g, '$1. ').replace(/\n+(- )?/g, ' ');
const page = qs => JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qs });
const blocks = [[]];
ABOUT.flatMap(t => t.questions).forEach(q => {
  const e = { '@type': 'Question', name: q.question, acceptedAnswer: { '@type': 'Answer', text: text(q.answer) } };
  if (Buffer.byteLength(page([...blocks.at(-1), e])) > 4000) blocks.push([]);
  blocks.at(-1).push(e);
});
fs.writeFileSync(path.join(root, 'seo/faq-page-jsonld.json'), blocks.map(page).join('\n') + '\n');

console.log(`${guides.length} guides in ${HELP.length} topics, ${used.size} pictures, ${about.length} FAQ answers, ${blocks.length} JSON-LD blocks (${blocks.map(b => Buffer.byteLength(page(b))).join(', ')} bytes)`);
if (Object.keys(HELD).length) console.log(`${Object.keys(HELD).length} guides use the released app's wording (scripts/help-held.mjs): empty it when the app update is out`);
