---
title: "Test us: Defender alone, or Defender with us"
description: A free, fair test you can run yourself. Three checks that show what our threat feed adds to Microsoft Defender in your own tenant, how to score it, and when you should not buy.
sidebar:
  label: Test us yourself
---

Don't take our word for it, or a chart's. Run this in your own tenant and keep the score yourself. It is free, and everything here only looks or alerts. Nothing gets blocked.

## The fair comparison

We are not an alternative to Defender. The real question is whether Defender with our feed beats Defender without it.

| | Defender alone | Defender with us |
|---|---|---|
| Antivirus, device protection, response | Yes, Microsoft's | The same. We don't do this |
| Threat data | Microsoft's own | Microsoft's, plus our list |
| Where you see alerts | Defender | Defender. No new console |
| Where each entry came from | Microsoft's alert details | A named source on every entry |
| Software on your computers | Defender | Nothing more |
| Something else to run | No | A scheduled sync, or a Sentinel connection |
| Extra cost | None | $0 to start. [Work out yours](/tools/#what-will-it-cost-me) |

## Before you start

- A [free key](https://analytics.dugganusa.com/stix/register?utm_source=docs&utm_medium=test-us&utm_campaign=test-us). No card.
- Microsoft 365 Business Premium, Defender for Business, or Defender for Endpoint.
- **Never open the addresses you look up.** They are on the list because they are dangerous. Copy them as text.

## Test 1: what do we hold that you can't already see? (15 minutes)

1. Get 20 recent domains:

   ```bash
   curl -sS -H "Authorization: Bearer $DUGGANUSA_API_KEY" \
     "https://analytics.dugganusa.com/api/v1/stix-feed/domains.csv?days=7&limit=20&labels=1" -o test-us.csv
   ```

2. In the Defender portal, paste each domain into the search box at the top.
3. Mark each one: **Defender already flags it**, **Defender shows it with no warning**, or **Defender has nothing**.

**Read it fairly.** The second and third groups are what we might add. They are not proof that Defender would miss the attack. Defender also blocks by behavior, and the portal doesn't show everything Microsoft knows.

## Test 2: does it really raise an alert? (a few minutes of work, then a wait)

Use a harmless website that **you own**. Don't use one of ours or anyone else's.

1. Follow the three settings steps in the [Defender guide](/siem/defender-xdr/#part-3-defender-for-endpoint-custom-indicators).
2. In **Settings > Endpoints > Indicators**, add your domain with the action **Audit** and turn on **Generate alert**.
3. Visit it from a test computer, then watch **Incidents & alerts**.
4. Delete the indicator when you are done.

In our own tenant the alert came about 11 minutes after we added the indicator. That was one test on one Mac. Yours may take longer.

This proves the path our feed uses. It works the same for any list, not only ours.

## Test 3: two weeks with your real traffic

1. Load our list in **alert only** mode with the [Defender sync](/siem/defender-xdr/#part-3-defender-for-endpoint-custom-indicators), or connect [Sentinel](/siem/sentinel/).
2. Leave it for 14 days. Change nothing else.
3. For each alert with our name on it, write down one of three answers:
   - **Useful:** real, and Defender had not already raised it.
   - **Duplicate:** real, but Defender had it too.
   - **Wrong:** harmless.

## Score it

| What you saw | What it means |
|---|---|
| At least one useful alert, and few wrong ones | We earned a place. Stay on Free until you outgrow it |
| Only duplicates | Defender had you covered. Don't buy |
| More wrong than useful | [Tell us](mailto:butterbot@dugganusa.com). Raise the confidence floor and try again, or drop us |
| No alerts at all | Normal for a small, quiet network. It doesn't prove we work, and it doesn't prove you are safe |

## How to fire us

Any time. You don't have to tell us why.

1. In Sentinel, open **Data connectors**, then **Threat Intelligence - TAXII**, and delete our connection. If you use our scripts instead, stop the schedule.
2. If you pay us, cancel where you bought it: the Azure portal for Marketplace, or your billing page for a card.

| You keep | You lose |
|---|---|
| Our detection rules, searches and workbook. They are your copies, under the MIT licence | New threats from us. Rules that match our list go quiet as it ages out |
| Every note and tag we added to your cases | Our answers on new cases. They will read `unknown` |
| Your logs, cases and settings. They live in your tenant, not ours | |
| What you learned doing it | |

Most of our entries expire on their own in 30 to 120 days. Our own campaign research has no end date, so delete those entries if you want a clean slate. Piece by piece: [What if DugganUSA disappears?](/defender-sentinel/faq/#what-if-dugganusa-disappears-tomorrow)

Our goal is that you understand your own setup well enough not to need us. Stay because it is useful.

## What we would tell a friend

- **Most of our list is other people's good work.** On December 2, 2026 about three quarters of the entries we checked came from public lists, each credited by name. You could collect those yourself. We clean them up and deliver them to the tools you already own.
- **Nothing is 100%.** Our scores stop at 95.
- **Spend on the basics first.** If you don't have multi-factor sign-in on every account, do that before you buy anything from us. It costs less and protects more.

Ready to set it up properly? [Pick one of three](/defender-sentinel/get-started/).
