---
title: "By Microsoft licence: what you already own, what we add, what it costs"
description: For each Microsoft 365 licence (Business Basic, Standard, Premium and its Defender and Purview add-ons, Defender for Business, E3, E3 with Defender Suite, E5, E7), what security you already own, which DUSA pieces work on it, what it costs with DugganUSA at 25, 300 and 2,500 seats, and when an upgrade makes sense.
sidebar:
  order: 3.5
---

Start from the licence you already pay for. This page says what that licence already gives you, which of our pieces work on it, and what adding us costs. In every row below, **your Microsoft licence is the bigger bill**, usually by a long way. Our part is small because the hard parts (the endpoint agent, the mail filter, the SIEM) are things you already own. We add the intelligence and the automation that make them earn their keep.

**How to read this page.**

- **Prices** are Microsoft's **USD list prices per user per month, paid yearly**, read on **2026-12-06** from Microsoft's own pricing pages (sources at the bottom). Your price depends on your agreement, your reseller, your region and any discounts. Check your own invoice.
- **What a licence includes** comes from Microsoft Learn and Microsoft's pricing pages, read on the date shown. Microsoft changes licensing often.
- **UNKNOWN** means we could not read it on a Microsoft page today. We do not fill gaps from memory.
- **Our costs** (DugganUSA plan plus what you pay Microsoft to run our pieces) come from [Free, Pro and Enterprise](/defender-sentinel/plans/) and [What it costs you to run](/defender-sentinel/customer-cost/). Those Microsoft running costs depend on how many **incidents** you handle, not how many **seats** you license. Our feed costs the same at 25 seats as at 2,500.

## If you have Business Premium or E3 (most readers)

This is the most common case: a small IT team, no Sentinel, nobody working security cases full time.

| | Microsoft 365 Business Premium | Microsoft 365 E3 |
|---|---|---|
| List price | $22 per user per month, up to 300 users | $39 per user per month, no user cap |
| Device protection you already own | Defender for Business: endpoint detection and response, automated investigation; Windows, Mac, Android, iOS | Defender for Endpoint **Plan 1**: next-generation protection and attack surface reduction. No endpoint detection and response |
| Mail protection you already own | Defender for Office 365 Plan 1 | Defender for Office 365 Plan 1 |
| Identity | Entra ID P1 | Entra ID P1 |
| **What we add, at no Azure cost** | Defender indicator sync (LIVE): our addresses, domains, links and file fingerprints as Defender custom indicators, alert first and block when you choose. Exchange block-list sync (BUILT): up to 1,000 web-address blocks at Plan 1. "Am I affected?" homepage check (LIVE) for your site or shop | Same three |
| What you do not get | Device hunting on our indicators (needs Plan 2) | Same |
| DugganUSA plan | **Free**; Pro ($99) when 10 queries a day is not enough | Same |
| Microsoft cost of adding us | $0 | $0 |
| Macs | Covered by Defender for Business. We saw our indicator raise an alert on a Mac on 2026-12-04; we have **not** tested blocking on a Mac | Defender for Endpoint Plan 1 on Macs: **not checked** on a Microsoft page today |
| Before you switch to block | Turn network protection to block mode (IP, URL and domain indicators outside Edge need it), and list your own domains in the sync's protected list | Same |
| Next step up, and why | Defender Suite (+$10, every user) for device hunting and Plan 2 mail protection. Or Sentinel, when someone will work the cases | Defender Suite (+$12) or E5 (+$21) for device hunting. Or Sentinel, when someone will work the cases |

