// Stops a release that would publish placeholders, em dashes or claims GoAbroadly cannot prove.
import { readdirSync, readFileSync, statSync } from 'node:fs';
const bad = [[/TODO/, 'placeholder'], [/lorem ipsum/i, 'placeholder'], [/\u2014/, 'em dash'], [/25,000\+|35,000\+/, 'unproven number'], [/98 ?%/, 'unproven success rate'], [/since 2010/i, 'false founding year'], [/ICEF/, 'unproven certificate'], [/100% (visa|success)/i, 'guarantee'], [/guaranteed visa/i, 'guarantee'], [/70961/, 'old phone number']];
let n = 0;
const walk = d => readdirSync(d).forEach(f => { const p = d + '/' + f; if (statSync(p).isDirectory()) return walk(p); if (!/\.(tsx?|css)$/.test(f)) return; readFileSync(p, 'utf8').split('\n').forEach((l, i) => bad.forEach(([r, w]) => { if (r.test(l)) { n++; console.log(`${p}:${i + 1} ${w}: ${l.trim().slice(0, 100)}`); } })); });
['app', 'components', 'content', 'lib'].forEach(walk);
console.log(n ? `${n} problem(s). Fix them before release.` : 'Content check passed.'); process.exit(n ? 1 : 0);
