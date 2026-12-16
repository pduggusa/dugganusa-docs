---
title: Keeping your data in your country (deploy sovereignty)
description: For customers with GDPR or data-sovereignty rules. What runs in your own region today, what reaches DugganUSA in the United States, the one AI setting to choose, and what we do not offer yet.
sidebar:
  order: 7.5
---

**The short version: we bring the intelligence to your data. Your logs and cases do not come to us.** The product installs into your Microsoft tenant, in the region you pick. Your logs, cases and people stay there.

## Can everything stay in the EU?

**Not everything, not yet.** DugganUSA's own service runs in the United States, and we do not offer an EU-hosted one today.

- **Stays in your EU region:** your logs, cases, rules and playbooks.
- **Can stay in the EU:** the AI summary, if you pick the right [model deployment](#choose-where-your-ai-model-runs).
- **Goes to the United States:** your API key and feed downloads, and each address, domain or hash you look up. You can turn the lookups off.

What does reach us is small: your API key, and the public address, domain or file hash being looked up. We are in the United States. You can turn the lookups off and keep the rest.

This page is about the product. It is not legal advice, and it is not a certificate. Your own privacy lead decides what your rules need. Here is what they will want to know.

## Where we stand: you deploy it, you own it

We call it **deploy sovereignty**: you deploy the product in your own Microsoft tenant, in the region you choose, and you own what it creates. Five promises, and you can check each one:

1. **You choose the region.** Our templates create everything in your own subscription.
2. **You hold the keys.** Your DugganUSA key sits in your own Key Vault. We have no sign-in to your tenant.
3. **You can read it first.** The core pack is public and MIT licensed. The AI Pack is private, but you get the full template to read before you deploy it.
4. **You choose the AI, or none.** The core pack has no AI in it. The AI Pack uses a model you own.
5. **You can leave.** Your cases, notes and rules stay. Nearly all our indicators expire on their own, and nothing we installed needs us to keep your tenant working: [what if we disappear tomorrow?](/defender-sentinel/faq/#what-if-dugganusa-disappears-tomorrow)

What we cannot promise yet is a DugganUSA service hosted in your country. It is on the [roadmap](#on-the-roadmap) below.

## Pick how much leaves

| Setup | What reaches DugganUSA | What you get |
|---|---|---|
| **Feed only** | Your key and the download request. No lookups | Our indicators in your Sentinel, matched against your logs by rules that run in your tenant |
| **Feed and AI summary** | The same. The summary never calls us | All of the above, and a plain summary written by your own model. It has the most to say when enrichment is on |
| **Feed and enrichment** | Also the public address, domain or hash on a case, up to 10 per case | Each case tells you what we know about the address and what it did to us |
| **Everything** | Also up to 5 lookups a case from your own model | Your model checks our records before it writes |

Never in any setup: case titles, user names, device names, mailboxes or logs. The full list, line by line: [What we give, what we take](/defender-sentinel/data-sovereignty/).

## Choose where your AI model runs

This one is easy to miss. With a **Global** model deployment, Microsoft can process a prompt in any Azure region, wherever your resource sits. Data at rest stays in your geography either way.

| Deployment type in Azure | Where the prompt is processed |
|---|---|
| Global Standard | Any Azure region |
| **Data Zone Standard**, from an EU region | Inside Microsoft's EU Data Zone, which can include Norway and Switzerland |
| Standard (regional) | Inside the Azure geography you chose, where the model is offered |

**If your data must stay in the EU, create a Data Zone Standard deployment in an EU region first**, then give our AI Pack that endpoint. On December 16, 2026, Azure listed `gpt-5.4-mini` as Data Zone Standard in Sweden Central, Germany West Central, West Europe and France Central. Do not use the pack's "create it for me" option for this: today it creates a Global deployment.

[Microsoft: deployment types and where data is processed](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types)

## What your privacy lead will ask

| Question | Answer today |
|---|---|
| Where are our logs and cases? | In your workspace, in your region. We have no access to them |
| Do you receive personal data? | No names, mailboxes or devices. An IP address can count as personal data under GDPR. Lookups send public addresses from your cases, and private ones are never sent |
| Where is DugganUSA's service? | Azure, Central US. Requests pass through Cloudflare's worldwide network |
| Do you store what we look up? | The enrichment lookup's value is not stored against your key. The exceptions are on the [line-by-line page](/defender-sentinel/data-sovereignty/) |
| Can we have our records deleted? | Yes. Email patrick@dugganusa.com with the subject "Data Request" |
| Can we stop it? | Yes, at once. Remove the playbook or revoke the key. Everything in your tenant stays yours |
| Is there a list of companies you use? | Yes, in our [privacy policy](https://www.dugganusa.com/post/dugganusa-privacy-policy) |
| Is there a data processing agreement? | **Not a standard one yet.** If you need one, ask us before you buy |
| Are you certified for GDPR? | No. We hold no privacy certificate and no SOC 2 report. We are listed at [CSA STAR Level 1](https://cloudsecurityalliance.org/star/registry/dugganusa-llc), which is a self-assessment |

## On the roadmap

None of these is available today. We will not give a date until one is running.

| What | Status |
|---|---|
| A DugganUSA service hosted in the EU, so lookups stay there too | **Roadmap.** The service already runs in containers; the region would be new |
| A lookup service your own AI model can call inside your region or tenant. One address changes and nothing else does | **Roadmap** |
| A "keep AI in the EU" choice in the AI Pack's installer | **Coming soon** |
| A standard data processing agreement | **Roadmap** |
| Google Cloud and AWS versions | **Roadmap.** The feed already works anywhere that reads TAXII, STIX or CSV |
| Azure Government, GCC High and other sovereign clouds | Not tested. We have only built and tested in commercial Azure |

Need one of these to say yes? [Tell us which](mailto:patrick@dugganusa.com). It decides what we build first.
