// node build.mjs : reads the app's help answers and guides (read only) and writes data.js for index.html.
import fs from 'fs'; import os from 'os'; import path from 'path'; import { ABOUT } from './about.mjs';
const app = path.join(os.homedir(), 'food-health-tracker/mobile/src/data');
const load = async (file) => {
  let s = fs.readFileSync(path.join(app, file), 'utf8').replace(/^import .*$/gm, '').replace(/require\('.*?help\/(.*?)'\)/g, "'img/$1'");
  return import('data:text/javascript,' + encodeURIComponent('const isWeb=false;\n' + s));
};
const { FAQ_DATA } = await load('faqData.js'); const { HELP_GUIDES } = await load('helpGuides.js');
const icons = {}; const need = new Set(['search-outline', 'chevron-forward', 'chevron-down', 'image-outline', 'arrow-back', 'close-circle', 'chatbubble-ellipses-outline', ...ABOUT.map((t) => t.icon)]);
FAQ_DATA.forEach((t) => { need.add(t.icon); t.questions.forEach((q) => { delete q.action; q.icons?.forEach((i) => i.startsWith('dot-') || need.add(i)); delete q.icon; }); });
for (const n of need) { const f = `${process.argv[2]}/${n}.svg`; if (!fs.existsSync(f)) throw Error('icon ' + n); icons[n] = fs.readFileSync(f, 'utf8'); }
fs.writeFileSync('data.js', `const HELP=${JSON.stringify(FAQ_DATA, null, 1)};\nconst GUIDES=${JSON.stringify(HELP_GUIDES, null, 1)};\nconst ABOUT=${JSON.stringify(ABOUT, null, 1)};\nconst ICONS=${JSON.stringify(icons)};\n`);
console.log(FAQ_DATA.flatMap((t) => t.questions).length, 'help', HELP_GUIDES.length, 'guides', ABOUT.flatMap((t) => t.questions).length, 'about');
