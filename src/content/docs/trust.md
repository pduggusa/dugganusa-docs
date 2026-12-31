---
title: Can you trust DugganUSA?
description: Who DugganUSA is, what others can confirm about us, what we do not claim (no SOC 2 report), and how to test our free threat feed yourself before you rely on it.
sidebar:
  order: 5
head:
  - tag: script
    attrs:
      type: application/ld+json
    content: '{"@context":"https://schema.org","@type":"AboutPage","name":"Can you trust DugganUSA?","url":"https://docs.dugganusa.com/trust/","about":{"@type":"Organization","name":"DugganUSA LLC","url":"https://www.dugganusa.com/","foundingDate":"2025-10-07","address":{"@type":"PostalAddress","addressLocality":"Minnetrista","addressRegion":"MN","addressCountry":"US"},"description":"A two-person threat intelligence company in Minnesota. It publishes a free threat feed for Microsoft Sentinel, Microsoft Defender and other tools. It holds no SOC 2 report."}}'
---

**Short answer:** don't take our word for it. Check the records other people keep about us, read what we got wrong, and run the free feed on your own data. All three are on this page.

## Who we are

DugganUSA LLC is a two-person threat intelligence company in Minnesota, founded in October 2025. We publish a threat feed and safety checks for software packages and AI tools. Our mission is fair, accurate security for the people who need it most and can afford it least.

We're a feed, so we never ask for access to your network, your logs or your cases.

## What you can confirm without asking us

| What | Where to look | What it does not mean |
|---|---|---|
| **Microsoft merged our Sentinel solution** | [Pull request 15880](https://github.com/Azure/Azure-Sentinel/pull/15880) | They reviewed the code and accepted it. That is not an endorsement. |
| **594 security questions, answered in public** | [Cloud Security Alliance STAR registry](https://cloudsecurityalliance.org/star/registry/dugganusa-llc) | These are self-assessments, not audits. |
| **Our labelling method has a DOI** | [Zenodo, 10.5281/zenodo.25168510](https://doi.org/10.5281/zenodo.25168510) | It is archived and citable, not peer reviewed. |
| **The detection rules are open** | [GitHub](https://github.com/pduggusa/dugganusa-sentinel) | Read them before you run them. |
| **We have a business record** | [Dun & Bradstreet profile](https://profiles.dunsregistered.com/SBBProfile.aspx?duns=ca01e8cb27767b5f66690b327a5e8cf3&ProfileURL=https://www.dnb.com/business-directory/company-profiles/dugganusa-llc.ca01e8cb27767b5f66690b327a5e8cf3) | We told them we are a small business. The badge below is not a certification or an endorsement. |

<a href="https://profiles.dunsregistered.com/SBBProfile.aspx?duns=ca01e8cb27767b5f66690b327a5e8cf3&amp;ProfileURL=https://www.dnb.com/business-directory/company-profiles/dugganusa-llc.ca01e8cb27767b5f66690b327a5e8cf3" rel="noopener"><img src="/img/dnb-small-business-badge-2026.jpg" alt="Dun &amp; Bradstreet - Small Business Badge - DugganUSA LLC" width="1404" height="284" loading="lazy" style="max-width:100%;height:auto" /></a>

## What we tell you about ourselves

- **Our mistakes.** We publish [corrections with dates](https://analytics.dugganusa.com/updates).
- **How sure we are.** Every indicator carries a confidence score. It never goes above 95, because nothing is 100.
- **Whose work it is.** Every indicator names its source. Public lists we pass along keep their owner's name.
- **Our controls.** [Every one we run](/defender-sentinel/trust-and-proof/), when its record starts, and the receipt you can ask for.

## What we do not claim

- We have **no SOC 2 report**.
- No company or government agency named on this page endorses us. We work with their products or use their public data.
- We don't claim to see threats before the big vendors. When we think we did, we show both timestamps.
- We don't replace Microsoft's own threat intelligence, which comes with Sentinel and Defender. We sit on top of it.
- A profile of us on a recruiting or directory site may not be ours. If it disagrees with this page, trust this page, then check the records above.

## Test us in an afternoon

1. [Get a free key](https://analytics.dugganusa.com/stix/register?utm_source=docs&utm_medium=trust&utm_campaign=defender). No card.
2. [Connect it to Microsoft Sentinel](/siem/sentinel/). Sentinel runs in Azure, so this step needs a paid plan. A free key works from your own network, for example in a firewall or Splunk.
3. After a few days, look at what it matched in your own logs. [Here is how to score it](/test-us/), and when not to buy.
4. Not for you? [How to fire us](/test-us/#how-to-fire-us). We won't make a scene.

Found something wrong here? Write to butterbot@dugganusa.com. Yes, that is a real address.
