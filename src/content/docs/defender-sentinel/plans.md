---
title: Free, Pro and Enterprise
description: What each DugganUSA plan includes for Microsoft Sentinel and Defender, why each line sits in its plan, and whether it is live, built or planned.
sidebar:
  order: 5
---

**Live prices and limits** come from [/api/v1/billing/prices](https://analytics.dugganusa.com/api/v1/billing/prices) and the [pricing page](https://analytics.dugganusa.com/pricing), read on **2026-12-06**. If this page and those disagree, those are right.

| | Free | Pro | Enterprise |
|---|---|---|---|
| Price | $0 | $99 a month, or $948 a year (20% off). The first month of monthly Pro is 40% off ($59.40), applied at checkout | $995 a month, or $9,950 a year (two months free) |
| Billing | none | card and other methods through Stripe | the same, or NET-30 invoice |

Checkout adjusts the USD price for regional purchasing power. Every allowance resets at 00:00 UTC.

The templates, rules, queries and playbooks in the public repository are free and open source (MIT). Your plan decides how much of our service the key can use each day. The DUSA AI Pack is the exception: it is not open source, and it comes with Pro and Enterprise.

## What each plan includes

Status: **Live** = enforced in our code and served now (checked against the code running in production on 2026-12-06). **Coming** = built and running in our own tenant, not yet offered to customers. **Built** = exists, not released or not sold yet. **Planned** = not built.

| Line | Free | Pro | Enterprise | Status | Why it sits here |
|---|---|---|---|---|---|
| **Feed pulls**: TAXII polls (Sentinel connector) and CSV files (Defender for Endpoint and Exchange syncs) | 24 a day per collection or file | 24 a day per collection or file | 24 a day per collection or file | Live | The feed is the floor of protection, and an hourly Sentinel connector needs 24 polls. Before 2026-12-06 polls counted as queries, and a free hourly connector was refused every day. Every tier now gets enough to poll hourly. Paging through one poll is free. |
| Feed pulls past 24 a day | refused (HTTP 429) | each extra pull uses one query | each extra pull uses one query | Live | Paid plans have a query pool to absorb many workspaces on one key; Free does not. |
| **Indicator content** in the feed | the same indicators | the same | the same | Live | Free keys receive the same real-time indicators as every other plan. We do not hold back protection to sell it. |
| **Rules, hunting queries, Defender custom detections, repeating case pattern, First Look** | yes | yes | yes | Live | They run in your workspace on indicators you already imported. They cost us nothing per run, so they cost you nothing from us. |
| **Enrich playbook: verdict** (held, held basis, strength, verdict) | 25 lookups a day | 2,000 lookups a day | from the 50,000 queries a day | Live | A verdict is enough to tag a case and decide whether to look closer. 25 a day lets a small team try the playbook for real. |
| **Enrich playbook: full answer** (confidence, family or actor, lanes, network neighbours, first and last seen) | no (blank columns) | yes | yes | Live | This is the research and correlation behind the verdict: the part that saves an analyst the search. |
| **What it did / Tooling** (what an address did at our edge; whether its requests match a public tool or exploit) | no | yes | yes | Live | Our edge observations are first-party work. Pro's 2,000 lookups are their own allowance (they do not spill into the 2,000 queries; past 2,000 the playbook gets HTTP 429 and writes `unknown`). That is about 200 incidents a day at 10 indicators each. Enterprise draws lookups from its 50,000 queries. |
| **Related cases, open and closed** | runs (in your workspace) | runs | runs | Live (release 1.8.0) | It reads your own cases, not our service. Links by network block, domain, family and toolkit use the fields only Pro returns, so with a Free key it mostly finds same-address matches (read from the template; not tested with a Free key). |
| **DUSA AI Pack**: `DUSA-AI-Summary` (a short case summary) and `DUSA-AI-Analyst` (your model looks the case's public indicators up in our read-only Jeevesus service, at most 5 calls, and writes a summary with a fixed next step) | no | yes | yes | **Coming** (running in our own tenant since 2026-12-06) | Runs on **your own** Azure OpenAI, so the model cost is yours. It builds on the full enrichment answer (what it did, tooling, family), which only Pro and Enterprise return. Advisory only: it never closes or changes a case. The analyst's lookups count against your key's MCP tool calls. Release 1.8.0 had an earlier AI summary inside the enrich playbook; 1.9.0 removed it from the free core. Delivery (coming): your Pro or Enterprise key asks for short-lived (15-minute) download and Deploy to Azure links, see [How do I get the AI Pack?](/defender-sentinel/faq/#how-do-i-get-the-ai-pack). |
| **Report-hit** (optional) | yes | yes | yes | Live (release 1.9.0 sends only exact DugganUSA matches) | Sending us hits helps us retire dead indicators for everyone; it should never cost a plan. |
| **Search API queries** | 10 a day, 6 indexes, 20 results per call | 2,000 a day, all customer indexes, 500 results | 50,000 a day, all customer indexes, 1,000 results | Live | Search is research by a person or a script. Free is for evaluation. |
| **MCP tool calls** (for AI agents) | 100 a day (25 without a key) | 10,000 a day | 100,000 a day | Live | A separate allowance, so agents never eat the feed or enrichment budget. |
| **Enterprise analytics endpoints** (trending indicators, similar domains, typosquat detection, correlation report) and pattern analysis | no | no | yes | Live | Heavy queries across the whole corpus; priced for teams that run them as a service. |
| **Behavioural intelligence API** | no | no | yes | Listed on the pricing page; we did not find where the code enforces it, so treat it as **unverified** | |
| **MSP coverage**: one subscription covers the MSP's own stack and every client it manages | no | no (own internal stack only) | yes | Live (a licence term on the pricing page, not a code limit) | An MSP multiplies one key across many tenants; Enterprise's 50,000 a day is sized for that. |
| **Butterbot assistant** for code examples and integration help | no | 30 turns a day | 100 turns a day | Live | Help with integration work. |
| **Support** | none stated (email us anyway) | best-effort email | best-effort email, NET-30 invoicing | Live (live prices list support for Pro and Enterprise only) | We do not offer a response-time guarantee on any plan. |
| **Buy through Azure Marketplace** (Pro and Enterprise plans, on your Microsoft bill) | n/a | | | **Built**: in Microsoft certification, not live | |
| **Install from Sentinel Content hub** | | | | **Built**: submitted to Microsoft (pull request 15880), not merged | |
| **Related cases on Defender XDR without Sentinel** (Microsoft Graph) | | | | **Planned**: design only | |

## Which plan fits

### The small IT team: Free first, Pro when you outgrow it

Most of our readers are a small IT team on Microsoft 365 Business Premium or E3, with no Sentinel. For them:

- **Free covers the whole front door.** The Defender indicator sync (LIVE) and the Exchange block-list sync (BUILT) each fit inside Free's 24 pulls a day per file. Run both on one key every 2 hours at most, or use two free keys. The "Am I affected?" homepage check (LIVE) needs no key. Azure cost: none.
- **Free's limit you will feel first is 10 search queries a day**, used when someone looks an address up by hand or from a script. Ten is enough for "is this address bad?" now and then.
- **Pro ($99 a month)** when you look things up every day (2,000 queries a day, 500 results a call), want the full answer (confidence, family or actor, neighbours, what it did at our edge) instead of a verdict, or add Sentinel and the enrich playbook on more than two or three incidents a day.
- **Enterprise** only if you are, or hire, a provider covering other organisations.

### Everyone else

- **Free**: also the feed into Sentinel, our rules and hunting queries, and the enrich playbook on a handful of cases a day.
- **Pro**: a SOC that wants every case answered in full: up to about 200 incidents a day at 10 indicators each. Pro also brings the DUSA AI Pack once it is offered (coming).
- **Enterprise**: an MSP or MSSP covering clients, or a SOC above that volume, or anyone who needs invoicing and the enterprise analytics endpoints.

What each persona deploys and pays: [Who uses what](/defender-sentinel/personas/). What Microsoft charges you on top: [What it costs you to run](/defender-sentinel/customer-cost/).
