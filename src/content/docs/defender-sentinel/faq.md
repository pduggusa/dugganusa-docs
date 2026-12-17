---
title: Questions buyers, Azure admins and security reviewers ask
description: Do I need Sentinel (no), what it costs, Macs, does anything we deploy have a public endpoint, what leaves your tenant, running without AI, the AI Pack, what happens if DugganUSA disappears, removal, admin rights, Business Premium, Microsoft's own intelligence, feed freshness, false positives, what happens when we get one wrong, corrections and support.
sidebar:
  order: 8
  label: FAQ
---

Answers come from the templates and scripts themselves: release **1.9.1** (current release 1.16.2; [changes since](https://github.com/pduggusa/dugganusa-sentinel/blob/main/CHANGELOG.md)) of [dugganusa-sentinel](https://github.com/pduggusa/dugganusa-sentinel), and the separate DUSA AI Pack (Pro and Enterprise). Where we have not tested something, we say so.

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
| **DUSA-Enrich-Incident, DUSA-Report-Feed-Hit**, and the AI Pack's **DUSA-AI-Summary** and **DUSA-AI-Analyst** (AI Pack: Pro and Enterprise) (Logic Apps, Consumption) | The **Microsoft Sentinel incident trigger**, started by a Sentinel automation rule. None of our templates uses the HTTP **Request** trigger, which is the trigger that gives you a URL anyone holding it can call. | No callable URL that we create. See the note below |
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
| **No Azure OpenAI at all** | Do not deploy the AI Pack (the core pack has no AI) | Nothing breaks. See below |

### Does it need Global Administrator?

**Not for the Sentinel pieces.** These need Microsoft Sentinel Contributor and Logic App Contributor. For the playbooks you also need the right to create role assignments: Owner, User Access Administrator or Role Based Access Control Administrator on the resource group. Details: [Requirements](/defender-sentinel/requirements/).

**For the Defender for Endpoint sync, one step needs a senior admin.** A Global Administrator or Privileged Role Administrator grants its app the `Ti.ReadWrite.All` permission, once. The Exchange block-list sync needs an Exchange administrator once, to create its role group. After that, both run under their own app identity with nothing more.

### How do I remove it?

Everything we create carries a recognisable name: Logic Apps `DUSA-…`, rules and queries starting `DugganUSA`, Defender indicators titled `DugganUSA: …`, and Exchange block entries noted `DugganUSA: feed-sync`. The step-by-step list, including the role assignments and the read-only Azure CLI commands to find them, is on [Architecture: remove everything](/defender-sentinel/architecture/). Defender indicators and Exchange entries also **expire on their own** if you simply stop the scripts (next answer).

## For the buyer

### What leaves my tenant?

Indicator values that the playbooks look up, your key, and the usual connection details, including a user agent that names the playbook and version (`DUSA-Enrich-Incident/1.10.0`). Only if you deploy the optional report-hit playbook: values on your incidents that exactly match a DugganUSA indicator, checked first against your own `ThreatIntelIndicators`, never private, reserved or public-resolver addresses. Only with the AI Pack: a request for its instructions that carries no case details, and with the analyst up to 10 public indicator values per case. Titles, comments, closing notes, user, device and mailbox names, and your logs do not leave.

**Running report-hit from 1.8.0 or earlier?** Those versions sent every IP and URL entity on the incident. Redeploy it at 1.9.0 or disable it, and rotate any token a sent URL could have carried. Details: [report-hit](/defender-sentinel/data-sovereignty/#report-hit-playbook-optional). Line by line: [What we give, what we take](/defender-sentinel/data-sovereignty/).

### Can I run it without AI?

**Yes, and that is the default.** From release 1.9.0 the public core pack contains no AI at all: the feed, rules, hunting queries, custom detections, the enrich playbook and related cases are fixed logic. AI lives only in the separate DUSA AI Pack. (Release 1.8.0 had an optional AI summary inside the enrich playbook; 1.9.0 removed it, along with its `AzureOpenAI*` parameters. If you set them on 1.8.0, the summary stops after you redeploy, and the Cognitive Services OpenAI User role it was granted stays until you remove it.)

### What is the DUSA AI Pack, and can it close my cases?

A separate pack for **Pro and Enterprise** customers, delivered privately (it is not in the public repository and not open source). It is **live** since 2026-12-06: your Pro or Enterprise key downloads it, see [How do I get the AI Pack?](#how-do-i-get-the-ai-pack).

- **DUSA-AI-Summary** writes a short summary of each case from its structured facts. It runs on **your own** Azure OpenAI. It asks us for its instructions with your key, and sends us no case details. Set `OwnInstructions` to use your own, and it never contacts us.
- **DUSA-AI-Analyst** lets your own Azure OpenAI model look the case's public indicators up in our read-only Jeevesus service, at most 5 calls, each one listed in the comment, and read what our edge did with them. Behaviour labels such as `config_probe` are described as labels, not as malware. It ends with one of three fixed next steps.
- **It cannot close or change a case.** It writes one comment. It never closes a case, changes severity, adds tags or runs a response action. Levels 1 and 2 are automation; level 3, the decision, is your person.
- **It never tells you that you're safe.** What an address did at our edge says who it is, not what it did to you. Until December 17, 2026 the pack could suggest *Close as mitigated at the edge*, which was right for us and not for you. [What we changed](/changelog/).
- **Expect one HTTP 403 at first.** Right after deploying, the first case or two may get an honest "not written (HTTP 403)" comment while Azure role assignments apply. That takes minutes.

What each one sends, and what we record: [What we give, what we take](/defender-sentinel/data-sovereignty/#dusa-ai-pack-pro-and-enterprise).

### What happens when my plan ends?

**What you built is yours. What comes from us stops.**

| You keep | Stops with the plan |
|---|---|
| The playbooks, automation and rules in your Azure | The instructions we write for the AI Pack |
| Your cases, notes, history and every summary already written | The full enrichment answer and the analyst's lookups |
| Your own AI model and its settings | The higher daily limits. Your key becomes a Free key |

Nothing is deleted or locked. The AI Pack writes one plain line on a case saying our part did not run, and that this is **not a result**: triage that case as usual. You can put your own instructions in the summary playbook (`OwnInstructions`) and keep using it. You are free to make a better one.

**No sales calls. Challenge our docs and we act on it. Fire us whenever you want.**

### How do I get the AI Pack?

**Live** since 2026-12-06 (current version 0.3.1).

- **Your key is the ticket.** Ask for download links with your Pro or Enterprise key, sent as a header (never in the address, where it would end up in logs):

  ```bash
  curl -H "Authorization: Bearer $DUGGANUSA_API_KEY" https://analytics.dugganusa.com/api/v1/ai-pack/links
  ```

- **You get two links per template, good for 15 minutes.** For `dusa-ai-summary` and `dusa-ai-analyst` the answer lists a download `url`, its `sha256`, and a `deploy_to_azure_url`. Open the Deploy to Azure link and the Azure portal loads the template straight into **Custom deployment**. Or download the file, check its SHA-256 against the answer, and deploy it with `az deployment group create --template-file`.
- **Links expire after 15 minutes (and a few downloads each) and are tied to your key.** Ask again whenever you need fresh ones; asking does not use any of your daily queries. You can ask about 30 times an hour.
- **A Free key gets a polite no** (HTTP 403) with a link to [pricing](https://analytics.dugganusa.com/pricing?utm_source=docs&utm_medium=defender-sentinel-faq&utm_campaign=defender) and to [Free, Pro and Enterprise](/defender-sentinel/plans/).
- **Deploy the core pack's `DUSA-Enrich-Incident` first**, into the same resource group. The AI Pack reads its comment.
- **Have your Key Vault name ready.** Both playbooks read your DugganUSA key from your own Key Vault.
- **Your copy is marked.** Each download carries an ID for the key that fetched it. It stays in the file: the playbook never reads it or sends it.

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

### What happens when you get one wrong?

We say so, we fix it at the source, and we tell your Sentinel to drop it. A real one, from 2026-12-06:

1. **We found it ourselves.** We installed our two Defender custom detections in our own tenant and ran the mail rule over 30 days of our own mail. It matched about 50 ordinary Microsoft emails.
2. **The cause was ours.** Our feed had carried Microsoft hostnames such as `www.microsoft.com` and `privacy.microsoft.com`, taken from the names in TLS certificates, with no expiry date. We had stopped serving them in October, but nothing told a Sentinel that already held them to let go.
3. **We revoked them through TAXII.** On 2026-12-06 we published 429 revocations: the 6 Microsoft names, 418 entries written as `address:port` that are not addresses, and 5 certificate fingerprints that had been served as IPv4 addresses. A revocation is the same indicator sent again marked `revoked`; Sentinel's TAXII connector marks it inactive at its next poll, so your copies stop matching without you doing anything. The Defender indicator sync and the Exchange block-list sync never pushed them: Microsoft is on their never-indicator list.
4. **We closed the hole.** Certificate names under big platforms and our own domains are now refused before publishing, and a fingerprint is never written as an address again.

To check your own workspace after your next poll, run `ThreatIntelIndicators | where ObservableValue == "www.microsoft.com"` in advanced hunting and look at `IsActive`. If you see a false positive we have not caught, email butterbot@dugganusa.com (see the previous answer).

### Where are corrections published?

[analytics.dugganusa.com/updates](https://analytics.dugganusa.com/updates) for the feed and service, and the [docs changelog](/changelog/) for these pages. Corrections of our own mistakes go there too, for example the 2026-12-06 corrections about what the report-hit playbook sent and about the Microsoft hostnames above.

### What support do I get?

- **Pro and Enterprise:** best-effort email support at **butterbot@dugganusa.com** (support@dugganusa.com reaches the same inbox). That is what our live pricing says. There is no phone line and no guaranteed response time.
- **Free:** the same address, but no commitment.
- **Content hub:** [our Sentinel solution](/siem/sentinel-content-hub/) is **partner-supported**: we support it, not Microsoft.

We are a small company, and we would rather say so than promise round-the-clock cover we do not have.

### Is it available in Azure Marketplace?

**Not live yet.** Until it is, install from our [public repository](https://github.com/pduggusa/dugganusa-sentinel) and buy plans at [analytics.dugganusa.com/pricing](https://analytics.dugganusa.com/pricing?utm_source=docs&utm_medium=defender-sentinel-faq&utm_campaign=defender).

### Microsoft MVPs

Microsoft MVPs: email butterbot@dugganusa.com from your MVP profile address (or include your MVP profile link) for a free Pro key. You can also request a private offer from [our Microsoft Marketplace listing](https://marketplace.microsoft.com/en-us/product/dugganusa.azure-sentinel-solution-dugganusa).

## For the security reviewer

- **Attestation:** [CSA STAR Level 1](https://cloudsecurityalliance.org/star/registry/dugganusa-llc), a self-assessment, not an audit. **No SOC 2 report exists.**
- **Keys:** in your Key Vault, read with the playbook's managed identity, sent in the `Authorization` header, never in a URL.
- **Least privilege:** each role grant and its scope is listed on [Architecture](/defender-sentinel/architecture/). Report-hit gets no Sentinel role.
- **Never automatic:** the playbooks never close a case or lower a severity. The scripts never block by default and never touch entries they did not create.
- **Nothing is certain:** our confidence tops out at 95.

Corrected 2026-12-14: version references updated (current release 1.16.2; user agents as the templates send them today, DUSA-Enrich-Incident/1.10.0 and DUSA-Report-Hit/1.9.1).