The step-by-step for this team is [persona 1](/defender-sentinel/personas/#1-the-small-it-team-microsoft-365-already-paid-for-windows-and-mac-a-website-or-online-shop). Every other licence follows.

## What you already own, by licence

| Licence | List price, per user per month | Endpoint | Email | Identity | Extras that matter here |
|---|---|---|---|---|---|
| **Microsoft 365 Business Basic** | **UNKNOWN** (Microsoft's page did not load for us) | **UNKNOWN** (not listed with Defender for Business on any page we read) | **UNKNOWN** | **UNKNOWN** | |
| **Microsoft 365 Business Standard** | $14.00 ($10.79 without Teams) | none listed | "Automatic spam and malware filtering"; not on Microsoft's list for Defender for Office 365 Plan 1 | MFA listed | Up to 300 users |
| **Microsoft 365 Business Premium** | $22.00 ($18.79 without Teams) | **Defender for Business** (endpoint detection and response, automated investigation) | **Defender for Office 365 Plan 1** | **Entra ID P1** | Intune, Purview. Up to 300 users |
| + **Defender Suite for Business Premium** | +$10.00 | **Defender for Endpoint Plan 2**, but only once **every** user is licensed and you ask Microsoft Support to switch (see below) | **Defender for Office 365 Plan 2** | identity protection (Microsoft's wording); Entra ID P2 not confirmed on a page we read | Defender for Identity, Defender for Cloud Apps |
| + **Purview Suite for Business Premium** | +$10.00 | | | | Data loss prevention, labelling, insider risk. Nothing our pieces use |
| + **Defender and Purview Suites for Business Premium** | +$15.00 | as Defender Suite | as Defender Suite | as Defender Suite | as both suites |
| **Microsoft Defender for Business** (standalone) | $3.00 | **Defender for Business** | none | none | Up to 300 users, 5 devices each. Servers: +$3 per server, up to 60 |
| **Microsoft 365 E3** | $39.00 ($30.45 without Teams) | **Defender for Endpoint Plan 1** | **Defender for Office 365 Plan 1** | **Entra ID P1** | |
| + **Microsoft Defender Suite** (formerly "Microsoft 365 E5 Security") | +$12.00 | **Defender for Endpoint Plan 2** | **Defender for Office 365 Plan 2** | identity security | Defender for Identity, Defender for Cloud Apps. **Eligible to opt in to the Integrated Security Operations Center (ISOC)** |
| **Microsoft 365 E5** | $60.00 ($51.45 without Teams) | **Defender for Endpoint Plan 2** | **Defender for Office 365 Plan 2** | **Entra ID P2** | **Security Copilot included** (see below). **Sentinel data grant** of up to 5 MB per user per day for listed Microsoft tables. ISOC eligible |
| **Microsoft 365 E7** | $99.00 ($90.45 without Teams) | as E5 | as E5 | as E5, plus Entra Suite | Everything in E5, plus Microsoft 365 Copilot, Agent 365 and Entra Suite. Security Copilot included. Sentinel data grant. ISOC eligible |

**Microsoft Sentinel** is not part of any of these licences. It is billed per gigabyte on an Azure subscription, whichever Microsoft 365 licence you hold. You can add it on top of any row.

**Three Microsoft rules that change what you get:**

1. **Business Premium does not mix endpoint plans.** If you add Defender Suite (which includes Defender for Endpoint Plan 2) for only some users, Microsoft says **all** users stay on the Defender for Business experience. To get Plan 2 you license every user for it and then ask Microsoft Support to switch your organisation. ([Learn: Business Premium security FAQ](https://learn.microsoft.com/en-us/microsoft-365/admin/security-and-compliance/m365bp-security-faq), updated 2025-11-12; [Learn: Defender for Business FAQ](https://learn.microsoft.com/en-us/defender-business/mdb-faq), updated 2026-12-05)
2. **The E5 and E7 Sentinel data grant does not cover threat intelligence.** The grant covers Entra sign-in and audit logs, Defender for Cloud Apps shadow-IT data, Information Protection logs and the Defender advanced hunting tables (device, email and identity events). `ThreatIntelIndicators` is **not on the list**, so our feed is billed like any other data even on E5. The grant helps in another way: it can cover the **sign-in logs** our sign-in rules need. It applies under Enterprise Agreement, Enterprise Subscription or CSP agreements. ([Azure: Sentinel benefit for Microsoft 365 E7, E5, A5, F5 and G5](https://azure.microsoft.com/en-us/pricing/offers/sentinel-microsoft-365-offer), no page date)
3. **ISOC is an opt-in for Defender Suite, E5 and E7 customers only, and it is one-way.** It converts every Sentinel workspace in the tenant, and Microsoft says the 5 MB grant does not apply to ISOC usage. Details and quotes: [Moving Sentinel to the Defender portal](/siem/sentinel-to-defender-portal/#the-integrated-security-operations-center-isoc-is-a-separate-choice). Microsoft's Ignite blog says ISOC offers "lower-cost ingestion at $2.4 per GB". We did not find that price in the Azure Retail Prices API (East US pay-as-you-go is still $4.30) or on Learn, and we have not run our feed in an ISOC tenant, so we do not use it in the sums below. If it applied to our feed, 0.75 GB a month would be about $1.80.

### Security Copilot

- **Included with Microsoft 365 E5 and E7:** 400 Security Compute Units (SCUs) a month for every 1,000 paid user licences, up to 10,000 a month, at no extra cost. It scales below 1,000 users (400 users get 160 SCUs). Unused units do not roll over. Rollout began 2025-11-18 and is phased. Microsoft says usage beyond the allowance "will be throttled at a future date", with pay-as-you-go at $6 per SCU offered then. Sentinel customers without E5 or E7 are not eligible. ([Learn: Security Copilot for Microsoft 365 E5 and E7](https://learn.microsoft.com/en-us/copilot/security/security-copilot-inclusion), updated 2026-06-19)
- **Without E5 or E7:** provisioned capacity, minimum 1 SCU, billed per hour. Microsoft's pricing page shows **no list price**, only a worked example "at $4 per provisioned SCU". We call the list price **UNKNOWN**. It is not in the Azure Retail Prices API either.
- **What DugganUSA offers for Security Copilot today:** a page of **plain-English prompts**, untested in Security Copilot. **We do not ship a Security Copilot plugin or agent.** One is a design, not built ([our notes on Microsoft's plugin routes](https://github.com/pduggusa/dugganusa-sentinel/blob/main/docs/ai-pack/microsoft-routes.md)). Our optional AI summary runs on **your own Azure OpenAI**, not on Security Copilot units.

## Which DUSA pieces work on which licence

Status words as on [How it fits](/defender-sentinel/how-it-fits/): **LIVE** (running in production), **BUILT** (shipped, not yet in production use by us), **PLANNED** (design only).

| DUSA piece | Basic | Standard | Business Premium | BP + Defender Suite | Defender for Business alone | E3 | E3 + Defender Suite | E5 / E7 |
|---|---|---|---|---|---|---|---|---|
| **Defender custom indicators** (`mde-indicator-sync`, LIVE) | UNKNOWN; add Defender for Business ($3) | no endpoint licence; add Defender for Business ($3) | yes | yes | yes | yes (Plan 1) | yes | yes |
| **Exchange block list** (`exchange-tabl-sync`, BUILT). Block-entry cap for web addresses | UNKNOWN | yes, cap 500 (no Defender for Office 365) | yes, cap 1,000 (Plan 1) | yes, cap 10,000 (Plan 2) | only if you also have Exchange Online | yes, cap 1,000 | yes, cap 10,000 | yes, cap 10,000 |
| **Defender advanced hunting queries and custom detections on device data** (BUILT) | no | no | no (Defender for Business) | only after the all-users switch | no | no (Plan 1) | yes | yes |
| **Sentinel: TAXII feed, analytic rules, hunting, repeating case pattern** (LIVE) | with Sentinel | with Sentinel | with Sentinel | with Sentinel | with Sentinel | with Sentinel | with Sentinel | with Sentinel; ISOC opt-in possible (feed untested there) |
| **Sentinel sign-in rules** (LIVE) | need Entra sign-in logs exported (Entra ID P1 or P2) | as Basic | yes (P1) | yes | as Basic | yes (P1) | yes | yes; sign-in logs can fall under the 5 MB grant |
| **Enrich playbook: comments, tags, related cases** (LIVE) | with Sentinel | with Sentinel | with Sentinel | with Sentinel | with Sentinel | with Sentinel | with Sentinel | with Sentinel |
| **AI summary** (LIVE, your Azure OpenAI) | with Sentinel + Azure OpenAI | same | same | same | same | same | same | same |
| **Security Copilot plugin** (PLANNED) | not built | not built | not built | not built | not built | not built | not built | not built; included SCUs could run it once it exists |
| **Defender XDR without Sentinel, related cases through Graph** (PLANNED) | design only | design only | design only | design only | design only | design only | design only | design only |

Sources for the licence side: [Learn: Microsoft Defender service description](https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-defender-service-description) (updated 2026-11-03) for which licences carry Defender for Endpoint Plan 1 and 2 and Defender for Office 365 Plan 1 and 2. Custom indicators on Defender for Business, advanced hunting needing Plan 2, and the Exchange block-list caps come from the Learn pages cited on [Requirements](/defender-sentinel/requirements/) (read 2026-12-02), not re-read today.

## What it costs with DugganUSA, at 25, 300 and 2,500 seats

**Assumptions (ours, not measured at a customer):** incidents a day grow with the size of the security team, not the seat count. We use **5 a day** at 25 seats, **20 a day** at 300 seats and **50 a day** at 2,500 seats. Microsoft running costs are East US list prices from [What it costs you to run](/defender-sentinel/customer-cost/): "low" is the built-in Logic Apps price with no AI summary, "high" is the connector price with the AI summary on. Business Premium and Defender for Business stop at 300 users, so they have no 2,500-seat row.

### 25 seats

| You have | Microsoft licence a month | DUSA setup | DugganUSA plan | Microsoft running cost for our pieces | Our share of the total |
|---|---|---|---|---|---|
| Business Premium, no Sentinel | $550 | both scripts | Free, $0 | $0 (indicators and block entries cost nothing extra) | $0 |
| Business Premium + Sentinel | $550 + your other Sentinel data | scripts + Sentinel pieces, 5 incidents a day | Free if you limit lookups to 5 per incident; otherwise Pro, $99 | about $3.35 to $5.45 | $3 to $105, against $550 |
| Business Premium + Defender Suite | $800 | scripts + Defender hunting (after the all-users switch) | Free, $0 | $0 | $0 |
| Business Standard + Defender for Business | $350 + $75 = $425 | Defender custom indicators; block list at the 500 cap | Free, $0 | $0 | $0 |

**Honest note for 25 seats:** with no Sentinel, we cost nothing and the licence you already have does the work. If you add Sentinel and pick Pro, $99 a month is about 18% of a $550 licence bill. That is the one place in this table where our plan is a noticeable share. Stay on Free (lookups capped at 5 per incident) until the related cases are saving someone real time.

### 300 seats

| You have | Microsoft licence a month | DugganUSA plan | Microsoft running cost for our pieces (20 incidents a day) | Notes |
|---|---|---|---|---|
| Business Premium | $6,600 | Free for scripts only; Pro ($99) with Sentinel | $0 scripts only; about $3.70 to $12.15 with Sentinel | At the 300-user ceiling. Growing past it means an enterprise plan |
| Business Premium + Defender Suite | $9,600 | as above | as above | Gives Defender hunting once every user is licensed |
| E3 | $11,700 | Pro, $99 | about $3.70 to $12.15 | No device hunting (Plan 1). Block-list cap 1,000 |
| E3 + Defender Suite | $15,300 | Pro, $99 | about $3.70 to $12.15 | ISOC eligible |
| E5 | $18,000 | Pro, $99 | about $3.70 to $12.15 | 120 Security Copilot units a month included; 5 MB grant for sign-in logs |
| E7 | $29,700 | Pro, $99 | about $3.70 to $12.15 | As E5 |

Our part (Pro plus running cost) is about **$103 to $111 a month**: under 2% of the cheapest 300-seat licence above, and well under 1% of E5.

### 2,500 seats

| You have | Microsoft licence a month | DugganUSA plan | Microsoft running cost for our pieces (50 incidents a day) | Notes |
|---|---|---|---|---|
| E3 | $97,500 | Pro, $99 (about 500 lookups a day, inside 2,000) | about $4.40 to $25.50 | No device hunting. Block-list cap 1,000 |
| E3 + Defender Suite | $127,500 | Pro, $99 | about $4.40 to $25.50 | ISOC eligible |
| E5 | $150,000 | Pro, $99 | about $4.40 to $25.50 | 1,000 Security Copilot units a month; 5 MB grant covers up to 12.5 GB a day of the listed Microsoft tables |
| E7 | $247,500 | Pro, $99 | about $4.40 to $25.50 | As E5 |

Enterprise ($995 a month) is for providers managing other organisations and for teams that need more than 2,000 lookups a day; 2,500 seats on its own does not require it. At this size our part is under 0.2% of the licence bill. Your other Sentinel data (sign-in logs, firewall logs) will be far bigger than either.

## What you get, in plain words

- **Business Premium (or Defender for Business):** your laptops and phones block or alert on addresses our research has tied to attacks, and your mail filter refuses our worst domains and links. No new console, no new agent: it happens inside Defender and Exchange, which you already run.
- **Adding Sentinel, on any licence:** every incident arrives with the first two questions already answered ("do we know this address?" and "have we seen this before, and what did we do?"). Your analyst starts at the decision, not the search.
- **E5, E7 or a Defender Suite:** you can also hunt across device, mail and identity data for our indicators, save those hunts as custom detections, and use a larger mail block list.

## When to upgrade, and when not to

- **Do not upgrade your Microsoft licence for us.** Every piece that needs only Defender for Business or Exchange works on Business Premium. Upgrade for Microsoft's own reasons.
- **Business Standard to Business Premium (+$8 per user list):** the first upgrade that changes what we can do. You get an endpoint to send indicators to and Defender for Office 365 Plan 1. If you only want the endpoint part, Defender for Business alone is $3 per user.
- **Business Premium to Defender Suite (+$10):** worth it for device hunting and Defender for Office 365 Plan 2, but only if you license **every** user. A partial add-on changes nothing until the all-users switch.
- **E3 to E3 + Defender Suite (+$12) or E5 (+$21):** the trigger is wanting to hunt on device data, or wanting Security Copilot (E5 only) or ISOC. For our pieces alone, E3 is enough.
- **Free to Pro ($99):** when you run the enrich playbook on more than two or three incidents a day, or want every column (confidence, family, neighbours, what it did at our edge).
- **Pro to Enterprise ($995):** when you manage other organisations' tenants, or need more than 2,000 lookups a day.

## Microsoft sources, all read 2026-12-06

- [Microsoft 365 security for SMB: plans and prices](https://www.microsoft.com/en-us/security/pricing/small-medium-business): Business Standard, Business Premium, Defender for Business, Defender for Office 365 Plan 1, Entra ID P1, Intune prices; 300-user limits.
- [SMB security add-on plans](https://www.microsoft.com/en-us/security/pricing/small-medium-business/security-add-on-plans): Defender Suite, Purview Suite, and the combined suites for Business Premium.
- [Enterprise plans](https://www.microsoft.com/en-us/security/pricing/enterprise-plans): E3, E5, E7 and the no-Teams prices, Defender Suite and Purview Suite for E3, Entra Suite. Footnote: extended retention, Content Hub, Threat Intelligence Platform and SOC optimisation "begin rolling out on or after November 15, 2026".
- [Enterprise security suites](https://www.microsoft.com/en-us/security/pricing/enterprise/security-suites): "Microsoft Defender Suite (previously Microsoft 365 E5 Security)".
- [Learn: Microsoft Defender service description](https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-defender-service-description), updated 2026-11-03.
- [Learn: Business Premium security FAQ](https://learn.microsoft.com/en-us/microsoft-365/admin/security-and-compliance/m365bp-security-faq), updated 2025-11-12.
- [Learn: Defender for Business FAQ](https://learn.microsoft.com/en-us/defender-business/mdb-faq), updated 2026-12-05.
- [Learn: Security Copilot for Microsoft 365 E5 and E7](https://learn.microsoft.com/en-us/copilot/security/security-copilot-inclusion), updated 2026-06-19.
- [Security Copilot pricing](https://www.microsoft.com/en-us/security/pricing/microsoft-security-copilot/): no list price shown.
- [Sentinel benefit for Microsoft 365 E7, E5, A5, F5 and G5](https://azure.microsoft.com/en-us/pricing/offers/sentinel-microsoft-365-offer): no page date.
- [Ignite 2026: What's new in Microsoft Sentinel](https://techcommunity.microsoft.com/blog/microsoftsentinelblog/ignite-2026-whats-new-in-microsoft-sentinel/4571174), 2026-11-17, and [What's new in Microsoft Defender and Sentinel](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/ignite-2026-whats-new-in-microsoft-defender--sentinel/4569975), 2026-11-17: ISOC eligibility, opt-in from 2026-11-17, $2.4 per GB claim, 90-day Defender data retention (preview).
- [Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/): no security licence or price changes; runtime protection for local AI agents "will be available to Defender for Endpoint P2 customers".
- [Azure Retail Prices API](https://prices.azure.com/api/retail/prices), Sentinel meters, East US.

**Not read, so UNKNOWN:** the Business Basic price and contents (Microsoft's compare pages did not answer our requests); whether Defender Suite for Business Premium includes Entra ID P2 (Microsoft's add-on page lists capabilities, not components); the Security Copilot provisioned SCU list price; which data ISOC's $2.4 per GB applies to.
