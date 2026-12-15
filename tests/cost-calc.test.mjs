// Expected figures are the published worked examples on customer-cost.md.
import test from 'node:test'; import assert from 'node:assert/strict';
import { estimate } from '../src/lib/cost-calc.js';
import prices from '../src/data/regional-prices.json' with { type: 'json' };
const base = { plan: 'pro', term: 'month', pay: 'card', discount: 0, region: 'eastus', cases: 1500, workspaces: 1, summary: false, analyst: false };
const near = (a, b, t = 0.06) => assert.ok(Math.abs(a - b) <= t, `${a} vs ${b}`);
test('example B, 1,500 cases', () => {
  let r = estimate(base); near(r.ms.low, 4.4); near(r.ms.high, 14.5);
  r = estimate({ ...base, summary: true }); near(r.ms.low, 13.2); near(r.ms.high, 25.5); assert.equal(r.lookupsPerDay, 500); assert.equal(r.fits, 'pro');
});
test('example C, 150 cases', () => { const r = estimate({ ...base, cases: 150 }); near(r.ms.low, 3.35); near(estimate({ ...base, cases: 150, summary: true }).ms.high, 5.45); });
test('no Sentinel costs nothing at Microsoft', () => { const r = estimate({ ...base, region: 'none', summary: true, analyst: true }); assert.equal(r.ms.high, 0); });
test('regional price is card only', () => { assert.equal(estimate({ ...base, discount: 70 }).billed, 29.7); assert.equal(estimate({ ...base, discount: 70, pay: 'marketplace' }).billed, 99); assert.equal(estimate({ ...base, plan: 'enterprise', discount: 70 }).billed, 298.5); });
test('Free has no AI; AI needs Pro; clients need Enterprise', () => { assert.equal(estimate({ ...base, plan: 'free', summary: true }).summary.high, 0); assert.equal(estimate({ ...base, cases: 30, summary: true }).fits, 'pro'); assert.equal(estimate({ ...base, workspaces: 3 }).fits, 'enterprise'); });
test('bad input never yields NaN', () => { for (const v of ['', 'abc', -5, null, Infinity]) assert.ok(Number.isFinite(estimate({ ...base, cases: v, workspaces: v }).total.high)); });
test('73 countries', () => assert.equal(prices.filter((p) => p.discount).length, 73));
