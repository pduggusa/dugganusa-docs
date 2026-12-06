---
title: How it fits
description: What each piece of DUSA for Microsoft Defender does, in plain words, and which Microsoft product it lands in.
sidebar:
  order: 1
---

In one line: **we sell security feeds and protection.** If you already pay for Microsoft security, we put our threat intelligence into the tools you already own, and we add automation so your team does less by hand.

Everything below runs in your tenant. You install it from our public repository ([github.com/pduggusa/dugganusa-sentinel](https://github.com/pduggusa/dugganusa-sentinel), MIT licence, release 1.9.0). The DUSA AI Pack is the one exception: it is a separate Pro and Enterprise feature, delivered privately, not part of the public repository. Every resource it creates has a name starting with **DUSA**, so searching "DUSA" in Sentinel, Logic Apps or your resource group finds all of it.

## The pieces

| Piece | What it does, in plain words | Lands in | Status |
|---|---|---|---|
| **TAXII connector** | Pulls our list of bad addresses, domains, web addresses and file fingerprints into Sentinel once a day or once an hour. Each entry has a confidence score from 0 to 95. | Sentinel `ThreatIntelIndicators`; Defender portal **Threat intelligence > Intel explorer** | Live |
| **Analytic rules** | Alert when someone signs in **successfully** (or gets the password right and is stopped by MFA) from an address on our list. Failed tries become one quiet daily digest. A third rule spots API keys and tokens written into your logs, without copying the secret into the alert. | Sentinel incidents | Live |
| **Hunting queries** | Ready searches: what arrived from our feed, which of our indicators your firewall and proxy logs already hold, new command-and-control servers in the last 6 hours, a 30-day look back. | Sentinel **Hunting** | Live |
| **DUSA-Enrich-Incident** (playbook + automation rule) | When a case opens, looks up each IP, domain, URL host and file hash in it, and writes the answer into the case: do we hold it, how strongly, what family, and two columns from our own edge: **What it did** (how often it hit our traps and blocks, which paths, which user agents, over what dates) and **Tooling** (whether its requests match a public exploit repository, or not). Adds `DUSA:<verdict>` tags. Then searches **your own** past cases, open and closed, and writes "we've seen this before: this is what we did last time": the earlier cases that share an indicator, toolkit, family, /24 network or domain, and what your team decided on each. A Free key fills the verdict only (25 lookups a day); Pro fills every column. | Sentinel incident comments and tags | Live |
| **DUSA AI Pack: DUSA-AI-Summary** (Pro and Enterprise) | A 3 to 4 sentence summary of the case, written by **your own** Azure OpenAI deployment from the case's structured facts only, ending with one of a fixed set of next steps. Sends nothing to DugganUSA. | An incident comment | **Coming** (running in our own tenant since 2026-12-06). Release 1.8.0 had an earlier version inside the enrich playbook; 1.9.0 removed it from the core pack |
| **DUSA AI Pack: DUSA-AI-Analyst** (Pro and Enterprise) | Your own Azure OpenAI model looks this case's public indicators up in our read-only Jeevesus service (at most 5 calls, each one listed in the comment), reads what our edge did with them, and writes a summary with one of four fixed next steps. | An incident comment | **Coming** (running in our own tenant since 2026-12-06) |
| **DUSA - repeating case pattern** (rule) | Once a day: if 3 or more cases in 14 days share a network block, domain, family or tool, opens one Informational case that lists them. | Sentinel incidents | Live |
| **DUSA-First-Look** (run once) | On the day you install, checks which of our indicators your existing logs already contained, and opens one Informational case with the answer per table. Delete it after reading. | One Sentinel incident | Live |
| **DUSA-Report-Feed-Hit** (optional playbook) | Tells us which of our indicators showed up in your incidents, so we can drop dead entries. From 1.9.0 it first checks each value against your own `ThreatIntelIndicators` and sends only exact DugganUSA matches, never private, reserved or public-resolver addresses. Read [what it sends](/defender-sentinel/data-sovereignty/#report-hit-playbook-optional) before you turn it on. | Sends to DugganUSA | Live |
| **Defender for Endpoint indicator sync** (script) | Loads our highest-confidence entries as custom indicators on your devices. Alert only by default; block when you choose. Never touches indicators it did not create. | Defender for Endpoint / Defender for Business | Live (script you schedule) |
| **Exchange Online block list sync** (script) | Loads our highest-confidence domains, web addresses and file fingerprints into the Tenant Allow/Block List, so mail carrying them is stopped. | Exchange Online | Built (tested in a lab, not yet run on a customer tenant) |
| **Defender advanced hunting queries** | The same questions as the Sentinel queries, written for the Defender portal: devices that connected to, looked up or downloaded something on our list, and mail that carried it. | Defender **Advanced hunting** | Live (published) |
| **Defender XDR custom detections** (two rules, hourly) | *DugganUSA - device connected to a DugganUSA IP indicator* and *DugganUSA - mail carried a DugganUSA indicator*. They turn the hunting questions into alerts in your Defender incident queue. They need Sentinel connected to the Defender portal, plus Defender for Endpoint P2 (devices) or Defender for Office 365 (mail). | Defender alerts and incidents | Live (installed and running in our own tenant since 2026-12-06; their first run [caught our own false positive](/defender-sentinel/faq/#what-happens-when-you-get-one-wrong)) |
| **Related cases without Sentinel** (Defender XDR only, through Microsoft Graph) | The "we've seen this before" logic for tenants that have Defender XDR but no Sentinel. | Defender incidents | **Planned**: a design document, not built |
| **Sentinel Content hub solution** | One-click install from inside Sentinel. | Sentinel Content hub | Built (submitted to Microsoft, pull request 15880, not merged) |

## How a case flows (Sentinel)

1. The feed arrives in `ThreatIntelIndicators` on your schedule.
2. A rule (ours or yours) opens an incident.
3. The automation rule **DUSA - enrich new incidents** runs **DUSA-Enrich-Incident**. Within seconds the incident has:
   - a comment, *DUSA enrichment*: one row per indicator, with the verdict, confidence, family, network neighbours, what it did at our edge, and when we first and last saw it;
   - tags such as `DUSA:observed` and group labels such as `DUSA-net:203.0.113.0/24`;
   - a second comment, *DUSA - related cases (open and closed)*: the most useful earlier case in your workspace (who closed it, how, the closing note), and a table of other related cases with one sentence each on why they are related;
   - with the AI Pack (Pro and Enterprise, coming), a summary comment from your own Azure OpenAI, and on demand an analyst comment.
4. A person reads one case that already says what is known. They decide.

What the playbook never does: close a case, lower a severity, or change anything outside the incident it runs on. In the default mode (`tag-only`) it does not change severity at all.

## Who does which level of work

- **Level 1 and level 2 are automation**: tags, the enrichment, related cases, the daily pattern rule and, with the AI Pack, a written summary.
- **Level 3 is a person.** Every AI comment is advisory only. The AI Pack never closes a case, changes severity, adds tags or runs a response action. Its next step is always one of a short fixed list, checked by the playbook; anything else is dropped.
- **A real case from 2026-12-06**, in our own workspace: a reconnaissance probe whose addresses our edge had already blocked or sent to a decoy. The AI Pack described the family field as a behaviour label ("labelled config_probe"), not as malware, read what our edge had done with each address, and suggested *Close as mitigated at the edge*. Closing it was still a person's decision.
- **The first run of a new AI Pack playbook may post an honest HTTP 403** ("not written") comment. Azure role assignments take a few minutes to apply; later cases get the summary.

## What the verdicts mean

These are the words printed in every *DUSA enrichment* comment:

- **observed**: seen by DugganUSA sensors
- **curated**: DugganUSA research
- **feed**: a public list we redistribute, named at its source
- **reference-only**: named in public proof-of-concept code or vendor research, not a detection
- **block-coverage**: a range we carry covers it, no exact record
- **adjacent-only**: not held, but its /24 or registrable domain is
- **not-held**: no record
- **unknown**: the lookup failed or was incomplete. It is **not** clean.

"No record" from us means we have no record. It never means the thing is safe.

## What it does not do

- It does not replace Defender, Sentinel or your mail filter. It feeds them.
- It does not block by default. Device and mail blocks are your choice.
- It does not show up on Defender's own entity pages or Microsoft's threat analytics. Ours appears in Intel explorer, in hunting, and in your rules and incidents.
- It does not claim certainty. Confidence tops out at 95.

Next: [Architecture](/defender-sentinel/architecture/) for exactly what gets deployed, or [Requirements](/defender-sentinel/requirements/) for what you need first.
