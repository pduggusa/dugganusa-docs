// Regenerates src/data/regional-prices.json and the country table on the prices page from the checkout code.
// usage: node scripts/build-prices.mjs <path to analytics-dashboard/routes/api/v1/billing.js>
import fs from 'node:fs';
const src = fs.readFileSync(process.argv[2], 'utf8');
const body = src.match(/const PPP_DISCOUNTS = \{([\s\S]*?)\n\};/)[1].replace(/\/\/.*$/gm, '');
const disc = Object.fromEntries([...body.matchAll(/([A-Z]{2}):\s*(\d+)/g)].map((m) => [m[1], +m[2]]));
const market = new Set(JSON.parse(fs.readFileSync('src/data/marketplace-countries.json', 'utf8')));
const dn = new Intl.DisplayNames(['en'], { type: 'region' });
const all = [...new Set([...Object.keys(disc), ...market])].map((code) => ({ code, name: dn.of(code), discount: disc[code] || 0, marketplace: market.has(code) }))
  .sort((a, b) => a.name.localeCompare(b.name, 'en'));
fs.writeFileSync('src/data/regional-prices.json', JSON.stringify(all, null, 1) + '\n');
const usd = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const at = (p, d) => usd(Math.round(p * (100 - d)) / 100);
const rows = all.filter((c) => c.discount).map((c) => `| ${c.name} | ${c.discount}% | ${at(99, c.discount)} | ${at(948, c.discount)} | ${at(995, c.discount)} | ${at(9950, c.discount)} | ${c.marketplace ? 'Yes' : 'Card only'} |`);
const table = ['| Country | Off | Pro / month | Pro / year | Enterprise / month | Enterprise / year | On Marketplace |', '|---|---|---|---|---|---|---|', ...rows].join('\n');
const full = all.filter((c) => !c.discount).map((c) => c.name).join(', ');
const page = 'src/content/docs/defender-sentinel/prices.mdx';
let t = fs.readFileSync(page, 'utf8');
const put = (id, text) => { const re = new RegExp(`(\\{/\\* ${id}:start \\*/\\})[\\s\\S]*?(\\{/\\* ${id}:end \\*/\\})`); if (!re.test(t)) throw new Error('marker ' + id); t = t.replace(re, (_, a, b) => `${a}\n\n${text}\n\n${b}`); };
put('table', table); put('full', full);
fs.writeFileSync(page, t);
console.log(rows.length, 'regional,', market.size, 'on Marketplace,', all.filter((c) => c.discount && c.marketplace).length, 'both');
