// Cost arithmetic behind the calculator. Pure functions, no network. Every constant is explained and
// sourced on /defender-sentinel/customer-cost/ (Microsoft list prices read 2026-12-06).
export const PLANS = {
  free: { name: 'Free', month: 0, year: 0, lookups: 25 },
  pro: { name: 'Pro', month: 99, year: 948, lookups: 2000 },
  enterprise: { name: 'Enterprise', month: 995, year: 9950, lookups: 50000 },
};
export const REGIONS = {
  eastus: { name: 'East US', feed: 4.3 },
  centralus: { name: 'Central US', feed: 5.22 },
  uksouth: { name: 'UK South', feed: 5.38 },
  westeurope: { name: 'West Europe', feed: 5.59 },
  australiaeast: { name: 'Australia East', feed: 6.24 },
};
const CASE = { low: 31 * 0.000025, high: 60 * 0.000125 };
const SUMMARY = { low: (3000 * 0.75 + 800 * 4.5) / 1e6, high: (5000 * 0.75 + 800 * 4.5) / 1e6 };
const ANALYST = 0.007;
const PARTNER = 0.2;
export const LOOKUPS_PER_CASE = 10;

const whole = (v, min, max) => Math.min(max, Math.max(min, Math.floor(Number(v)) || min));

export function estimate(i) {
  const plan = PLANS[i.plan];
  const cases = whole(i.cases, 0, 1e6);
  const workspaces = whole(i.workspaces, 1, 10000);
  const regional = i.pay === 'card' ? i.discount || 0 : 0;
  const cut = (p) => Math.round(p * (100 - regional)) / 100;
  const ours = i.term === 'year' ? cut(plan.year) / 12 : cut(plan.month);
  const billed = i.term === 'year' ? cut(plan.year) : cut(plan.month);
  const region = REGIONS[i.region];
  const ai = region && i.plan !== 'free';
  const feed = region ? region.feed * workspaces : 0;
  const range = (r) => (region ? { low: r.low * cases, high: r.high * cases } : { low: 0, high: 0 });
  const playbook = range(CASE);
  const summary = ai && i.summary ? range(SUMMARY) : { low: 0, high: 0 };
  const analyst = ai && i.analyst ? ANALYST * cases : 0;
  const ms = {
    low: feed + playbook.low + summary.low + analyst,
    high: feed + playbook.high + summary.high + analyst,
  };
  const lookupsPerDay = region ? Math.ceil((cases / 30) * LOOKUPS_PER_CASE) : 0;
  let fits = Object.keys(PLANS).find((k) => lookupsPerDay <= PLANS[k].lookups) || null;
  if (workspaces > 1 && fits) fits = 'enterprise';
  if (fits === 'free' && region && (i.summary || i.analyst)) fits = 'pro';
  return {
    ours, billed, regional, feed, playbook, summary, analyst, ms,
    total: { low: ours + ms.low, high: ours + ms.high },
    partner: billed * PARTNER, lookupsPerDay, fits,
  };
}
