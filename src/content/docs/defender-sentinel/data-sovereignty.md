---
title: What we give, what we take
description: Data sovereignty for DUSA for Microsoft Defender. What we give runs inside your tenant; this page lists every byte that reaches DugganUSA, per component, what our side records and for how long, and what you control. Read from the release 1.9.0 templates, the DUSA AI Pack and our server code on 2026-12-06.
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

All of it runs **in your tenant, under your control**. What comes back to us is small, mostly optional, and listed below line by line. This page was checked against the templates in release 1.9.0 (current release 1.16.2; [changes since](https://github.com/pduggusa/dugganusa-sentinel/blob/main/CHANGELOG.md)), the DUSA AI Pack, and the code running on our servers on 2026-12-06. If anything here turns out wrong, we will correct the page and say so.

## The two columns

| We give (runs in your tenant) | We take (reaches DugganUSA) |
|---|---|
| Indicators over TAXII into your `ThreatIntelIndicators`, with confidence, source and dates | On every call: your API key, the time, the address the call came from and its user agent (our playbooks name themselves and their version, for example `DUSA-Enrich-Incident/1.10.0`) |
| One enrichment answer per indicator the playbook looks up | The indicator values the enrich playbook looks up: an IP, a domain, the host part of a URL, a file hash |
| Related-case logic over your own cases | nothing (it never calls us) |
| Analytic rules, hunting queries, the repeating-pattern rule, First Look | nothing (they never call us) |
| AI Pack: `DUSA-AI-Summary` (on **your** Azure OpenAI; Pro and Enterprise) | your key, the playbook's name and its version, once per case, to fetch the instructions for your model (from AI Pack 0.3.0). No case details. Nothing at all if you use your own instructions |
| AI Pack: `DUSA-AI-Analyst` (on **your** Azure OpenAI; Pro and Enterprise) | the same request for instructions; then up to 10 public indicator values the playbook looks up, and up to 5 tool calls per case from Microsoft's Azure OpenAI service |
| Device and mail block-list syncs | the CSV download requests |
| | **Only if you deploy and attach the optional report-hit playbook:** values on your incidents that exactly match a DugganUSA indicator (release 1.9.0; earlier releases sent more, see below) |

## Never sent to us by our templates

We read every HTTP action in the six public templates and the two AI Pack playbooks. Only five kinds of call go to a DugganUSA host (`analytics.dugganusa.com`): the TAXII poll, the enrich playbook's lookup, the report-hit post, the AI analyst's lookups, and the AI Pack's request for instructions. Nothing in any of them sends us:

- incident or alert titles, descriptions, comments or closing notes;
- user names, device names, mailbox names or email addresses;
- your logs, tables or query results;
- the related-case results (they are computed and written inside your workspace);
- the AI Pack's summaries, or the case data sent to your Azure OpenAI;
- entities other than the indicators looked up (enrich, AI analyst) or exact DugganUSA matches (report-hit);
- private, loopback, link-local or reserved addresses, internal names, or domains you list in `SkipDomains` (enrich playbook, AI analyst); private, reserved and public-resolver addresses (report-hit);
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
| **Sent** | One `GET /api/v1/search/correlate?q=<indicator>&behavior=1` per indicator (at most `MaxIndicators`, default 10, per incident), key in `Authorization: Bearer`, header `User-Agent: DUSA-Enrich-Incident/1.10.0`. The address we see is a Microsoft Logic Apps address for your region. |
| **We record** | The `enrich` counter per key hash per day (counts only), and the page-view row above, whose path is `/api/v1/search/correlate` **without** the `?q=` part, and whose user agent is `DUSA-Enrich-Incident/1.10.0`. **Our application does not store the looked-up indicator value against your key**: lookups through this route are not written to our search-query log (that log covers the search and natural-language search routes, not this one). |
| **Honest caveat** | The indicator value is in the URL, and every request to `analytics.dugganusa.com` passes through **Cloudflare**, which processes the full URL under its own terms. We do not export Cloudflare's request logs (no Logpush). We have not audited Cloudflare's own retention. |

### Report-hit playbook (optional)

| | |
|---|---|
| **Checked first, in your tenant** | From release 1.9.0 the playbook runs one query in **your** workspace against `ThreatIntelIndicators`, limited to DugganUSA indicators (Source containing `FeedSourceName`, default `DugganUSA`, or our STIX identity; last `IndicatorLookbackDays`, default 30). It keeps only exact matches: an IP equal to one of our IP indicators, a URL equal to one of our URL indicators character for character. Private, loopback, link-local, CGNAT, documentation, multicast and reserved addresses, IPv6 ULA and link-local, and public DNS resolvers are dropped unconditionally, also when they are the host of a URL. No match, or a failed query: **nothing is sent**. |
| **Sent** | `POST /api/v1/feed/hit`, key in `Authorization: Bearer`, header `User-Agent: DUSA-Report-Hit/1.9.1`, body `{"consumer_kind":"sentinel","hits":[{"indicator", "action":"alerted", "direction":"inbound", "count":1}]}`, one hit per matched indicator, spelled as our feed spells it. |
| **We record** | In our `feed_hits` index: the indicator value as sent, a hash of it, whether it matches something we publish, the hash-based id of your key, `sentinel`, action, direction, count and time. Fields that would describe a victim (source IP, user, host, email and similar) are dropped by the server if present. The page-view row records the `DUSA-Report-Hit/1.9.1` user agent. |
| **How long** | No automatic deletion found: kept until you ask us to delete. |

**If you deployed report-hit at 1.8.0 or earlier: redeploy it at 1.9.0, or disable it.** Those versions did **not** filter to our indicators. They sent every IP and URL entity on the incident, and a full URL can include a path or query string, so they could send your own addresses or a victim's, and our server stored values that did not match our feed as "unrecognized". Our README said "the matched indicator value only"; that was wrong, and we corrected it on 2026-12-06. Redeploying needs the new `WorkspaceName` parameter (pass `PlaybookName=DugganUSA-Report-Feed-Hit` if that is your playbook's name). If a URL it sent could have carried a token, rotate the token, and ask us to delete what we hold for your key (address below). The Defender `hit-reporter` script always sent only indicators its own sync created.

### Defender for Endpoint sync and Exchange block-list sync (scripts)

| | |
|---|---|
| **Sent** | `GET /api/v1/stix-feed/<file>.csv`, key in `Authorization: Bearer`, user agent naming the script (for example `dugganusa-mde-indicator-sync/1.0`). The address we see is **wherever you run the script**: for a script on an office machine, that is your office's public address. |
| **We record** | The `feed` counter per key hash per file, and the page-view row. |
| **Never sent** | Your Microsoft credentials and tokens. The scripts talk to Microsoft with your app registration and to us with your key; neither crosses to the other. |
| **Optional hit report** | `hit-reporter` (and the Exchange sync's hit option) send value, action, direction, count, time and a one-way event id, only for indicators that sync created. |

### First Look, analytic rules, hunting queries, Defender custom detections, repeating-pattern rule, related cases

These make **no** call to DugganUSA. Related cases and First Look query your workspace through Microsoft's Log Analytics API with the playbook's own identity. The Defender custom detections run inside Defender over indicators you already imported.

### DUSA AI Pack (Pro and Enterprise)

A separate pack, delivered privately to Pro and Enterprise customers, built and running in our own workspace since 2026-12-06. Both playbooks call **your own** Azure OpenAI deployment, at temperature 0, and treat everything from the case and from our results as data, never as instructions. Both are advisory only: one comment per case, never a close, severity change, tag or response action.

**Both playbooks fetch their instructions from us (AI Pack 0.3.0 and later).** On each run the playbook asks `https://analytics.dugganusa.com/api/v1/ai-pack/recipe/v1/...` for the instructions your model should follow. It sends your key (in a header), its own name and its version. It sends nothing about the case. We record the time, a one-way hash of your key (first 16 characters), your plan, the playbook's name and version, and a keyed hash of the calling address. The instructions are hidden from the playbook's run history. Everything else in the playbook is yours to read: what it collects, what it withholds, the search it runs, the safety rules and the checks on what the model writes. Our server cannot change those. It can influence the wording and which of the allowed next steps is suggested, so treat the result as advice.

**`DUSA-AI-Summary` sends us no case details.** Set `OwnInstructions` to use your own instructions, and it never contacts us. Versions before 0.3.0 never contacted us either.

| | |
|---|---|
| **Sent to your Azure OpenAI** | One object of structured fields: the case's severity and MITRE tactics and techniques; per indicator the value, verdict, confidence, family and actor, source lanes, neighbour count, edge request and trap counts, first and last seen dates and tooling strength (read back from the DUSA enrichment comment); and related cases as numbers, statuses, classifications, reasons, dates and link kinds. |
| **Never sent anywhere** | Case titles, descriptions, closing notes, comments, tasks, accounts, hosts and mailboxes, and the free-text "What it did" and "Tooling" cells. |
| **We record** | Only the request for instructions, described above. With your own instructions: nothing, and we cannot see that you run it. |

**`DUSA-AI-Analyst` looks indicators up in our read-only Jeevesus service.**

| | |
|---|---|
| **Sent to your Azure OpenAI** | The case's severity, MITRE tactics and techniques, alert product names and analytic rule IDs (resource names, never titles), and up to 10 public indicator values (IP addresses, domain names, file hashes) with the edge trap and block counts from the enrichment comment and our lookup result for each. |
| **Withheld before the model sees anything** | Public DNS resolvers; private, loopback, link-local, CGNAT, documentation, multicast and reserved addresses; reserved and internal names; your `SkipDomains` (each entry also covers its subdomains from AI Pack 0.1.2, the first version we deliver; the earlier 0.1.0 matched only an entry's last two labels, so subdomains of `internal.contoso.com` or `example.co.uk` entries were not withheld); and any value that is not a plain, canonical address, domain or hash. The comment says how many values were withheld and why, without repeating them. |
| **Sent to DugganUSA** | First the playbook itself looks up each of those values, one lookup each. Then your Azure OpenAI's MCP client calls `https://analytics.dugganusa.com/api/v1/mcp`, at most 5 times per case, with your key (read from **your** Key Vault by the playbook, sent only in a request header) and `User-Agent: DUSA-AI-Analyst/0.3.0`. The arguments are indicator values, or a family, actor or vendor name one of our own results returned. Every call is listed in the case comment. The calls come from Microsoft's Azure OpenAI service, not from your network. |
| **We record** | One row per call in our MCP call log (`mcp_calls`): time, method, tool name, status, time taken and result count; a one-way hash of your key (first 16 characters); a keyed hash of the calling address (Microsoft's) and the country Cloudflare reports for it; the user agent (first 200 characters); your plan tier; and the client name if the caller sends one. **Not** the tool arguments, with one exception: when the model uses the `search` tool, its query text goes into our search-query log, with no key, address or user agent attached. |
| **How long** | We found no automatic deletion: kept until you ask us to delete. |
| **Counts against** | Your key's MCP tool calls (Pro 10,000 a day, Enterprise 100,000). |

### Things outside the request path

- **Your account.** When you register, we keep the email, name and stated use you gave us, plus signals we use to refuse abusive registrations. That is account data, not usage data.
- **Server logs.** Our container logs go to a Log Analytics workspace kept for **90 days**. Ordinary requests are not logged line by line; blocked or anomalous requests are (address, path without query string, user agent).
- **If our edge blocks a request**, the block is recorded with the address, path and user agent. Microsoft's Logic Apps and Sentinel addresses are not something we block on purpose.

## Microsoft partner usage attribution

Each template contains one empty deployment named `pid-<GUID>`. It creates nothing and costs nothing. It lets **Microsoft** associate the Azure resources deployed with it with DugganUSA as the partner, inside Microsoft's own systems.

- **DugganUSA receives nothing about your tenant from it.** Microsoft states that it does not share the consumption data tracked this way with partners. [Learn: Azure customer usage attribution, updated 2025-09-25](https://learn.microsoft.com/en-us/partner-center/marketplace-offers/azure-partner-customer-usage-attribution)
- We use separate GUIDs per template and per AI Pack feature, so Microsoft can count adoption of each.
- **We cannot see any of it.** Microsoft does not share attribution records or counts with partners. What we know about adoption comes only from our own logs: the user agents below, counted per key.
- **Turn it off** with `EnableUsageAttribution=false` on any template.

| Template | Deployment name |
|---|---|
| TAXII connector | `pid-af386035-690a-49e2-a5d4-82c4527ccd16` |
| Analytic rules | `pid-fe74c0da-cee3-4600-93fe-5a5423e61145` |
| Repeating case pattern | `pid-85e1db46-d8f1-4a44-ac1c-da9a13e4e6dc` |
| Enrich playbook | `pid-d1e6d6eb-ee9a-44ea-89c7-e438b9afb7f7` |
| First Look | `pid-644f456e-c57f-4471-ab1d-d6f590ef813c` |
| Report-hit playbook | `pid-cd5571d9-8c49-4560-9f4c-96f828b13966` |
| AI Pack, every template (extra) | `pid-0d45b959-6949-41c1-a182-ca67b316ce68` |
| AI Pack: `DUSA-AI-Summary` (in 1.8.0 this GUID marked the enrich playbook's built-in AI summary) | `pid-72cff54c-5ad9-497f-bf71-c3edd2235888` |
| AI Pack: `DUSA-AI-Analyst` | `pid-a378442b-f25d-4df2-bfed-4df2277c4e89` |
| AI Pack: `DUSA-AI-Summary` creating an Azure OpenAI account for you (extra) | `pid-3ca7e999-0d9d-4fcf-89bf-690041a283b6` |

Microsoft's own notice: "When you deploy this template, Microsoft can identify the installation of DugganUSA LLC software with the deployed Azure resources. Microsoft can correlate these resources used to support the software. Microsoft collects this information to provide the best experiences with their products and to operate their business. The data is collected and governed by Microsoft's privacy policies, located at https://www.microsoft.com/trustcenter."

## What we count instead: user agents

Because Microsoft shares nothing, each call our code makes to us names itself in its `User-Agent` header, so we can count how many keys use each piece and version. It carries nothing about your tenant.

| Piece | User agent | Where we see it |
|---|---|---|
| Enrich playbook | `DUSA-Enrich-Incident/1.10.0` | the page-view row for each lookup |
| Report-hit playbook | `DUSA-Report-Hit/1.9.1` | the page-view row for each report |
| AI Pack analyst | `DUSA-AI-Analyst/0.3.0` | the MCP call log, and one row per request for instructions |
| AI Pack summary | `DUSA-AI-Summary/0.3.0` | one row per request for instructions |
| Defender for Endpoint sync | names the script and its version, for example `dugganusa-mde-indicator-sync/1.0` | the page-view row for each CSV download |
| TAXII connector | whatever Microsoft Sentinel sends | the page-view row for each poll |

First Look, the rules, the hunting queries, the custom detections, related cases and `DUSA-AI-Summary` with your own instructions make no call to us, so we cannot see that you use them.

## What you control

- **Your data stays in your workspace.** Indicators are copied into your workspace; your incidents and logs never leave it through our templates. **One exception to know about: the AI Pack.** It sends the structured case facts listed above to your own Azure OpenAI. If that model is a *Global* deployment, Microsoft can process them in any Azure region. Choose a Data Zone or regional deployment to keep them closer: [Keeping your data in your country](/defender-sentinel/gdpr-and-sovereignty/#choose-where-your-ai-model-runs).
- **Stop the flow** at any time: delete the TAXII connection, the automation rule or the playbooks. Every resource we create starts with `DUSA` (see [remove everything](/defender-sentinel/architecture/#remove-everything)).
- **Revoke the key** from your DugganUSA dashboard or by email; every call stops at once.
- **Send less**: lower `MaxIndicators`, list your domains in `SkipDomains`, set `RelatedLookbackDays=0`, use `DUSA-AI-Summary` rather than `DUSA-AI-Analyst`, with your own instructions if you want no call to us (or no AI Pack at all), never deploy report-hit.
- **Use separate keys** for the feed and the playbooks if you want to stop one without the other.
- **Ask us to delete** what we hold about your key (counters, page-view rows, feed hits): email patrick@dugganusa.com with the subject "Data Request". Governing documents: our [privacy policy](https://www.dugganusa.com/post/dugganusa-privacy-policy) and [terms](https://analytics.dugganusa.com/terms).

Corrected 2026-12-14: version references updated (current release 1.16.2; user agents as the templates send them today, DUSA-Enrich-Incident/1.10.0 and DUSA-Report-Hit/1.9.1).

Corrected 2026-12-16: this page said your summaries never leave your region. That is not true when your AI model is a Global deployment, because Microsoft can process a prompt in any region. The line above now says so.
