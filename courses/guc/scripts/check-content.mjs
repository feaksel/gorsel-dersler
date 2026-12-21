import { chapters } from '../src/data/chapters.js';
import { glossary } from '../src/data/glossary.js';
import { timeline } from '../src/data/timeline.js';

let total = 0;
const issues = [];
const seen = new Set();
for (const ch of chapters) {
  const d = ch.deep;
  total += d.length;
  console.log('ch' + ch.number, d.length, 'chars');
  const re = /<span class="inline-math">(.*?)<\/span>/g;
  let m;
  while ((m = re.exec(d))) {
    const c = (m[1].match(/\$/g) || []).length;
    if (c !== 2) issues.push(ch.number + ': inline-math $ count ' + c + ' -> ' + m[1].slice(0, 70));
  }
  const open = (d.match(/<div\b/g) || []).length;
  const close = (d.match(/<\/div>/g) || []).length;
  if (open !== close) issues.push(ch.number + ': div open ' + open + ' close ' + close);
  // display math $$ count must be even
  const dd = (d.match(/\$\$/g) || []).length;
  if (dd % 2 !== 0) issues.push(ch.number + ': odd $$ count ' + dd);
  // required boxes
  const worked = (d.match(/class="worked"/g) || []).length;
  const warn = (d.match(/class="callout warn"/g) || []).length;
  const field = (d.match(/class="callout field"/g) || []).length;
  console.log('   worked=' + worked + ' warn=' + warn + ' field=' + field);
  if (worked < 3) issues.push(ch.number + ': worked < 3');
  if (warn < 1) issues.push(ch.number + ': warn < 1');
  if (field < 1) issues.push(ch.number + ': field < 1');
  for (const sc of ch.scenes) {
    if (seen.has(sc.id)) issues.push('dup scene ' + sc.id);
    seen.add(sc.id);
  }
}
console.log('TOTAL deep chars', total);
console.log('glossary terms', glossary.length, 'unique', new Set(glossary.map((g) => g.t)).size);
console.log('timeline stops', timeline.length);
const q = chapters.reduce((a, c) => a + c.quiz.length, 0);
console.log('quiz questions', q);
console.log('issues:', issues.length ? issues : 'none');
