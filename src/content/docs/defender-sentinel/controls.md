---
title: Controls DUSA helps you meet
description: Which NIST CSF 2.0, NIST 800-53, NIST 800-171 / CMMC Level 2, ISO 27001:2022 and CIS v8.1 controls DUSA helps with, and the evidence each live piece leaves in your own tenant.
sidebar:
  order: 5.5
---

Last checked **2026-12-07**. Control IDs are written from each framework's published identifiers; check them against the edition your auditor uses.

Auditors ask the same question in every framework: **where does your threat intelligence come from, and
what do you do with it?** DUSA gives you an answer you can point at, inside the Microsoft tools you already
run.

Three rules for reading this page:

- **"Helps with" means exactly that.** The control is yours. DUSA supplies an input (intelligence) and a
  record (evidence). No product meets a control on its own, and we never say ours does.
- **Only live pieces count.** Every row below rests on something running today. Things we have built but
  not yet shipped are listed at the end, separately.
- **Evidence lives in your tenant.** Everything in the evidence column is something you can open yourself,
  in your own Sentinel, Defender, Azure or Cloudflare. You do not need us to produce it.

## The pieces, and what each one leaves behind

| Piece | What it does | Evidence it leaves in your environment |
|---|---|---|
| **TAXII connector** (Sentinel) | Brings our indicators into your workspace on your schedule | Rows in `ThreatIntelIndicators` from the DugganUSA source, each with confidence, dates and type; the connector's own health status |
| **Intel explorer** (Defender portal) | Shows our indicators next to Microsoft's, linked to MITRE ATT&CK techniques and threat actors | The indicators and their links, filterable by source |
| **Analytics rules** (Sentinel) | Alerts when someone signs in from an address on our list | Alerts and incidents, with the matching indicator |
| **Case enrichment** (Sentinel playbook) | Writes a plain answer into each case (seen by us, a public list we carry, or no record) and finds your related cases | A comment on the incident, with the source of every answer, and group labels on the case |
| **Indicator sync** (Defender for Endpoint / Business) | Turns our highest-confidence entries into device indicators, alert only by default | The custom indicators it created, and the alerts they raise |
| **Edge Shield** (your Cloudflare) | Blocks listed addresses before they reach your site | Block and observe decisions in your Workers logs (and in Sentinel, if you send them) |
| **Package checks** (MCP server and API) | Checks a dependency before it is installed: known-malicious lists and published vulnerabilities | The answer, with its source, in your agent's or pipeline's log |

## By framework

### NIST Cybersecurity Framework 2.0

| Control | What it asks | How DUSA helps |
|---|---|---|
| **ID.RA-02** | Cyber threat intelligence is received from information sharing forums and sources | The TAXII connector: a scheduled, recorded feed into Sentinel |
| **ID.RA-03** | Internal and external threats are identified and recorded | Indicators with type, confidence, source and dates; ATT&CK links in Intel explorer |
| **DE.CM-01** | Networks and network services are monitored for potentially adverse events | Analytics rules over your sign-in logs; Edge Shield at your web edge |
| **DE.AE-02** | Potentially adverse events are analyzed | Case enrichment: what we know about every address and domain in the case |
| **DE.AE-07** | Threat intelligence and other context are integrated into the analysis | Enrichment comments and related cases, written into the incident itself |
| **RS.AN-03** | Analysis establishes what took place during an incident | Related cases, open and closed, and what your team did last time |
| **GV.SC-07** | Risks from suppliers and third parties are understood and monitored | Package checks before a dependency or agent tool is installed |

### NIST SP 800-53 Rev. 5

| Control | Title | How DUSA helps |
|---|---|---|
| **PM-16**, **PM-16(1)** | Threat Awareness Program; automated means for sharing threat intelligence | A machine-readable feed (STIX/TAXII 2.1) arriving on a schedule |
| **RA-3(3)** | Dynamic Threat Awareness | Indicators refreshed continuously, with dates on every row |
| **RA-10** | Threat Hunting | Indicators to hunt with in your own logs, and a one-time First Look across the logs you already keep |
| **SI-4** | System Monitoring | Analytics rules and device indicators that alert on listed addresses |
| **SI-5** | Security Alerts, Advisories, and Directives | The feed itself, received and recorded in your workspace |
| **SC-7** | Boundary Protection | Edge Shield and firewall blocklists |
| **IR-4** | Incident Handling | Enrichment and related cases in each incident |

### NIST SP 800-171 Rev. 2 and CMMC 2.0 Level 2

| Practice | Requirement | How DUSA helps |
|---|---|---|
| **SI.L2-3.14.3** | Monitor security alerts and advisories, and act on them | The feed, recorded in Sentinel; alerts that cite the indicator |
| **SI.L2-3.14.6** | Monitor systems and communications to detect attacks and indicators of attack | Analytics rules and device indicators |
| **SI.L2-3.14.7** | Identify unauthorized use of systems | Sign-in alerts from listed addresses, including MFA-stopped attempts |
| **SC.L1-3.13.1** | Monitor, control and protect communications at the boundary | Edge Shield and blocklists |
| **IR.L2-3.6.1** | Establish an incident-handling capability | Enrichment and related cases inside each incident |

### ISO/IEC 27001:2022 (Annex A)

| Control | Title | How DUSA helps |
|---|---|---|
| **A.5.7** | Threat intelligence | Collection (the feed), analysis (enrichment and related cases), and use (alerts, device indicators, edge blocks), each leaving a record |
| **A.8.16** | Monitoring activities | Analytics rules and device indicators |
| **A.8.20** | Networks security | Edge Shield and IP blocklists at the boundary |
| **A.8.23** | Web filtering | Domain, URL and DNS blocklists |

### CIS Critical Security Controls v8.1

| Safeguard | Title | How DUSA helps |
|---|---|---|
| **9.2** | Use DNS Filtering Services | Our DNS blocklist |
| **9.3** | Maintain and Enforce Network-Based URL Filters | Domain and URL lists for your firewall or proxy |
| **13.1** | Centralize Security Event Alerting | Alerts and enriched incidents in Sentinel |
| **13.3** | Deploy a Network Intrusion Detection Solution | Suricata rules and IP lists for your sensors |
| **16.5** | Use Up-to-Date and Trusted Third-Party Software Components | Package checks before install |

## What to tell your auditor

A short version that is true for every row above:

> We receive threat intelligence from DugganUSA through the Microsoft Sentinel TAXII connector. Each
> indicator carries a confidence score and a named source. It is used in our analytics rules, written
> into our incidents by the enrichment playbook, and (where licensed) pushed to Defender for Endpoint as
> alert-only indicators. The records are in our own workspace.

Then show the rows in `ThreatIntelIndicators`, one incident with the DUSA enrichment comment, and the
connector's status.

## Built, not yet live

These would add rows above. They are not counted until they run in a live customer tenant:

- Exchange Online Tenant Allow/Block List sync (mail).
- Defender advanced hunting custom detections.
- Microsoft Entra named locations for Conditional Access.

## About us

We help with your controls; we do not certify you. DugganUSA holds no SOC 2 report. Our Cloud Security
Alliance STAR Level 1 entries are self-assessments, listed in the [public STAR registry](https://cloudsecurityalliance.org/star/registry/dugganusa-llc).

Related: [How DUSA fits Microsoft Defender](/defender-sentinel/how-it-fits/) ·
[Start here](https://github.com/pduggusa/dugganusa-sentinel/blob/main/docs/START-HERE.md)
