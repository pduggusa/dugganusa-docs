---
title: Requirements
description: For each piece of DUSA for Microsoft Defender, the Microsoft licence or product it needs, the Azure role the installer needs, what the template grants, and which DugganUSA plan is enough.
sidebar:
  order: 3
---

Starting from your Microsoft 365 licence instead of from our pieces? See [By Microsoft licence](/defender-sentinel/by-licence/): what Business Premium, E3, E5, E7 and the Defender Suite add-ons already include, and what adding us costs at 25, 300 and 2,500 seats.

Licence rows come from Microsoft Learn as read on the date shown. Microsoft changes licensing; check your own agreement. Plan numbers come from the live [/api/v1/billing/prices](https://analytics.dugganusa.com/api/v1/billing/prices) (read 2026-12-06).

## Per piece

| Piece | Microsoft licence or product | Installer needs (Azure role) | Template grants | DugganUSA plan that is enough |
|---|---|---|---|---|
| **TAXII connector** | A Log Analytics workspace with Microsoft Sentinel. Ingestion is billed by Microsoft. [Learn, Sentinel billing, read 2026-12-06] | Microsoft Sentinel Contributor on the resource group (or Contributor / Owner) | nothing | **Free**: each poll is one of 24 feed pulls a day for the collection, so daily or hourly polling both fit |
| **Our indicators in the Defender portal (Intel explorer)** | Sentinel connected to the Defender portal. Sentinel leaves the Azure portal after 31 March 2027. [Learn, read 2026-12-06] | as above | nothing | Free |
| **Sign-in analytic rules** | Sentinel, plus your Microsoft Entra sign-in logs sent to the workspace. Exporting sign-in logs needs Entra ID P1 or P2. [our START-HERE; not re-read on Learn today] | Microsoft Sentinel Contributor | nothing | Free (they read indicators already imported) |
| **Leaked-secret rule, hunting queries, repeating case pattern** | Sentinel | Microsoft Sentinel Contributor | nothing | Free |
| **DUSA-Enrich-Incident** (comments, tags, related cases) | Sentinel; Azure Logic Apps (Consumption, billed per run); an Azure Key Vault in the same resource group using the Azure RBAC permission model | Logic App Contributor or Contributor, **and** Owner, User Access Administrator or Role Based Access Control Administrator (to create role assignments; or set `GrantResponderRole=false` and have an admin grant them) | Sentinel Responder (resource group), Log Analytics Reader (workspace), Key Vault Secrets User (one secret), optionally Sentinel Automation Contributor for Sentinel's own account | **Free** works: the verdict only, 25 lookups a day. **Pro** fills every column (confidence, family, neighbours, what it did at our edge, tooling), 2,000 lookups a day. Each indicator looked up is one lookup; up to 10 per incident by default |
| **DUSA AI Pack** (`DUSA-AI-Summary`, `DUSA-AI-Analyst`; COMING) | The enrich playbook first. An Azure OpenAI resource you own (or let the template create one) with a chat model deployment (measured: `gpt-5.4-mini`, GlobalStandard). The analyst also needs the Responses API with MCP tools and a deployment of 30 or more capacity (one run uses about 4,000 to 5,000 tokens) | as for the enrich playbook, plus rights to assign a role on the Azure OpenAI resource (or grant it by hand) | Sentinel Responder (resource group), Log Analytics Reader (summary), Key Vault Secrets User (analyst), Cognitive Services OpenAI User on your Azure OpenAI resource | **Pro or Enterprise**: the pack is delivered to Pro and Enterprise customers. The model and its cost are yours. The analyst's lookups count against your key's MCP tool calls (Pro 10,000 a day) |
| **DUSA-First-Look** (run once) | Sentinel; Logic Apps (one run) | as for the enrich playbook | Log Analytics Reader and Sentinel Responder (workspace) | None: it makes no call to DugganUSA |
| **DUSA-Report-Feed-Hit** (optional) | Sentinel; Logic Apps; Key Vault (RBAC) | as for the enrich playbook | Key Vault Secrets User (one secret), Log Analytics Reader (workspace, to check values against your own indicators; from 1.9.0) | Free |
| **Defender for Endpoint custom indicators** (`mde-indicator-sync`, script) | Defender for Endpoint P1 or P2, or Defender for Business (standalone or in Microsoft 365 Business Premium). Up to 15,000 indicators per tenant, shared with your own. [Learn, read 2026-12-02 and 2026-12-06] | An Entra app registration with `Ti.ReadWrite.All` (Defender for Endpoint API), granted by a Global or Privileged Role Administrator | the app's permission (you grant it) | **Free**: 4 CSV files per run, up to hourly. Running it together with the Exchange sync on one key: every 2 hours at most, or use two keys, or Pro |
| **Defender advanced hunting queries and custom detections** (two detection rules: a device connected to a DugganUSA IP; mail carried a DugganUSA indicator; LIVE) | Defender for Endpoint **P2** or E5 for device tables (not P1, not Defender for Business). Defender for Office 365 for mail tables; Safe Links (Plan 1 or 2) for click records. [Learn, read 2026-12-02] The detection rules read our indicators from `ThreatIntelIndicators`, so they also need **Microsoft Sentinel connected to the Defender portal** with the TAXII connector | Security Administrator (or a custom role) in the Defender portal to save detections, plus Microsoft Sentinel Contributor (the rules read a Sentinel table). Or create them through Microsoft Graph with an app holding `CustomDetection.ReadWrite.All` | nothing | Free (they read imported indicators) |
| | *Business Premium with the Defender Suite add-on gets Plan 2 only after every user is licensed for it and Microsoft Support switches the tenant; until then it stays on Defender for Business. [Learn: Business Premium security FAQ, updated 2025-11-12, read 2026-12-06]* | | | |
| **Exchange Online Tenant Allow/Block List** (`exchange-tabl-sync`, script) | Any Exchange Online plan, including plain Exchange Online Protection. Block-entry caps: 500 URLs without Defender for Office 365, 1,000 with Plan 1, 10,000 with Plan 2. [Learn, read 2026-12-02] | Exchange administrator once, to create the app-only role group | the role group (you create it) | Free: 3 CSV files per run, up to hourly |
| **Security Copilot plugin** | Security Copilot (included with Microsoft 365 E5 and E7: 400 units a month per 1,000 licences, up to 10,000) [Learn, updated 2026-06-19, read 2026-12-06] | n/a | n/a | **Planned**: not built. Today we publish untested prompts only |
| **Defender XDR without Sentinel: related cases through Microsoft Graph** | would need Defender XDR and Graph security permissions | n/a | n/a | **Planned**: a design, not built |

## Before you start

1. **A DugganUSA key.** [Register free](https://analytics.dugganusa.com/stix/register). One key works for every piece.
2. **Workspace retention 90 days.** Free with Microsoft Sentinel on the Analytics tier; related cases and First Look can only look back as far as you keep data. Settings > Workspace settings > Usage and estimated costs > Data retention.
3. **For the playbooks: a Key Vault on Azure RBAC** in the resource group you deploy to, with your key stored as a secret (default name `dugganusa-api-key`).
4. **Run the read-only checker** [`Tools/Test-DugganUSAReadiness.ps1`](https://github.com/pduggusa/dugganusa-sentinel/blob/main/Tools/Test-DugganUSAReadiness.ps1). It checks sign-in, workspace, that Sentinel is on, your roles (including group and inherited roles), an existing TAXII connection, recent DugganUSA rows, the Key Vault secret (metadata only) and your key. It changes nothing. Guide: [Am I ready?](/siem/am-i-ready/)

## A note on the Key Vault grant

From release 1.9.0, `GrantResponderRole=false` switches off every role assignment in the enrich and report-hit templates, including **Key Vault Secrets User on the one secret**. A deployer without the right to assign roles can then deploy, and an admin grants the playbook's managed identity: Key Vault Secrets User on the secret, Log Analytics Reader on the workspace, and for enrich also Microsoft Sentinel Responder on the resource group. In 1.8.0 and earlier the Key Vault grant was always created, so the deployer needed rights on the secret whatever the setting said.

## What a Free key can and cannot do here

| | Free | Pro | Enterprise |
|---|---|---|---|
| Feed pulls (TAXII polls, CSV files) | 24 a day per collection or file; past that, HTTP 429 | 24 a day per collection or file; past that, each pull uses a query | same as Pro |
| Enrichment lookups (the enrich playbook) | 25 a day, verdict only | 2,000 a day, every column | from the 50,000-a-day query allowance, every column |
| Queries (search API) | 10 a day | 2,000 a day | 50,000 a day |
| DUSA AI Pack (COMING) | no | yes | yes |

Full plan comparison and the reasons behind it: [Free, Pro and Enterprise](/defender-sentinel/plans/).
