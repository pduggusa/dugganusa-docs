---
title: Who uses what
description: Four kinds of reader - first and most common, the small IT team on Microsoft 365 Business Premium or E3 with Windows, Macs and an online shop; then the MSP or MSSP running many tenants, the SOC on Microsoft Sentinel, and the compliance or CISO reader - and for each, the job, what to deploy and what it costs.
sidebar:
  order: 4
---

Costs below are list prices. "Microsoft" means what you pay Microsoft, not us; how those figures are built is on [What it costs you to run](/defender-sentinel/customer-cost/). DugganUSA prices are from the live [pricing page](https://analytics.dugganusa.com/pricing?utm_source=docs&utm_medium=defender-sentinel-personas&utm_campaign=defender) (read 2026-12-06): Free $0, Pro $99 a month ($948 a year), Enterprise $995 a month ($9,950 a year). Checkout adjusts the USD price for regional purchasing power.

## Who we serve, said plainly

- **First and most of all: the small IT team.** One to three people, nobody working security cases full time, Microsoft 365 Business Premium or E3 already paid for, Windows PCs and Macs, a website or an online shop. Your devices and mailboxes start refusing known-bad addresses, inside the Defender and Exchange you already own, at **no Azure cost**, on our **Free** plan. We also offer a free check of what your shop's homepage loads.
- **IT teams on E5 or E7** who already pay for Defender and want it to block and flag more, without another console.
- **Security teams running Microsoft Sentinel** who want the first two levels of triage (what is this address, have we seen it before) done before a person opens the case. This is also where a small team goes next, once it hires security staff.
- **MSPs and MSSPs looking after many client tenants**, who need the same baseline in every one. One Enterprise subscription covers all the clients you manage.

**Who we are not for**, honestly:

- **Organisations that need a fully offline or air-gapped feed.** Everything here pulls from our servers over the internet. We ship no offline bundle and no on-premises appliance.
- **Anyone looking for someone to run their security for them.** We do not watch your alerts around the clock. Automation does the first two levels, and the decision stays with your people.
- **Buyers who require a SOC 2 report.** We have none. Our only attestation is a CSA STAR Level 1 self-assessment.
- **Azure Government, GCC High or sovereign clouds.** We have built and tested in commercial Azure only.
- **Defender customers without Sentinel who want the playbooks.** Without Sentinel you get the Defender and Exchange syncs. The Graph version of the playbooks is a design, not built.

The rest of this page takes each kind of reader in turn.

## 1. The small IT team: Microsoft 365 already paid for, Windows and Mac, a website or online shop

**This is most of the market.** One to three people look after all of IT, security included. Nobody's job is working security cases.

**What they already have:**

- **Microsoft 365 Business Premium or E3**, so Defender for the devices and Defender for Office 365 Plan 1 for mail are already paid for.
- Entra ID, Exchange Online, Teams, and Intune for the Windows PCs.
- Macs, often managed with a separate Mac tool.
- A company website, and often one or more online storefronts on a hosted shop platform.
- Usually a password manager and a cloud helpdesk.

**The job:** "Make the Defender and mail filtering we already pay for block more, on the Macs as well as the PCs, and tell me if one of our shop fronts starts loading something bad. Don't give me a queue I have no one to work."

**What we recommend, honestly:**

1. **Exchange block list sync** (`exchange-tabl-sync`, BUILT). Works on any Exchange Online plan. With Defender for Office 365 Plan 1 (Business Premium or E3) the list holds up to 1,000 web-address blocks. Start here: it is the least work and protects every mailbox.
2. **Defender custom indicators** (`mde-indicator-sync`, LIVE), **if the Macs are onboarded to Defender**, not only the PCs.
   - Business Premium's Defender for Business and E3's Defender for Endpoint Plan 1 both take our indicators. Defender for Business supports Windows, Mac, Android and iOS ([Learn: Defender for Business FAQ](https://learn.microsoft.com/en-us/defender-business/mdb-faq), read 2026-12-06).
   - We have seen our indicator raise an alert on a Mac running Defender, in our own tenant on 2026-12-04. **We have not tested blocking on a Mac.**
   - IP, URL and domain indicators block outside Edge only when **network protection** is in block mode ([our Defender guide](https://github.com/pduggusa/dugganusa-sentinel/tree/main/Defender)), so check that on both kinds of machine before you switch from alert to block.
   - Your Mac management tool is not involved. The sync talks to Defender, not to the Mac.
   - Set `DUGGANUSA_PROTECTED_DOMAINS` to your own domains and your storefronts' domains before you choose block.
3. **"Am I affected?" for each storefront and the company site** (LIVE): [analytics.dugganusa.com/am-i-affected](https://analytics.dugganusa.com/am-i-affected?utm_source=docs&utm_medium=defender-sentinel-personas&utm_campaign=defender). No key needed; the result arrives by email after you confirm your address. Read its limits:
   - It loads **the homepage only**, once. It does not see checkout, login or other pages.
   - It reads the page's HTML and does not run it. So it **catches a bad address written into your page** (for example a skimmer script added to a theme). It **cannot see code hidden inside a vendor's own script file**.
   - A clean result means "nothing on our list", not "safe".
4. **DugganUSA plan: Free.** Both scripts fit Free's 24 pulls a day per file. Run them on one key every 2 hours at most, or use two free keys.

**When Sentinel is NOT worth it for them:** with no one whose job is to read incidents, the Sentinel playbooks produce well-annotated cases that nobody opens. Our feed is about $3 a month in Sentinel, but the Entra sign-in and device logs you would also send cost more. The real cost is the queue. Revisit Sentinel when they hire a security person or hand monitoring to an MSP or MSSP. At that point, persona 2 or 3 applies.

**Gaps we have, named:**

- **No helpdesk integration.** Nothing posts to their helpdesk. Defender's own alert emails can be sent to the helpdesk's inbound address, if it turns email into tickets. That is a Defender and helpdesk setting, not something we ship.
- **Nothing for the password manager, the Mac management tool or Apple's device enrolment.** We do not integrate with them.
- **No storefront-platform app.** The homepage check is all we offer for the shops.
- **Nothing for Entra Application Proxy** or the published internal apps behind it.
- **Domain controls are not ours to fix, but worth fixing:** more than one admin with MFA on the domain registrar account, and DNSSEC and CAA records where the registrar and DNS host support them. Good mail authentication does not protect a domain whose registrar login is a single point of failure.

**What it costs them:** DugganUSA **Free**, $0. Microsoft: **no extra charge** for custom indicators or block-list entries, and **no Azure cost at all**. The only cost is wherever they run the two scripts: a machine they already own, or a small scheduled job outside Azure (not measured by us). Their time: an afternoon to set up both scripts on a schedule, then a weekly look at what the alerts flagged before switching to block.

**Free first, Pro when they outgrow it.** Free gives 10 search queries a day, which is plenty for an occasional "is this address bad?". When someone starts looking addresses up every day, or wants the full answer (confidence, family, neighbours, what it did at our edge) instead of a verdict, Pro is $99 a month.

**The upgrade path, later:** Sentinel and the enrich playbook with related cases (LIVE), and the DUSA AI Pack (Pro and Enterprise), are for when they hire a security person or hand monitoring to an MSP or MSSP. Then persona 2 or 3 applies.

**Licence facts (Microsoft, read 2026-12-06):** Business Premium lists at $22 per user per month, stops at 300 users, and includes Defender for Business, Defender for Office 365 Plan 1 (block list holds up to 1,000 web addresses) and Entra ID P1. E3 lists at $39 and includes Defender for Endpoint Plan 1, Defender for Office 365 Plan 1 and Entra ID P1. Full ladder: [By Microsoft licence](/defender-sentinel/by-licence/).

The next three readers are the upgrade path: the same tools, plus Sentinel, plus people to work the cases.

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

**What they deploy:** everything in the Sentinel column: TAXII connector, analytic rules, DUSA-Enrich-Incident with related cases (start `tag-only`, consider `tag-and-raise` after a week), repeating case pattern, First Look once, the two Defender custom detections if they have Defender for Endpoint P2 or Defender for Office 365, optionally the DUSA AI Pack on their own Azure OpenAI (Pro or Enterprise), optionally report-hit (release 1.9.0 or later). Defender for Endpoint sync for enforcement on devices.

**What it costs them (50 incidents a day):**

- DugganUSA: **Pro**. 50 incidents with up to 10 indicators each is up to 500 lookups a day, well inside Pro's 2,000. Free keys do not work here, because the playbook runs in Azure.
- Microsoft: roughly **$4 to $26 a month** (East US list prices) on top of what they already pay, depending on region and on whether the AI Pack summary is on. Breakdown: [worked example B](/defender-sentinel/customer-cost/#b-soc-on-sentinel-50-incidents-a-day).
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
