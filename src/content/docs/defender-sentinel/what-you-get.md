---
title: What you get, and what you got
description: What DUSA for Microsoft Defender puts in your Microsoft tools, and the report that shows what it did for you, including the 30-day lookback and every case, open and closed.
sidebar:
  order: 0.5
---

Last checked **2026-12-07**. Everything on this page is live. Every number from our own tenant is labelled as ours.

Two questions every buyer asks. **What do I get?** is about the first day. **What did I get?** is about every
month after it, and it is the one you have to answer to your boss, your auditor or your client.

## What you get

Everything runs in **your** Microsoft tenant. Your logs stay with you; see [What we take, what we give](/defender-sentinel/data-sovereignty/).

| You get | Where you see it | What it does for you |
|---|---|---|
| **The DugganUSA feed** | Microsoft Sentinel threat intelligence, and Defender's Intel explorer | Known-bad addresses, domains, URLs and file hashes, each with a confidence score and the source it came from. Threat actors and the techniques they use come with it, so an indicator has a name and a story. |
| **Detection rules** | Sentinel analytics | A case when a listed indicator touches your sign-ins, endpoints, email, DNS or firewall. A case when the same network, domain or malware family keeps coming back. A case when an address blocked at your website edge also shows up on a sign-in or in Microsoft 365 (High if the sign-in succeeded). |
| **Every case explained** | The case itself, in Sentinel or Defender | The enrich playbook adds a verdict label, what we know about each indicator and why, links to earlier cases that share it, and a snapshot of the matching log rows (kept as evidence even after your logs age out). It changes nothing by default: it labels and comments only. |
| **A first look** | One case on day one | Your last 90 days of logs, re-read against today's list: what had already reached you before you installed. |
| **An email when it matters** | Your inbox | One email per new open case at Medium or High. Probes stopped at your website edge never email, so the email means a person should look. [Deploy it](https://github.com/pduggusa/dugganusa-sentinel#email-when-a-case-is-worth-a-look-1130) (workspace name and an email address). |
| **A customer report** | Sentinel workbook **DUSA - DugganUSA report** | See below. |
| **Your website edge** (if you send its decisions) | Sentinel table `DugganUSAEdgeDecisions_CL` | Every block and trap hit at your website, already answered: what it is, whether it is on the feed, who is behind it. |

Setup is Deploy to Azure buttons, one per piece, in order: [Sentinel setup](/siem/sentinel/). Which pieces your
licence can run: [By Microsoft licence](/defender-sentinel/by-licence/).

## What you got: the report

The **DUSA - DugganUSA report** workbook answers "what did DUSA do for us this month?" from your own data.
[Deploy it](https://portal.azure.com/#create/Microsoft.Template/uri/https%3A%2F%2Fraw.githubusercontent.com%2Fpduggusa%2Fdugganusa-sentinel%2Fmain%2FSolution%2FWorkbooks%2Fazuredeploy.json)
(one input: your workspace name). It reads only your workspace and sends us nothing.

**To open it:** Microsoft Sentinel (in the Defender portal or the Azure portal) > pick your workspace >
Threat management > **Workbooks** > **My workbooks** > **DUSA - DugganUSA report**. Pick a time range;
**Export** or **Print** gives you a PDF.

**1. What the feed delivered.** Active indicators by type and confidence, and how many your rules would act on.

**2. The 30-day lookback.** This is the part nobody else can show you. Every indicator on today's list is
checked against your last 30 days of logs, so an address we list this week is found in last month's logs,
before anything could have alerted on it. Each one gets an answer:

- **Signed in: act now.** Someone signed in from it. Check that user today.
- **Reached you, no case: review.** It touched your sign-ins, endpoints, email or firewall and nothing alerted.
- **Case raised.** A case exists, open or closed, and the report names it.
- **Blocked at your edge.** It was stopped at your website. Nothing to do unless it shows up somewhere else.

Each row says what the indicator is in plain words, where it showed up, and what to do next. The report also
shows what it read: which of your log sources had data and how many addresses it checked, because **"nothing
found" only means something if a lot was checked.**

**3. Cases.** Every case DUSA raised or labelled, **open and closed**: how it was closed, how long it took,
and your team's closing note as written. A closed case is part of the record, so it stays in the report.

**4. Your website edge.** What your firewall or web edge blocked, where it came from and what it was after.

### What the report showed in our own tenant

DugganUSA runs DUSA on itself. 30 days to 2026-12-07, at the default match floor of 80:

- **171** feed indicators reached us, out of 335 addresses in our logs.
- **161** were stopped at our website edge. **10** became cases. **None** got past the edge.
- **14** cases: 9 open, 5 closed (4 benign, 1 false positive, which was our own feed's mistake, now removed). Median time to close: **0.8 hours**.

Ours is a small tenant with few users, so most of what reaches us arrives at the website. A tenant with more
people will see more on sign-ins, email and endpoints, which is where the "review" list matters most.

## What it does not do

- It does not block anything on its own. Blocking stays with your Defender settings and your firewall.
- It does not read logs you do not send to Sentinel. The lookback's source list shows exactly what it read.
- A verdict on an older case is the one given when the case was enriched. An address we list later can read
  "not held" on a case from before, and that is correct for that day.

## Trying it out, and removing it

DUSA never creates, connects or deletes a workspace. It adds pieces to the workspace you pick, each named
**DUSA** or **dugganusa**, so removing it means deleting those pieces: the `DUSA-` Logic Apps and their
`azuresentinel-DUSA-` connections, the **DUSA -** rules, saved searches and workbook, the **DUSA - case worth a look** alert and its
**DUSA-notify** action group, and the DugganUSA data connector. Never delete your workspace to remove DUSA. The full list is in the
[README](https://github.com/pduggusa/dugganusa-sentinel#trying-dusa-out-and-removing-it).

**If you made a workspace only to try DUSA**, remove it in this order: disconnect it in the Defender portal
(System > Settings > Microsoft Sentinel > Workspaces), remove Microsoft Sentinel from it, then delete it with
**permanent delete**. Skip that and the Defender portal keeps listing it for 14 days, and Workbooks fails with
"Fail to fetch permissions". We know because we did it to ourselves while testing.

Related: [Controls DUSA helps you meet](/defender-sentinel/controls/), [What it costs you to run](/defender-sentinel/customer-cost/), [Plans](/defender-sentinel/plans/).
