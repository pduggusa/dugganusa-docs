---
title: What we give, what we take
description: Data sovereignty for DUSA for Microsoft Defender. What we give runs inside your tenant; this page lists every byte that reaches DugganUSA, per component, what our side records and for how long, and what you control. Read from the templates and our server code on 2026-12-06.
sidebar:
  order: 7
---

## Shared operational maturity

Modern security is shared experience. Open-source intelligence is other defenders writing down what they saw so the next team does not start from zero. What we give you is that kind of maturity, packaged to run in your tenant:

- **Years of edge observation**: what an address actually did when it reached our sites, which paths it probed, which trap it hit, when.
- **Curated campaign research**, with every indicator named at its source, and our own sightings kept apart from public lists.
- **The correlation habit**: "we've seen this before, this is what we did last time", answered from **your own** closed cases.
- **Level 1 and level 2 automation**: enrichment, tags, related cases, a daily pattern rule. Your analyst does level 3.
- **Our corrections**, published when we are wrong.

All of it runs **in your tenant, under your control**. What comes back to us is small, mostly optional, and listed below line by line. This page was checked against the templates in release 1.8.0 and against the code running on our servers on 2026-12-06. If anything here turns out wrong, we will correct the page and say so.

## The two columns

| We give (runs in your tenant) | We take (reaches DugganUSA) |
|---|---|
| Indicators over TAXII into your `ThreatIntelIndicators`, with confidence, source and dates | On every call: your API key, the time, the address the call came from and its user agent |
| One enrichment answer per indicator the playbook looks up | The indicator values the enrich playbook looks up: an IP, a domain, the host part of a URL, a file hash |
| Related-case logic over your own cases | nothing (it never calls us) |
| Analytic rules, hunting queries, the repeating-pattern rule, First Look | nothing (they never call us) |
| The optional AI summary (on **your** Azure OpenAI) | nothing (it never calls us) |
| Device and mail block-list syncs | the CSV download requests |
| | **Only if you deploy and attach the optional report-hit playbook:** the IP and URL entities of the incidents it runs on (see the warning below) |

## Never sent to us by our templates

We read every HTTP action in the five templates. Only three kinds of call go to a DugganUSA host (`analytics.dugganusa.com`): the TAXII poll, the enrich playbook's lookup, and the report-hit post. Nothing in any template sends us:

- incident or alert titles, descriptions, comments or closing notes;
- user names, device names, mailbox names or email addresses;
- your logs, tables or query results;
- the related-case results (they are computed and written inside your workspace);
- the AI summary or anything sent to your Azure OpenAI;
- entities other than the indicators looked up (enrich) or the IP and URL entities (report-hit);
- private, loopback, link-local or reserved addresses, internal names, or domains you list in `SkipDomains` (enrich playbook);
- the path, query string or fragment of a URL (enrich playbook sends only the host).

## Per component: what is sent, what we record, how long

"Key hash" means a one-way hash of your key, not the key.

### TAXII connector (Sentinel polls us)

| | |
|---|---|
| **Sent** | `GET` to `/api/v1/taxii/...` with your key as an HTTP Basic password, the collection id and an "added after" time. The address we see is Microsoft Sentinel's, not yours. |
| **We record** | (1) A daily counter per key hash, per family (`feed`), per collection, in an Azure Table (`ApiKeyUsage`), written every 5 minutes. (2) A page-view row for the request: path without the query string, method, status, time, user agent (first 300 characters), country, region and city from Cloudflare's headers, network (ASN), and a keyed, daily-rotating fingerprint of the address (not the address itself). (3) "Last used" time and today's count on your key record. |
| **How long** | Counters, page-view rows and the key record: we found **no automatic deletion** for API requests, so treat them as kept until you ask us to delete them. |

### DUSA-Enrich-Incident (the playbook asks us about each indicator)

| | |
|---|---|
| **Sent** | One `GET /api/v1/search/correlate?q=<indicator>&behavior=1` per indicator (at most `MaxIndicators`, default 10, per incident), key in `Authorization: Bearer`. The address we see is a Microsoft Logic Apps address for your region. |
| **We record** | The `enrich` counter per key hash per day (counts only), and the page-view row above, whose path is `/api/v1/search/correlate` **without** the `?q=` part. **Our application does not store the looked-up indicator value against your key**: lookups through this route are not written to our search-query log (that log covers the search and natural-language search routes, not this one). |
| **Honest caveat** | The indicator value is in the URL, and every request to `analytics.dugganusa.com` passes through **Cloudflare**, which processes the full URL under its own terms. We do not export Cloudflare's request logs (no Logpush). We have not audited Cloudflare's own retention. |

### Report-hit playbook (optional)

| | |
|---|---|
| **Sent** | `POST /api/v1/feed/hit`, key in `Authorization: Bearer`, body `{"consumer_kind":"sentinel","hits":[{"indicator", "action":"alerted", "direction":"inbound", "count":1}]}`, one hit for **every IP entity and every URL entity** on the incident. |
| **We record** | In our `feed_hits` index: the indicator value as sent, a hash of it, whether it matches something we publish, the hash-based id of your key, `sentinel`, action, direction, count and time. Fields that would describe a victim (source IP, user, host, email and similar) are dropped by the server if present. |
| **How long** | No automatic deletion found: kept until you ask us to delete. |

