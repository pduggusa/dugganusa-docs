---
title: Questions buyers, Azure admins and security reviewers ask
description: Do I need Sentinel (no), what it costs, Macs, does anything we deploy have a public endpoint, what leaves your tenant, running without AI, what happens if DugganUSA disappears, removal, admin rights, Business Premium, Microsoft's own intelligence, feed freshness, false positives, corrections and support.
sidebar:
  order: 8
  label: FAQ
---

Answers come from the templates and scripts themselves: release **1.8.0** of [dugganusa-sentinel](https://github.com/pduggusa/dugganusa-sentinel), the 1.8.1 changes waiting to be released, and the separate AI Pack. Where we have not tested something, we say so.

## For the small IT team (most readers)

### Do I need Microsoft Sentinel?

**No.** On Microsoft 365 Business Premium or E3 you can start with three pieces that need no Sentinel and no Azure resources:

- the Defender indicator sync (LIVE);
- the Exchange block-list sync (BUILT);
- the "Am I affected?" homepage check (LIVE).

Sentinel, the enrich playbook and related cases are worth it only when someone's job is to work the incidents they produce. Without that person, you get well-annotated cases that nobody opens. Start without it. [Persona 1](/defender-sentinel/personas/#1-the-small-it-team-microsoft-365-already-paid-for-windows-and-mac-a-website-or-online-shop) has the details.

### What does it cost?

**Nothing, on our Free plan.**

- **Microsoft:** no extra charge for Defender custom indicators or Exchange block-list entries, and no Azure resources are involved.
- **DugganUSA:** both syncs fit Free's 24 feed pulls a day per file, so Free is enough.
- **Where the scripts run:** a machine you already own, or a scheduled job (the Defender sync needs Node 18; the Exchange sync needs PowerShell 7).
- **When to pay:** Pro, $99 a month, when 10 search queries a day is not enough or you want the full answer on each address.

### Does it work with Business Premium (Defender for Business)?

**Yes, for the front-door pieces.**

- **Defender for Business** takes our indicators as custom indicators.
- **The Exchange block list** works on any Exchange Online plan. Business Premium includes Defender for Office 365 Plan 1, so the list holds up to 1,000 web-address blocks.
- **Not included:** device hunting needs Defender for Endpoint Plan 2.
- **Needs Sentinel:** the playbooks.
- **Not built:** a Defender-only version of the playbooks through Microsoft Graph is a design.

Licence by licence: [By Microsoft licence](/defender-sentinel/by-licence/).

### Does it protect our Macs?

**If they are onboarded to Defender, yes.** Defender for Business covers Windows, Mac, Android and iOS. The indicators live in Defender, so your Mac management tool is not involved.

- **Tested:** we have seen our indicator raise an alert on a Mac running Defender.
- **Not tested:** blocking on a Mac.
- **Before you block:** turn network protection to block mode on every machine.

### Will it block our own sites or Microsoft?

**It is built not to.**

- **Built-in safety list:** both syncs skip Microsoft, Google, Apple, Amazon, GitHub, Cloudflare, mail link rewriters and the big hosting platforms.
- **Your own domains:** add them to the protected list (`DUGGANUSA_PROTECTED_DOMAINS`, or `-ProtectedDomains` for Exchange), including your shop domains. The Defender sync refuses to block until you have set it.
- **Alert first:** the default is alert, not block.
- **Your entries stay yours:** the Exchange sync never overrides a value you have allowed, and neither sync touches entries it did not create.

### Can "Am I affected?" check our online shop?

**It checks the homepage.**

- **How it works:** it loads your homepage once, reads the HTML without running it, and emails you whether anything it loads is on our list.
- **What it catches:** a bad address written into your page, such as a skimmer added to a theme.
- **What it misses:** checkout, login and other pages, and code hidden inside a vendor's own script file.
- **Reading the result:** clean means "nothing on our list", not "safe". No key needed.

### Do you integrate with our helpdesk, password manager or Mac management tool?

**No.** We have no helpdesk, password-manager, Mac-management or shop-platform integration. Alerts appear in Defender. If your helpdesk turns email into tickets, you can point Defender's alert emails at it. That is a Defender setting, not something we ship.

## For the Azure admin

### Does anything we deploy expose a public endpoint?

**No template creates a web endpoint that someone on the internet can call to start our playbooks.** Resource by resource:

| Resource | What starts it, or what can reach it | Exposed? |
|---|---|---|
| **TAXII data connector** | Microsoft Sentinel polls our server once a day (default) or once an hour. The call goes out from Microsoft, so nothing comes in to you. | Nothing listening in your tenant |
| **Analytic rules, saved searches, hunting queries** | Run inside your workspace | No |
| **DUSA-Enrich-Incident, DUSA-Report-Feed-Hit**, and the AI Pack's **DUSA-AI-Summary** and **DUSA-AI-Analyst** (AI Pack: BUILT, not yet released) (Logic Apps, Consumption) | The **Microsoft Sentinel incident trigger**, started by a Sentinel automation rule. None of our templates uses the HTTP **Request** trigger, which is the trigger that gives you a URL anyone holding it can call. | No callable URL that we create. See the note below |
| **DUSA-First-Look** (Logic App) | A **one-time schedule** right after deployment | No inbound trigger at all |
| **API connection** (`azuresentinel-…`) | An Azure resource that lets the playbook talk to Sentinel. It signs in with the playbook's **managed identity**, with no password or key stored in it. | Not an endpoint |
| **Key Vault** | **We do not create the vault.** You bring it, and its network settings are yours. The templates add or read one secret. | Whatever your vault already allows |
| **Azure OpenAI** (AI Pack, only with `CreateAzureOpenAI=true`; the default is `false`) | Created with **`publicNetworkAccess: Enabled`** and **`disableLocalAuth: true`**. Its address is reachable from the internet, but API keys are switched off, so only Microsoft Entra sign-ins with a role on the resource work. The playbook gets **Cognitive Services OpenAI User**. | The endpoint is public, but it only accepts Entra sign-ins |
| **Role assignments, automation rules, `pid-` deployments** | Azure control-plane records | No |

**A note on the Sentinel trigger.** Sentinel starts these playbooks through Microsoft's own connector. Microsoft's Logic Apps security page explains signed callback URLs for **request-based** triggers (Request, HTTP Webhook). It says nothing either way about the Sentinel connector's trigger, and we have not tested whether one can be called from outside. We do not claim more than that. ([Learn: Secure access and data in Azure Logic Apps](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-securing-a-logic-app), updated 2026-12-02)

**What can see what is inside a playbook run:** anyone with read rights on the Logic App can open its run history. The Key Vault read and the DugganUSA lookup are marked **secure inputs/outputs** in the enrich playbook, so the key and the looked-up values do not show there. The incident data the playbook reads (entities, related cases) does show.

### How do I harden it further, and what does each option cost?

| Option | How | What it costs or breaks |
|---|---|---|
| **Hide run history** | Logic App > Workflow settings > Access control configuration: limit run-history access to your admin IP ranges, or to `0.0.0.0-0.0.0.0` to block everyone | Free. You lose the run-by-run view when troubleshooting until you widen it again |
| **Firewall on your Key Vault** | Key Vault > Networking: allow selected networks only, then **add the Logic Apps outbound IP addresses for your region** | Free. **Azure Logic Apps is not on Key Vault's list of trusted services**, so "allow trusted Microsoft services" alone **breaks** the playbooks: the key read fails, every lookup returns `unknown`, and the incident says so. Microsoft publishes the outbound addresses per region; they are shared with other Logic Apps customers in that region. ([Learn: Key Vault trusted services](https://learn.microsoft.com/en-us/azure/key-vault/general/overview-vnet-service-endpoints), updated 2026-12-05) |
| **Key Vault reachable only through a private endpoint** | Public access off | **Breaks our playbooks as shipped.** They are Consumption Logic Apps, which call the vault's public address. Running them inside your network would mean moving them to Logic Apps Standard with network integration. That costs more and is not something we ship or have tested. |
| **Firewall on the Azure OpenAI resource** | Networking: selected networks plus the Logic Apps outbound addresses | Same pattern as Key Vault. Not tested by us |
| **No Azure OpenAI at all** | Leave the AI summary off (the default) | Nothing breaks. See below |

### Does it need Global Administrator?

**Not for the Sentinel pieces.** These need Microsoft Sentinel Contributor and Logic App Contributor. For the playbooks you also need the right to create role assignments: Owner, User Access Administrator or Role Based Access Control Administrator on the resource group. Details: [Requirements](/defender-sentinel/requirements/).

**For the Defender for Endpoint sync, one step needs a senior admin.** A Global Administrator or Privileged Role Administrator grants its app the `Ti.ReadWrite.All` permission, once. The Exchange block-list sync needs an Exchange administrator once, to create its role group. After that, both run under their own app identity with nothing more.

### How do I remove it?

Everything we create carries a recognisable name: Logic Apps `DUSA-…`, rules and queries starting `DugganUSA`, Defender indicators titled `DugganUSA: …`, and Exchange block entries noted `DugganUSA: feed-sync`. The step-by-step list, including the role assignments and the read-only Azure CLI commands to find them, is on [Architecture: remove everything](/defender-sentinel/architecture/). Defender indicators and Exchange entries also **expire on their own** if you simply stop the scripts (next answer).

## For the buyer

### What leaves my tenant?

Indicator values that the playbooks look up, your key, and the usual connection details. Only if you deploy the optional report-hit playbook: the IP and URL entities of the incidents it runs on. In 1.8.0 it sends every IP and URL entity on those incidents. The 1.8.1 change, not yet released, limits it to DugganUSA indicators. Titles, comments, closing notes, user, device and mailbox names, and your logs do not leave. Line by line: [What we give, what we take](/defender-sentinel/data-sovereignty/).

### Can I run it without AI?

**Yes, and that is the default.** The feed, rules, hunting queries, the enrich playbook and related cases involve no AI. The AI summary is optional, runs on **your own** Azure OpenAI resource, and never sends anything to DugganUSA.

### What if DugganUSA disappears tomorrow?

| Piece | What happens |
|---|---|
| TAXII feed | Polls start failing. Indicators already in your workspace **expire on their own**: IPs and URLs within 30 days, domains 60, file hashes 120. Exception: our curated campaign research, which carries no expiry. Older rows imported before 2026-11-02 may carry no expiry either. |
| Analytic rules, hunting queries, workbook, repeating-pattern rule | Keep running. They are your copies, under the MIT licence. They match against whatever indicators are still active. |
| Enrich playbook | Lookups fail and every verdict reads **`unknown`**, tagged `DUSA:unknown`. It never closes a case or lowers a severity. The related-cases comment keeps working, because it reads only your own workspace. |
| Defender for Endpoint indicators | Our sync sets an expiry on everything it creates: IPs and URLs 30 days, domains 60, hashes 120, curated research 90. With no further runs, they lapse. |
| Exchange block entries | Expire after 30 days by default (you can set 1 to 90). |

Nothing we install needs us in order to keep your tenant working. You lose new intelligence and enrichment answers, and nothing else.

### Why not just use Microsoft's own threat intelligence?

Use it. It is already in your Defender portal, and since August 1, 2026 Microsoft's former Defender Threat Intelligence product is part of Defender XDR and Sentinel at no extra cost. We add things it does not give you:

- what an address did at **our** edge;
- a confidence score and a named source on every indicator;
- a playbook that writes the answer, and what your team decided last time, into each incident.

We have not published a measured overlap between the two, so we make no claim about what Microsoft does or does not hold. Comparison: [Choosing a threat intel feed for Microsoft Defender](/siem/best-threat-intel-feed-for-microsoft-defender/).

### How fresh is the feed?

Your workspace sees new indicators at its next poll: **once a day by default, once an hour if you choose**. Both fit any key, Free included. Indicators we still list are re-sent before they expire, and ones we drop age out within their lifetime (30, 60 or 120 days by type). The scripts read the last 7 days of the feed by default, plus our curated research. How quickly a new indicator reaches the collection after we first see it varies, and we do not publish a figure.

### False positives: what do I do?

1. **Stop it locally first.** Close the incident as benign, and the enrich playbook will show that decision on related cases next time. Defender and Exchange: add the domain to the sync's protected list (`DUGGANUSA_PROTECTED_DOMAINS` / `-ProtectedDomains`). The Exchange sync also never overrides a value you have **allowed**.
2. **Tell us**: email butterbot@dugganusa.com with the indicator and why you think it is wrong. Never include your key.
3. **Built-in guards**: confidence is capped at 95; big platforms and mail link rewriters (Microsoft, Google, Apple, Amazon, GitHub, Cloudflare and others) are never pushed to Defender or Exchange; the scripts alert rather than block until you choose block.

### Where are corrections published?

[analytics.dugganusa.com/updates](https://analytics.dugganusa.com/updates) for the feed and service, and the [docs changelog](/changelog/) for these pages. Corrections of our own mistakes go there too, for example the 2026-12-06 correction about what the report-hit playbook sends.

### What support do I get?

- **Pro and Enterprise:** best-effort email support at **butterbot@dugganusa.com** (support@dugganusa.com reaches the same inbox). That is what our live pricing says. There is no phone line and no guaranteed response time.
- **Free:** the same address, but no commitment.
- **Content hub:** the solution we submitted to Microsoft is listed as **community-supported**.

We are a small company, and we would rather say so than promise round-the-clock cover we do not have.

### Is it available in Azure Marketplace?

**Not live yet.** Until it is, install from our [public repository](https://github.com/pduggusa/dugganusa-sentinel) and buy plans at [analytics.dugganusa.com/pricing](https://analytics.dugganusa.com/pricing).

### Microsoft MVPs

Microsoft MVPs: email butterbot@dugganusa.com from your MVP profile address (or include your MVP profile link) for a free Pro key. Private offers through Azure Marketplace will be available once our listing is live.

## For the security reviewer

- **Attestation:** [CSA STAR Level 1](https://cloudsecurityalliance.org/star/registry/dugganusa-llc), a self-assessment, not an audit. **No SOC 2 report exists.**
- **Keys:** in your Key Vault, read with the playbook's managed identity, sent in the `Authorization` header, never in a URL.
- **Least privilege:** each role grant and its scope is listed on [Architecture](/defender-sentinel/architecture/). Report-hit gets no Sentinel role.
- **Never automatic:** the playbooks never close a case or lower a severity. The scripts never block by default and never touch entries they did not create.
- **Nothing is certain:** our confidence tops out at 95.
