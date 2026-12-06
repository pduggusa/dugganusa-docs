---
title: Who uses what
description: Four kinds of reader - the small IT team on Microsoft 365 Business Premium, the MSP or MSSP running many tenants, the SOC on Microsoft Sentinel, and the compliance or CISO reader - and for each, the job, what to deploy and what it costs.
sidebar:
  order: 4
---

Costs below are list prices. "Microsoft" means what you pay Microsoft, not us; how those figures are built is on [What it costs you to run](/defender-sentinel/customer-cost/). DugganUSA prices are from the live [pricing page](https://analytics.dugganusa.com/pricing) (read 2026-12-06): Free $0, Pro $99 a month ($948 a year), Enterprise $995 a month ($9,950 a year). Checkout adjusts the USD price for regional purchasing power.

## 1. The IT generalist with Microsoft 365 Business Premium (no Sentinel)

**Who:** one or two people who look after everything, including security, at a small company. Business Premium includes Defender for Business. No Sentinel, no SOC.

**The job they hire it for:** "Stop my laptops and mailboxes from talking to known-bad places, without a new console and without false alarms I have to chase."

**What they deploy:**

- `mde-indicator-sync` (script, scheduled): our highest-confidence indicators become Defender for Business custom indicators. Alert only at first; switch to block when the alerts look right.
- `exchange-tabl-sync` (script, scheduled): our top domains, web addresses and file fingerprints in the Exchange Online block list.
- Optionally, [Defender for busy people](/siem/defender-for-busy-people/): the three screens that matter.

**What they do not get (yet):** the playbooks, related cases and the AI summary all need Sentinel. The Defender-only version through Microsoft Graph is a design, not built.

**Licence facts (Microsoft, read 2026-12-06):** Business Premium is $22 per user per month list and stops at 300 users. It includes Defender for Business, Defender for Office 365 Plan 1 (block-list cap 1,000 web addresses) and Entra ID P1. Device hunting needs Defender for Endpoint Plan 2: the Defender Suite add-on (+$10) gives it only once **every** user is licensed and Microsoft Support switches the tenant. Full ladder: [By Microsoft licence](/defender-sentinel/by-licence/).

**What it costs them:**

- DugganUSA: **Free** is enough (both scripts fit in the 24 feed pulls a day per file; run both on one key every 2 hours at most, or use two free keys).
- Microsoft: **no extra charge** for custom indicators or block-list entries; they are part of the licence they already have. The only cost is wherever they run the scripts (a machine they already own, or a small scheduled job in Azure: not measured by us).

## 2. The MSP or MSSP running many client tenants

**Who:** a provider looking after many client tenants, usually with a Sentinel workspace per client, and a small team of analysts.

**The job:** "Give every client the same baseline intelligence and case handling, without building it per client, and without my analysts copying addresses into search boxes."

**What they deploy, per client workspace:** TAXII connector, analytic rules, repeating case pattern, DUSA-Enrich-Incident (tag-only), First Look on onboarding day. Plus the Defender for Endpoint sync for clients that have Defender for Endpoint or Defender for Business. Guide: [MSPs: many client workspaces](https://github.com/pduggusa/dugganusa-sentinel/blob/main/docs/assistant/06-msp-many-tenants.md). Not documented yet: deploying through Azure Lighthouse, and one key per client under one Enterprise subscription. Ask butterbot@dugganusa.com.

**What it costs them:**

- DugganUSA: **Enterprise**. One Enterprise subscription covers the MSP's own stack and every client it manages (pricing page). Pro covers your own internal stack only. Enrichment draws from the 50,000-a-day query allowance. Feed pulls are 24 a day per collection or file **per key**: 20 client workspaces each polling once a day fit; hourly polling on one key goes past 24 and each extra poll uses a query.
- Microsoft: each client workspace pays its own Microsoft costs (ingestion, Logic Apps runs). See the worked example for a mid-sized client on the cost page.
- Licences differ client by client. Which of our pieces work on each client's Microsoft 365 licence (Business Premium, E3, E5, the Defender Suite add-ons) is on [By Microsoft licence](/defender-sentinel/by-licence/).

## 3. The SOC with Microsoft Sentinel

**Who:** a security operations team on Sentinel (in the Defender portal), handling tens to hundreds of incidents a day.

**How we think about the work:** level 1 and level 2 are automation, level 3 is the human. Level 1 is "what is this address, do we know it?" Level 2 is "have we seen this before, and what did we do last time?" Both are lookups a machine should do before a person opens the case. Level 3 is judgement: the decision to contain, escalate or close. That stays with your analyst.

**The job:** "Every case should arrive already answered at levels 1 and 2, so my analysts spend their time deciding, not searching."

**What they deploy:** everything in the Sentinel column: TAXII connector, analytic rules, DUSA-Enrich-Incident with related cases (start `tag-only`, consider `tag-and-raise` after a week), repeating case pattern, First Look once, optionally the AI summary on their own Azure OpenAI, optionally report-hit. Defender for Endpoint sync for enforcement on devices.

**What it costs them (50 incidents a day):**

- DugganUSA: **Pro**. 50 incidents with up to 10 indicators each is up to 500 lookups a day, well inside Pro's 2,000. Free's 25 a day would cover two or three incidents.
- Microsoft: roughly **$4 to $26 a month** (East US list prices) on top of what they already pay, depending on region and on whether the AI summary is on. Breakdown: [worked example B](/defender-sentinel/customer-cost/#b-soc-on-sentinel-50-incidents-a-day).
- Their Microsoft licence is the bigger number by far: at 2,500 seats, E5 lists at $150,000 a month. On E5 or E7 they also get Security Copilot units and a Sentinel data grant that can cover sign-in logs, but **not** our feed. See [By Microsoft licence](/defender-sentinel/by-licence/).

## 4. The compliance reader or CISO

**Who:** the person who signs off on adding a third-party feed and automation to the security stack, or who answers the auditor.

**The job:** "Tell me what this touches, what leaves our tenant, who can change what, and how we would remove it."

**What to read:**

- [Architecture](/defender-sentinel/architecture/): every resource, every role grant at its scope, every data flow, and the removal steps.
- [What we give, what we take](/defender-sentinel/data-sovereignty/): what reaches DugganUSA, what we keep and for how long.
- Microsoft partner usage attribution and how to turn it off: on the same page.

**What it costs them:** nothing to read. Facts they may need for a questionnaire:

- DugganUSA is listed in the [CSA STAR Registry at Level 1](https://cloudsecurityalliance.org/star/registry/dugganusa-llc), which is a **self-assessment**, not an audit. We hold **no SOC 2 report**.
- Confidence on every indicator is capped at 95. Nothing here is guaranteed.
- The playbooks never close a case or lower a severity. The scripts never block by default and never touch entries they did not create.
