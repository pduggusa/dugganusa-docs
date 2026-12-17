---
title: "Get started: pick one of three"
description: Defender only, Sentinel without AI, or Sentinel with the AI Pack. What you need, what it costs, the steps in order, and how to get the AI Pack.
sidebar:
  order: 0.5
---

You can stop at any step and keep everything you have. Nobody has to use AI. The free parts stay free.

| | **1. Defender only** | **2. Sentinel, no AI** | **3. Sentinel with the AI Pack** |
|---|---|---|---|
| **Good for** | Small IT teams with Defender and no Sentinel | Teams that work cases and want fixed, predictable logic | Teams that want a first draft written on every case |
| **What happens** | Known-bad addresses and files raise alerts on your computers | The feed, the rules, and our answer written on each case | All of that, plus a short summary and one suggested next step |
| **AI** | None | None | Your own Azure OpenAI model. It writes a comment and never closes a case |
| **Our plan** | Free to start | Free to start, Pro for full answers | Pro ($99 a month) or Enterprise ($995 a month) |
| **Microsoft costs** | $0 beyond your Defender licence | Sentinel and Logic Apps usage | The same, plus your model's usage |

Put in your own numbers: [the calculator](/tools/#what-will-it-cost-me). What Microsoft charges, with worked examples: [What it costs you to run](/defender-sentinel/customer-cost/).

## 1. Defender only

1. [Get a free key](https://analytics.dugganusa.com/stix/register?utm_source=docs&utm_medium=get-started&utm_campaign=defender).
2. Load our indicators into Defender for Endpoint: [Defender guide](/siem/defender-xdr/). It only alerts at first. You choose when to block.
3. Use Exchange Online? The same guide has a mail block list. It is built, but we have not proven it in a customer's tenant yet.

**Works with:** Defender for Business, or Defender for Endpoint Plan 1 or Plan 2.

**What you do not get yet:** our answer written on each Defender case. That needs Sentinel today. Doing it without Sentinel is planned, not built.

**Also worth knowing:** our hunting queries and custom detections need Defender for Endpoint Plan 2 or Microsoft 365 E5, and most of them read the feed from a connected Sentinel workspace.

## 2. Sentinel, no AI

This is the normal install. The public pack contains no AI at all.

1. [Get a free key](https://analytics.dugganusa.com/stix/register?utm_source=docs&utm_medium=get-started&utm_campaign=sentinel).
2. Connect the feed: [Microsoft Sentinel guide](/siem/sentinel/).
3. Add the enrichment playbook: [Answer incidents automatically](/siem/enrich-incidents/).
4. Add the rules: [START-HERE](https://github.com/pduggusa/dugganusa-sentinel/blob/main/docs/START-HERE.md) lists every Deploy to Azure button in order, with a check that each one worked.

Wait for one real case and read the comment. If it helps, you are done.

## 3. Add the AI Pack

Do step 2 first. The AI Pack reads the comment the enrichment playbook writes.

1. **Have a Pro or Enterprise key.** Buy through [Microsoft Marketplace](https://marketplace.microsoft.com/en-us/product/dugganusa.dugganusa-threat-intel) on your Microsoft bill, or by card on our [pricing page](https://analytics.dugganusa.com/pricing?utm_source=docs&utm_medium=get-started&utm_campaign=ai-pack).
2. **Have a model.** Use an Azure OpenAI deployment you own. Must your data stay in the EU? Read [this first](/defender-sentinel/gdpr-and-sovereignty/#choose-where-your-ai-model-runs).
3. **Ask for your links.** Run this with your key. Never put the key in a web address.

   ```bash
   curl -H "Authorization: Bearer $DUGGANUSA_API_KEY" https://analytics.dugganusa.com/api/v1/ai-pack/links
   ```

4. **Open the `deploy_to_azure_url`** for `dusa-ai-summary`. The Azure portal opens with the form ready. Links last 15 minutes. Ask again any time; it costs you nothing.
5. **Pick the same resource group** as the enrichment playbook, fill in your model, and deploy.

Start with the **summary**. It asks us for its instructions, and sends us no case details. Add the **analyst** later if you want your model to look things up in our records, at most 5 times a case.

The first case or two may say "not written (HTTP 403)". Azure takes a few minutes to apply the permissions.

**To stop:** disable or delete the AI playbooks. Everything from step 2 keeps working.

More detail: [what each piece sends](/defender-sentinel/data-sovereignty/), and [how to test a model on your own cases](/defender-sentinel/ai-tryout/).
