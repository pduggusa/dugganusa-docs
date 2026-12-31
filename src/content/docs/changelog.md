---
title: Changelog
description: Changes to the API, feeds and MCP servers that affect integrations.
---

Corrections, including our own mistakes, are also published at [analytics.dugganusa.com/updates](https://analytics.dugganusa.com/updates).

## 2026-12-31

- **Free keys no longer work from Microsoft Azure.** Sentinel's feed connection and our playbooks run in Azure, so they need Pro or Enterprise. The cost of free service to Azure customers does not fit our mission. Free keys still work from every other cloud and from your own network. [Plans](/account/plans/).
- **We stopped selling through Microsoft Marketplace.** Payment is through Stripe. The Sentinel solution installs from [GitHub](https://github.com/pduggusa/dugganusa-sentinel#readme).

## 2026-12-25

- **Price policy written down.** An Enterprise annual plan keeps its price for the full term, including through any sale; other plans keep their price for the period paid, and any change applies at renewal with an email first. Regional card prices stay automatic. [Price policy](/account/plans/#price-policy).
- **The DUSA platform is for sale.** Nothing changes for your integration: same endpoints, same keys. [Why](https://www.dugganusa.com/post/christmas-eve-ghosts-would-you-have-been-fine).
- **Holidays:** people off until New Year's; Butterbot answers mail and the feeds run as usual.

## 2026-12-17

- **Correction, AI Pack 0.3.1: our edge is not your network.** The AI Pack could tell you a case was safe, and suggest closing it, because *our* edge had blocked the address. That was true for our own sites and wrong for yours. It now says what is known about the address and what your own logs still have to show.
  - **On 0.3.0:** you have the corrected instructions already. Redeploy the analyst for a second fix: it read the wrong site when a link had another link inside it.
  - **On anything older:** [redeploy both](/defender-sentinel/faq/#how-do-i-get-the-ai-pack). If you closed a case because of that suggestion, look at it again.
- **DUSA AI Pack 0.3.0 (Pro and Enterprise).** Better answers: the verdict comes first, and the analyst checks every indicator itself, up to 10 per case. The instructions we write for your model now come from us on each run, so they improve without a redeploy.
  - **What changed about your data:** `DUSA-AI-Summary` used to send us nothing. It now sends your key, its name and its version to fetch those instructions, and no case details. Use your own instructions (`OwnInstructions`) and it never contacts us. [Line by line](/defender-sentinel/data-sovereignty/#dusa-ai-pack-pro-and-enterprise).
  - **To update:** [get fresh links](/defender-sentinel/faq/#how-do-i-get-the-ai-pack) and redeploy both, with your Key Vault name. Your 0.1.2 copies keep working until then.
- **[What happens when your plan ends](/defender-sentinel/faq/#what-happens-when-my-plan-ends).** What you built is yours. What comes from us stops.
- **The trust page links our Dun & Bradstreet business record.** [Look us up](/trust/#what-you-can-confirm-without-asking-us). The small business badge there is not a certification.
- **Correction: we were selling an API that was switched off.** Enterprise listed a Behavioural intelligence API. We retired it on October 18, 2026, after two weeks with no use, and kept it on the price list until today. It is off our price page now, and nothing else in Enterprise changed. Our Microsoft Marketplace listing still mentions it until we update it there. If you bought Enterprise for it, email support@dugganusa.com.
- **New page: [Can you trust DugganUSA?](/trust/)** Who we are, what others can confirm about us, what we do not claim, and how to test us.
- **Correction:** the feed comparison page said Free was 10 queries a day and left out that a free key can also poll the feed every hour. [Fixed](/siem/best-threat-intel-feed-for-microsoft-defender/).
- **Every page now carries a trademark line.** Microsoft asks for one, and we had missed it.

## 2026-12-16

- **Our Microsoft Sentinel solution is live in Microsoft Marketplace.** Microsoft published it on December 17, 2026. [How to install it](/siem/sentinel-content-hub/).
- **Correction: our feed costs a little more in Sentinel than we said.** We measured 0.91 GB in 30 days, not 0.75. The calculator now uses 1 GB, about $1 to $1.60 a month more. [One query shows your real number](/defender-sentinel/customer-cost/#see-your-own-number).
- **The Sentinel connection offers up to 20,000 threats at a time.** Our docs did not say so. [Now they do](/siem/sentinel/).
- **New: [How to fire us](/test-us/#how-to-fire-us).** What you keep, and what stops.
- **New page: [Test us yourself](/test-us/).** Defender alone, or Defender with our feed: three free checks, how to score them, and when not to buy.
- **New page: [Calculator and tools](/tools/).** Work out the cost with your own numbers, run the free checks, and read what we are not.
- **New page: [Get started: pick one of three](/defender-sentinel/get-started/).** Defender only, Sentinel without AI, or Sentinel with the AI Pack.
- **Correction:** the overview page still said we were not live in Microsoft Marketplace. Pro and Enterprise are.
- **New page: [Keeping your data in your country](/defender-sentinel/gdpr-and-sovereignty/).** For customers with GDPR or data-sovereignty rules: what stays in your region, what reaches us, which AI setting to choose, and what is still on the roadmap.
- **Correction: AI summaries can be processed outside your region.** Our data page said they never are. With a Global Azure OpenAI deployment, Microsoft can process the prompt in any region. The page now says so, and how to avoid it.
- **New page: [A report for your managers](/defender-sentinel/manager-report/).** One page from your own cases, in three editions: Sentinel, Defender XDR, and one for small teams with Defender for Business.

## 2026-12-15

- **New page: [How we handle peer intel](/research/peer-intake-safety/).** The protections every TLP-labelled card goes through, trusted partners included. [CCX](https://feeds.redeyesecurity.com/exchange/), run by RedEye Security, is now the standard we follow, and RedEye handles intake; our [corroboration draft](/research/peer-corroboration-v1/) stays as background. Nothing in the API or feeds changed.

## 2026-12-13

- **Indicator labels 1.1: machine-readable.** Every TAXII indicator now carries the labels as a STIX 2.1 property extension (`extension-definition--fcd19ca0-463f-48cd-850e-446e7431aa23`, [JSON Schema](/schemas/indicator-labels-1.1.json)) plus a `dusa-provenance:<lane>` tag. The CSV lanes take `?labels=1` for a `provenance` column. Our Sentinel and Defender hunting queries and custom detections return `Provenance` and `Origin` columns, with two settings, `lanes` and `skip_shared_egress`. Nothing is filtered by default. Unchanged indicators are not re-sent, so there's no ingestion burst; until an older indicator gains its labels, queries read it as `unlabelled`.
- **New page: [Indicator labels](/reference/indicator-labels/), version 1.0, CC BY 4.0.** The labels we already put on every indicator, in one place: where it came from (`observed`, `curated`, `feed`, `reference-only`, `block-coverage`, `adjacent-only`, `not-held`, `unknown`), exact versus range, whether blocking it hurts anyone else (the `origin` column), and why the date a record entered our index is never a detection date. Published openly so anyone, including other vendors, can use the same words. Nothing in the API or feeds changed.

## 2026-12-06

- **DUSA AI Pack 0.1.2 is live for Pro and Enterprise.** Your key gets 15-minute download and Deploy to Azure links from `GET /api/v1/ai-pack/links` (a header, never the address; it uses none of your daily queries; Free gets 403). See [How do I get the AI Pack?](/defender-sentinel/faq/#how-do-i-get-the-ai-pack). 0.1.2 fixes a fault we found running 0.1.1 on a real case in our own tenant: its fail-closed step ended every healthy run before the model was called. Nothing was sent, and 0.1.1 was never delivered.
- **AI agents: `/llms.txt` now lists the DUSA for Microsoft Defender pages first**, with every page's full Markdown in `/llms-full.txt`.
- **DUSA for Microsoft Defender pages updated for release 1.9.0.** Report-hit now sends only values that exactly match a DugganUSA indicator, checked first against your own `ThreatIntelIndicators`, never private, reserved or public-resolver addresses. Every playbook call names itself in its user agent (`DUSA-Enrich-Incident/1.9.0`, `DUSA-Report-Hit/1.9.0`), because Microsoft does not share usage-attribution data with partners; [what we record from those calls](/defender-sentinel/data-sovereignty/#what-we-count-instead-user-agents). The core pack no longer contains any AI: the optional AI summary and its `AzureOpenAI*` parameters left the enrich playbook. With `GrantResponderRole=false` the templates now create no role assignments at all.
- **DUSA AI Pack described (Pro and Enterprise, coming).** `DUSA-AI-Summary` and `DUSA-AI-Analyst` run on your own Azure OpenAI, write one advisory comment, and never close or change a case. What each sends and what we record: [What we give, what we take](/defender-sentinel/data-sovereignty/#dusa-ai-pack-pro-and-enterprise-coming).
- **Defender custom detections are live** in our own tenant (device connected to a DugganUSA IP; mail carried a DugganUSA indicator). Their first run found our own false positive: Microsoft hostnames taken from TLS certificate names. We revoked 429 indicators through TAXII the same day. The story, and how to check your workspace: [What happens when you get one wrong?](/defender-sentinel/faq/#what-happens-when-you-get-one-wrong)
- **New section: [DUSA for Microsoft Defender](/defender-sentinel/).** One place for Sentinel and Defender customers: what each piece does, the [architecture](/defender-sentinel/architecture/) read from the 1.8.0 templates (every resource, role grant and data flow, and how to remove it all), [requirements](/defender-sentinel/requirements/) per piece, [who uses what](/defender-sentinel/personas/), [Free, Pro and Enterprise](/defender-sentinel/plans/) with each line marked live, built or planned, [what it costs you to run](/defender-sentinel/customer-cost/) on your Microsoft bill, and [what we give, what we take](/defender-sentinel/data-sovereignty/).
- **Correction: the optional Sentinel report-hit playbook sends more than we said.** Our README and setup page said it sends "only the matched indicator value". In release 1.8.0 it sends every IP and URL entity on the incident it runs on, and our server keeps values that do not match our feed. Release 1.9.0 (below) is the filtered version: redeploy report-hit, or disable it. Details: [What we give, what we take](/defender-sentinel/data-sovereignty/#report-hit-playbook-optional).
- **New page: [By Microsoft licence](/defender-sentinel/by-licence/).** What each Microsoft 365 licence already gives you (Business Basic to E7, plus the Defender and Purview Suite add-ons), which DUSA pieces work on it, and the cost with DugganUSA at 25, 300 and 2,500 seats. Microsoft prices and terms read from Microsoft's pages on 2026-12-06. One finding: the Microsoft 365 E5/E7 Sentinel data grant does not cover threat-intelligence tables, so our feed is billed on E5 too ([cost page](/defender-sentinel/customer-cost/)).
- **The section now starts with the small IT team.** Most readers are one to three people on Microsoft 365 Business Premium or E3, with Windows PCs, Macs and a website or online shop, and nobody working security cases. The [start page](/defender-sentinel/), [persona 1](/defender-sentinel/personas/), [By Microsoft licence](/defender-sentinel/by-licence/), [plans](/defender-sentinel/plans/) and the new [FAQ](/defender-sentinel/faq/) now lead with their path: the Defender indicator sync, the Exchange block-list sync and the "Am I affected?" homepage check, on the Free plan, with no Azure cost. Sentinel and the playbooks are presented as the upgrade path. The start page also says plainly who we are not for.
- **New page: [FAQ](/defender-sentinel/faq/).** Covers whether you need Sentinel (no), public endpoints (none we create; Key Vault and Azure OpenAI hardening and what breaks), admin rights, what happens if we disappear, false positives, corrections and support.
- **Enrichment example updated.** [Enrichment](/search/enrichment/) now shows AbuseIPDB the way the API returns it since today: a link to AbuseIPDB's own page, never its score or report count.

## 2026-12-05

- **Defender docs brought up to date with Ignite.** [Moving Sentinel to the Defender portal](/siem/sentinel-to-defender-portal/) now covers Microsoft's Integrated Security Operations Center (ISOC): who is eligible (Defender Suite, Microsoft 365 E5 or E7), that opting in is tenant-wide and can't be undone, the billing changes, and where the DugganUSA feed sits (on the ISOC workspace; not yet tested by us in an ISOC tenant). The [Defender XDR](/siem/defender-xdr/) summary no longer calls Defender for Endpoint custom indicators "coming": they shipped December 4.
- **Onion addresses have their own feed.** `/api/v1/stix-feed/onions.csv` and `onions.json` list every valid v3 onion address we hold (577 on December 5), with first and last seen, source, confidence and malware family. Same key as the other feeds.

## 2026-12-04

- **Listed on the CSA STAR Registry.** Our Cloud Security Alliance [STAR Level 1 and STAR for AI Level 1 self-assessments](https://cloudsecurityalliance.org/star/registry/dugganusa-llc/services/dusa-for-microsoft-defender) are public: 283 cloud answers (CAIQ v4.1) and 311 AI answers (AI-CAIQ v1.0.2), including every no. Self-assessments, not audits.
- **Defender for Endpoint and Exchange Online syncs published.** The [Defender pack](https://github.com/pduggusa/dugganusa-sentinel/tree/main/Defender) is public: custom indicators for Defender for Endpoint and Defender for Business (dry run by default, alert only unless you choose block), Tenant Allow/Block List blocks for Exchange Online, hunting queries and custom detection rules. Guide: [Defender XDR](/siem/defender-xdr/), now with a reference architecture.

## 2026-12-02

- **Microsoft Sentinel and Defender guides rewritten step by step.** [Microsoft Sentinel](/siem/sentinel/) now leads with the one-step Deploy to Azure template (exact form fields, a query that proves indicators arrived, a troubleshooting table). New pages: [Defender XDR hunting and detections](/siem/defender-xdr/), [Our intel in Microsoft Defender](/siem/defender-threat-intelligence/), and the [Sentinel Content hub solution](/siem/sentinel-content-hub/) (coming soon, pending Microsoft review).
- **Jeevesus MCP daily allowances changed.** Without a key: 25 tool calls a day (was 50). Free key: 100 a day (was 500), counted per key rather than per address. Pro (10,000) and Enterprise (100,000) are unchanged. Claude.ai connector traffic without a key keeps a larger shared allowance while per-user sign-in is built. A used-up daily allowance now returns a readable tool result that says how to continue, instead of a bare `429`. See [Rate limits](/rate-limits/#mcp-servers).

## 2026-11-07

- **Detection rules corrected.** Five catalog rules did not do what they said: 007 (a keyword-count filter that never filtered), 011 (an `OR` that matched driver-service events from any index), 012 (a score filter equal to the lowest score, and an `OR` that escaped the `index=windows` scope, fixed later the same day), 016 (the file-creation clause was discarded by the final filter) and 017 (`=` where `==` belongs). Six Sigma thresholds written as quoted text are now numeric comparisons. If you copied these rules earlier, pull them again. Found by Matt Lucas at RedEye Security while translating the catalog for Caver.
- **Detection rules: SQL over OCSF.** Every rule now has a `sql` field and `?format=sql` on the export route. The detection logic is tested; the OCSF mapping and the SQL dialect have not been run on a lakehouse engine.
- **Caver** has an integration page: [Caver](/siem/caver/).

## 2026-10-23

- **check-package** answers `review` for versions below a security fix that shipped without an advisory, and says which version fixes it. First entries: the `@x402/*` npm packages below 2.23.0.
- **Docs** moved to this site, with the full endpoint reference public.

## 2026-10-20

- **Free tier is real-time.** Free keys no longer get feed data delayed 48 hours.

## 2026-10-19

- **STIX ids.** About 4,300 feed objects had ids that were not valid STIX 2.1; fixed. Confidence is capped at 95; some values had been 100.

## 2026-10-18

- **TAXII** objects requests returned no indicators from 2026-02-17 to 2026-10-18 for every caller. Fixed. If you connected a TAXII client in that window and saw nothing, it should populate now.
