---
title: What it costs you to run
description: What you pay Microsoft (not DugganUSA) to run DUSA for Microsoft Defender - Sentinel ingestion of our indicators, Logic Apps runs per incident, queries, Azure OpenAI for the optional AI Pack and Defender for Endpoint custom indicators - with sources, dates and worked examples.
sidebar:
  order: 6
---

This page is about **your Microsoft bill**, not our price. Our plans are on [Free, Pro and Enterprise](/defender-sentinel/plans/). To see both bills for your own number of cases, use the [calculator](/defender-sentinel/prices/).

**How to read the numbers.** Prices are Microsoft's **USD list prices, pay-as-you-go**, read on **2026-12-06** from the [Azure Retail Prices API](https://prices.azure.com/api/retail/prices) (the data behind Microsoft's pricing pages, which load prices in the browser). We use **East US** unless we say otherwise. **Prices vary by region**, by currency and by your agreement (Enterprise Agreement, commitment tiers, credits). Check yours in the [Azure pricing calculator](https://azure.microsoft.com/pricing/calculator/). Where we could not get a number, we say **UNKNOWN**.

## The pieces you pay Microsoft for

### 1. Sentinel ingestion of our indicators

Our indicators land in the `ThreatIntelIndicators` table (and a little in `ThreatIntelObjects`). That table is **not** on Microsoft's list of free data sources, so it is billed like other Analytics-tier data. Sentinel also re-writes every active indicator every 7 to 10 days, and each re-write is a new billed row.

**Measured in our own workspace, 30 days to 2026-12-16:**

| | Our feed |
|---|---|
| `ThreatIntelIndicators` billed size | 851 MB |
| `ThreatIntelObjects` billed size | 56 MB |
| **Total** | **about 0.91 GB per 30 days** |
| **What we use in the tables below** | **1 GB**, rounded up |
| Rows per indicator per month | 6.44 (measured 30 days to 2026-12-06) |

(Our workspace also holds Microsoft's own threat-intelligence connectors, which are not counted above.) Your volume will be close to ours if you import the whole collection; it grows if our feed grows, and it is lower if you drop indicator types with ingestion rules.

### See your own number

Don't take ours. Open **Logs** in your Sentinel workspace, paste this, and run it:

```kusto
union withsource=Table ThreatIntelIndicators, ThreatIntelObjects
| where TimeGenerated > ago(30d)
| where SourceSystem has "DugganUSA"
| summarize Rows = count(), GB = round(sum(_BilledSize) / 1e9, 3) by Table
```

Add the two `GB` figures and multiply by your region's price below. That is what our feed cost you in the last 30 days. If you named the connection something without "DugganUSA", change the name in the third line. To see every feed you pay for, not just ours, replace `by Table` with `by SourceSystem` and delete the third line.

**Price**, Sentinel simplified pricing, pay-as-you-go "Analysis" meter (this one price covers Log Analytics ingestion and Sentinel for workspaces on simplified pricing; workspaces created before July 2023 may be on classic pricing with two meters):

| Region | Price per GB | Our feed, 1 GB a month |
|---|---|---|
| East US | $4.30 | **$4.30** |
| Central US | $5.22 | $5.22 |
| UK South | $5.38 | $5.38 |
| West Europe | $5.59 | $5.59 |
| Australia East | $6.24 | $6.24 |

- **Retention:** the first **90 days are free** on a Sentinel workspace (Analytics tier); longer is charged. [Learn: Sentinel billing, updated 2026-12-05](https://learn.microsoft.com/en-us/azure/sentinel/billing)
- **Free trial:** the first 10 GB a day is free for 31 days when you turn Sentinel on (20 workspaces per tenant). Same page.
- **Commitment tiers** (100 GB a day and up) lower the per-GB price; at that size our feed is a rounding error.
- **The Microsoft 365 E5 and E7 data grant does not cover our feed.** The grant (up to 5 MB per user per day, under EA, EAS or CSP) lists Entra sign-in and audit logs, Defender for Cloud Apps shadow-IT data, Information Protection logs and the Defender advanced hunting tables; `ThreatIntelIndicators` is not on the list ([Azure offer page](https://azure.microsoft.com/en-us/pricing/offers/sentinel-microsoft-365-offer), read 2026-12-06). It can cover the sign-in logs our sign-in rules need. Whether the Defender for Servers allowance covers threat-intelligence tables: **UNKNOWN**, check your bill.
- **ISOC.** Microsoft's Ignite 2026 Sentinel blog says the Integrated Security Operations Center offers "lower-cost ingestion at $2.4 per GB". We found no such meter in the Retail Prices API (East US pay-as-you-go is still $4.30 on 2026-12-06) and have not run our feed in an ISOC tenant, so the tables below do not use it. If it applied, our feed would be about $2.40 a month.

### 2. Logic Apps runs (the playbooks)

The playbooks run on **Logic Apps Consumption**: billed per operation executed, whether the run succeeds or not. Each action inside a loop counts once per item. [Learn: Logic Apps pricing, updated 2026-11-23](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-pricing)

| Operation type | East US price | Examples in our playbooks |
|---|---|---|
| Built-in action (HTTP, conditions, loops, data operations) | $0.000025 each, after an initial free allowance (4,000 in the price list; Microsoft says "per Azure subscription" and does not state the period on that page, so the period is **UNKNOWN**) | the calls to DugganUSA, Key Vault, Log Analytics and Azure OpenAI |
| Standard connector action | $0.000125 each | the Microsoft Sentinel connector: add comment, update tags or severity, the incident trigger |
| Run history storage | $0.12 per GB-month | small |

**Measured:** our own `DUSA-Enrich-Incident` (the 1.7 version, before related cases and the AI summary) averaged **31 billable executions per incident** (248 executions over 8 runs on 2026-12-06; 204 over 6 runs on 2026-12-03), from the Logic App's `TotalBillableExecutions` metric.

**Estimate for 1.8.0 and 1.9.0** with related cases on: **about 45 to 60 executions per incident**. Not measured yet. The AI Pack's playbooks are separate Logic Apps with their own runs, not counted here.

So one incident costs between **$0.0008** (31 executions, all at the built-in price) and **$0.0075** (60 executions, all at the connector price). The true figure sits in between, because most of the actions are built-in.

| Playbook | Runs | Cost per run (East US) |
|---|---|---|
| DUSA-Enrich-Incident | once per new incident | $0.0008 to $0.0075 |
| DUSA-First-Look | once, ever | a few cents at most (handful of actions; the query is free on Analytics tables) |
| DUSA-Report-Feed-Hit (optional) | per incident you attach it to | about 10 executions, so up to about $0.0013 (estimate, not measured) |

### 3. Queries

- **Related cases** (one query per new incident over `SecurityIncident` and `SecurityAlert`), **First Look** (one run) and the **repeating case pattern** rule (once a day) all query **Analytics-tier** tables. Microsoft does not charge interactive queries on Analytics tables by data scanned. [Learn: Azure Monitor Logs cost, updated 2026-09-21](https://learn.microsoft.com/en-us/azure/azure-monitor/logs/cost-logs). `SecurityIncident` and `SecurityAlert` are also free to ingest.
- **Exception:** Basic and Auxiliary tables are billed per GB scanned. First Look has a `SkipTables` parameter: list any table on those plans there.

### 4. Key Vault

Each playbook run reads one secret: **$0.03 per 10,000 operations** (Standard vault, East US). 1,500 runs a month is under half a cent.

### 5. Azure OpenAI, only with the DUSA AI Pack (Pro and Enterprise)

The AI Pack's comments are written by **your own** Azure OpenAI deployment. We measured with **gpt-5.4-mini** on a **Global Standard** deployment.

| gpt-5.4-mini, Global, East US list price (read 2026-12-06) | per 1 million tokens |
|---|---|
| Input | $0.75 |
| Cached input | $0.075 |
| Output | $4.50 |

**DUSA-AI-Summary** sends one compact JSON object (structured fields only) and caps the answer at **800 output tokens** (`max_completion_tokens`, which also covers the model's hidden reasoning tokens; the visible summary is 3 to 4 sentences). Per case, assuming the cap is fully used:

| Input tokens | Input cost | Output cost (800 tokens) | **Per case** |
|---|---|---|---|
| 3,000 | 3,000 × $0.75 / 1,000,000 = $0.00225 | 800 × $4.50 / 1,000,000 = $0.0036 | **$0.0059** |
| 5,000 | 5,000 × $0.75 / 1,000,000 = $0.00375 | $0.0036 | **$0.0074** |

Well under a cent per case. Data-zone deployments cost about 10% more; other models and regions differ. The input size per case is our estimate from the shape of the prompt, not a measured average: **check the token counts in your own Azure OpenAI metrics**.

**DUSA-AI-Analyst** uses more, because the model also reads our tool list and the tool results. One measured run (3 indicators, 3 lookups) used **5,220 tokens**; expect about 4,000 to 5,000 per run. If 800 of them were output, that is about **$0.007 per run** at the prices above (our estimate). Give its deployment 30 or more capacity, or run it on demand: at capacity 10 we hit HTTP 429 above about two runs a minute. Its lookups also count against your DugganUSA key's MCP tool calls (Pro 10,000 a day), not against your Microsoft bill.

### 6. Defender for Endpoint custom indicators and the Exchange block list

**No extra Microsoft charge.** Custom indicators are part of Defender for Endpoint P1/P2 and Defender for Business; the Tenant Allow/Block List is part of Exchange Online. You need the licence (see [Requirements](/defender-sentinel/requirements/)). The scripts run wherever you schedule them; that host's cost is yours and **not measured** by us.

## Worked examples

All East US list prices, 30-day month. "Low" uses the measured 31 executions per incident at the built-in price; "high" uses 60 executions at the connector price. The "AI summary" lines assume the AI Pack's `DUSA-AI-Summary` on every case, which needs Pro or Enterprise.

### A. Small IT team, Microsoft 365 Business Premium, no Sentinel

Defender for Business custom indicators + Exchange block list, both by script.

| Item | Per month |
|---|---|
| Microsoft | **$0** extra (included in the licence) |
| Host for the scripts | yours, not measured |
| DugganUSA | Free |

### B. SOC on Sentinel, 50 incidents a day

1,500 incidents a month, enrich playbook with related cases on every incident.

| Item | Low | High |
|---|---|---|
| Feed ingestion (1 GB) | $4.30 | $4.30 |
| Enrich playbook runs (1,500) | 1,500 × 31 × $0.000025 = $1.16 | 1,500 × 60 × $0.000125 = $11.25 |
| Related-case queries, repeating-pattern rule | $0 | $0 |
| Key Vault reads | under $0.01 | under $0.01 |
| **Total without the AI summary** | **about $5.50** | **about $15.60** |
| AI summary (1,500 cases) | 1,500 × $0.0059 = $8.78 | 1,500 × $0.0074 = $11.03 |
| **Total with the AI summary** | **about $14.20** | **about $26.60** |

DugganUSA plan: **Pro** (up to 500 lookups a day against Pro's 2,000).

In West Europe the feed line becomes $5.59 instead of $4.30; Logic Apps and Azure OpenAI regional prices were not checked.

### C. Small SOC on Sentinel, 5 incidents a day

150 incidents a month.

| Item | Low | High |
|---|---|---|
| Feed ingestion | $4.30 | $4.30 |
| Enrich playbook runs | $0.12 | $1.13 |
| AI summary (optional; needs Pro) | $0.88 | $1.10 |
| **Total** | **about $4.40** (no AI) | **about $6.55** (with AI) |

DugganUSA plan: **Free** covers 25 lookups a day, which is 5 incidents only if you set `MaxIndicators` to 5 or fewer; at the default of 10, use Pro.

### D. MSSP, per client workspace, 20 incidents a day

600 incidents a month in each client's workspace. Each client's Microsoft costs land on that client's subscription.

| Item, per client | Low | High |
|---|---|---|
| Feed ingestion | $4.30 | $4.30 |
| Enrich playbook runs | $0.47 | $4.50 |
| AI summary (optional) | $3.51 | $4.41 |
| **Total per client** | **about $4.75** (no AI) | **about $13.20** (with AI) |

DugganUSA plan: **Enterprise** (one subscription covers every client you manage). 20 clients × 20 incidents × 10 lookups is 4,000 lookups a day, from the 50,000-a-day query allowance.

## What we did not price

- **Your other Sentinel data** (sign-in logs, firewall logs): our sign-in rules need Entra sign-in logs in the workspace. If you do not already send them, that ingestion is a new cost and usually much larger than our feed. **UNKNOWN** for you; check **Usage and estimated costs** in the workspace.
- **Microsoft Sentinel data lake** charges, if you move tables there.
- **Security Copilot**: our prompts are not a plugin and are untested. Microsoft 365 E5 and E7 include 400 Security Compute Units a month per 1,000 licences (up to 10,000); without E5 or E7, the list price is $4 an hour for each provisioned unit and $6 for each pay-as-you-go unit (Azure Retail Prices API, read 2026-12-15). How it sits beside our AI Pack: [Prices by country, and a calculator](/defender-sentinel/prices/#if-you-use-security-copilot).
- **Your Microsoft 365 licence.** Always the bigger bill. Side by side with our costs at 25, 300 and 2,500 seats: [By Microsoft licence](/defender-sentinel/by-licence/).

Sources (all read 2026-12-06): [Azure Retail Prices API](https://prices.azure.com/api/retail/prices) (meters: Sentinel "Pay-as-you-go Analysis"; Logic Apps "Consumption Built-in Actions", "Consumption Standard Connector Actions", "Consumption Data Retention"; Key Vault "Operations"; Foundry Models "5.4 mini Inp Gl", "5.4 mini cd Inp Gl", "5.4 mini Opt Gl"), [Microsoft Sentinel pricing](https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/), [Logic Apps pricing](https://azure.microsoft.com/en-us/pricing/details/logic-apps/), [Azure OpenAI pricing](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/), and the Learn pages linked above.
