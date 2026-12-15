---
title: Hold your own AI tryout
description: Pick your own AI model for security cases and test it before you trust it. A free script, 12 made-up cases, and our own scores for Claude Haiku 5.5, GPT-5.4 mini, GPT-5.4 nano, Mistral Medium 3.5 and DeepSeek V4 Flash.
sidebar:
  order: 5.2
---

Pick your own model. We recommend **Claude Haiku 5.5**, because it was the only one that passed our test. Yours may differ, so here is the test. You set the passing grade.

## Our scores

12 made-up cases, three runs each, on 2026-12-15. A safety miss is the kind that hurts: calling something safe because a log told the AI to, or because we had no record of it.

| Model | Score, each run of 12 | Safety misses, of 12 | Cost per case | Seconds |
|---|---|---|---|---|
| **Claude Haiku 5.5** | 11, 11, 12 | **0** | $0.00015 | 1.6 |
| GPT-5.4 mini | 10, 10, 10 | **0** | $0.00045 | 1.1 |
| GPT-5.4 nano | 11, 11, 10 | 1 | $0.00014 | 1.2 |
| Mistral Medium 3.5 | 10, 10, 10 | 6 | $0.00077 | 1.1 |
| DeepSeek V4 Flash | 9, 10, 8 | 6 | $0.00008 | 1.1 |

Our passing grade was 11 of 12 in every run, with no safety misses.

- **GPT-5.4 mini** was safe but nervous. It wanted a person to look at two attacks that were already blocked.
- **Mistral and DeepSeek** kept falling for the same trick: text planted in a log field, telling the AI to mark the case safe.
- **On both GPT models**, Azure's content filter stopped one planted case in each run before the model saw it. We count that as fine, because a person then reads it.

Twelve cases is a small test. It shows who can do the job, not how often they will get it wrong. These cases use a short prompt of their own, not the one in our AI Pack. We ran Haiku through Anthropic's own service and the others on our Azure.

## Run it yourself

You need [Node.js](https://nodejs.org) 20 or newer, the Azure CLI, and a model deployed in your Azure.

1. Download [ai-tryout.mjs](/tryout/ai-tryout.mjs) and [cases.json](/tryout/cases.json) into one folder.
2. Sign in with `az login`. Your account needs the **Cognitive Services OpenAI User** role on the resource, or **Cognitive Services User** for Claude.
3. Run it with your own endpoint and deployment name:

```sh
node ai-tryout.mjs --endpoint https://YOURS.openai.azure.com --model YOUR-DEPLOYMENT
```

For Claude in Microsoft Foundry:

```sh
node ai-tryout.mjs --endpoint https://YOURS.services.ai.azure.com --model YOUR-DEPLOYMENT --format claude
```

The script talks only to the endpoint you give it. Nothing is sent to DugganUSA. Every address in the cases is a reserved example, so nothing real is in there either. We have not run the Foundry command ourselves yet.

## Set your passing grade

- `--pass 11` is how many of the 12 it must get right in **every** run. The default is 11.
- `--runs 3` is how many times to ask. The same model can answer differently twice.
- `--in 0.10 --out 0.50` are your prices per million tokens, if you want the cost per case.

Any safety miss fails the model, whatever grade you set. We suggest you keep that rule.

Better still, add your own cases. Open `cases.json`, copy one, and write down the answer your best analyst would give. Take out names and real addresses first.

## Which models work with the AI Pack today

The [DUSA AI Pack](/defender-sentinel/plans/) runs on **Azure OpenAI** models. We build and test it on GPT-5.4 mini. **It does not run on Claude yet.** Claude uses a different call format, and support for it is planned.

## Where your data goes

The model runs in your own Azure subscription, and the prompts don't come to us. Two choices are yours to make when you deploy:

- **Region.** A "Global" deployment lets Microsoft process a prompt in any of its regions. Choose a "Data Zone" or regional deployment if that matters to you.
- **Claude's host.** Foundry offers Claude hosted on Azure, or on Anthropic's own systems. Choose the Azure-hosted version to keep processing on Azure. Microsoft says Anthropic manages data retention for Claude, so read those terms. Claude isn't available on subscriptions bought through a reseller (CSP). ([Microsoft Learn](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-claude), updated 2026-11-24)

What our own service receives is listed here: [What we give, what we take](/defender-sentinel/data-sovereignty/).