**Read this before you turn report-hit on.** In release 1.8.0 the playbook does **not** filter to our indicators. It sends every IP and URL entity on the incident it runs on, and a full URL can include a path or query string. If you attach it to incidents from other rules, it can send us your own addresses or a victim's address, and our server stores values that do not match our feed as "unrecognized". Attach it only to incidents raised by DugganUSA rules, or wait for the filtered version. (The Defender `hit-reporter` script already sends only indicators its own sync created.)

### Defender for Endpoint sync and Exchange block-list sync (scripts)

| | |
|---|---|
| **Sent** | `GET /api/v1/stix-feed/<file>.csv`, key in `Authorization: Bearer`, user agent naming the script (for example `dugganusa-mde-indicator-sync/1.0`). The address we see is **wherever you run the script**: for a script on an office machine, that is your office's public address. |
| **We record** | The `feed` counter per key hash per file, and the page-view row. |
| **Never sent** | Your Microsoft credentials and tokens. The scripts talk to Microsoft with your app registration and to us with your key; neither crosses to the other. |
| **Optional hit report** | `hit-reporter` (and the Exchange sync's hit option) send value, action, direction, count, time and a one-way event id, only for indicators that sync created. |

### First Look, analytic rules, hunting queries, repeating-pattern rule, related cases, AI summary

These make **no** call to DugganUSA. Related cases and First Look query your workspace through Microsoft's Log Analytics API with the playbook's own identity. The AI summary goes to **your** Azure OpenAI endpoint with structured fields only (verdicts, counts, dates, case numbers, statuses, classifications, reasons, link kinds), and its output is written back to your incident.

### Things outside the request path

- **Your account.** When you register, we keep the email, name and stated use you gave us, plus signals we use to refuse abusive registrations. That is account data, not usage data.
- **Server logs.** Our container logs go to a Log Analytics workspace kept for **90 days**. Ordinary requests are not logged line by line; blocked or anomalous requests are (address, path without query string, user agent).
- **If our edge blocks a request**, the block is recorded with the address, path and user agent. Microsoft's Logic Apps and Sentinel addresses are not something we block on purpose.

## Microsoft partner usage attribution

Each template contains one empty deployment named `pid-<GUID>`. It creates nothing and costs nothing. It lets **Microsoft** associate the Azure resources deployed with it with DugganUSA as the partner, inside Microsoft's own systems.

- **DugganUSA receives nothing about your tenant from it.** Microsoft states that it does not share the consumption data tracked this way with partners. [Learn: Azure customer usage attribution, updated 2025-09-25](https://learn.microsoft.com/en-us/partner-center/marketplace-offers/azure-partner-customer-usage-attribution)
- We use separate GUIDs per template, and one more that deploys only when the AI summary is configured, so Microsoft can count adoption of each feature.
- **Turn it off** with `EnableUsageAttribution=false` on any template.

| Template | Deployment name |
|---|---|
| TAXII connector | `pid-af386035-690a-49e2-a5d4-82c4527ccd16` |
| Analytic rules | `pid-fe74c0da-cee3-4600-93fe-5a5423e61145` |
| Repeating case pattern | `pid-85e1db46-d8f1-4a44-ac1c-da9a13e4e6dc` |
| Enrich playbook | `pid-d1e6d6eb-ee9a-44ea-89c7-e438b9afb7f7` |
| Enrich playbook with the AI summary configured (extra) | `pid-72cff54c-5ad9-497f-bf71-c3edd2235888` |
| First Look | `pid-644f456e-c57f-4471-ab1d-d6f590ef813c` |
| Report-hit playbook | `pid-cd5571d9-8c49-4560-9f4c-96f828b13966` |

Microsoft's own notice: "When you deploy this template, Microsoft can identify the installation of DugganUSA LLC software with the deployed Azure resources. Microsoft can correlate these resources used to support the software. Microsoft collects this information to provide the best experiences with their products and to operate their business. The data is collected and governed by Microsoft's privacy policies, located at https://www.microsoft.com/trustcenter."

## What you control

- **Your data stays in your workspace and your region.** Indicators are copied into your workspace; your incidents, logs and summaries never leave it through our templates.
- **Stop the flow** at any time: delete the TAXII connection, the automation rule or the playbooks. Every resource we create starts with `DUSA` (see [remove everything](/defender-sentinel/architecture/#remove-everything)).
- **Revoke the key** from your DugganUSA dashboard or by email; every call stops at once.
- **Send less**: lower `MaxIndicators`, list your domains in `SkipDomains`, set `RelatedLookbackDays=0`, leave the AI parameters empty, never deploy report-hit.
- **Use separate keys** for the feed and the playbooks if you want to stop one without the other.
- **Ask us to delete** what we hold about your key (counters, page-view rows, feed hits): email patrick@dugganusa.com with the subject "Data Request". Governing documents: our [privacy policy](https://www.dugganusa.com/post/dugganusa-privacy-policy) and [terms](https://analytics.dugganusa.com/terms).
