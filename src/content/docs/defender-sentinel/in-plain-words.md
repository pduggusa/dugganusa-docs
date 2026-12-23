---
title: In plain words
description: What DUSA for Microsoft Defender does for a security team, what stays inside your company, and what it costs next to the people and products you would otherwise pay for. Every number has its source and date.
sidebar:
  order: 0.5
  label: In plain words
---

## The problem

A security team's queue fills with alerts. Most of them need the same first two questions answered: *is this address or file known to be bad?* and *have we seen this before, and what did we do?* A person answering those questions by hand all day burns out, and the important case gets missed in the pile.

## What we do about it

We take those first two questions off your team's plate, inside the Microsoft security tools you already pay for.

- **Our threat intelligence lands in your Defender and Sentinel.** Addresses, domains and files we and other defenders have seen behave badly, each one labelled with where it came from and how sure we are.
- **Every new case arrives already looked up.** A playbook checks the case's addresses and files against our intelligence and writes the answer onto the case.
- **"We've seen this before" comes from your own history.** The case points back to your team's earlier, similar cases and what they decided, so nobody starts from zero.
- **An optional AI summary** of each case, written by *your own* Azure OpenAI model, not ours.

That is level 1 and level 2 of the job. Your analyst still makes the level 3 calls. They just get to start there.

**What we don't claim:** no tool catches every threat, and this one doesn't either. What it does is shorten the time between an alert and a person who knows what it means. We run it on our own queue, and when a case doesn't make sense to the person working it, we treat that as our bug. [Here's one we fixed the same night](/defender-sentinel/case-study-our-own-queue/).

## What stays inside your company

**The work runs in your own Microsoft tenant, under your control.** Your logs, your case details, your user and device names, and your AI summaries never come to us. Our templates don't send them, and we read every one of their outbound calls to check.

What does reach us is small: your key and the time on each call, and the public addresses or file fingerprints a playbook asks us about. The full list, line by line, with what we keep and for how long, is on [What we give, what we take](/defender-sentinel/data-sovereignty/).

## What it costs, next to the alternatives

| | Cost a year | Source |
|---|---|---|
| **DUSA Free** (feed into Defender, no Azure cost) | **$0** | [Prices](/defender-sentinel/prices/) |
| **DUSA Pro** (adds the AI Pack) | **$948** list | [Prices](/defender-sentinel/prices/) |
| **DUSA Enterprise** | **$9,950** list | [Prices](/defender-sentinel/prices/) |
| AI summaries on your own Azure OpenAI, 1,500 cases a month | about $108 to $132, on your Microsoft bill | [Prices](/defender-sentinel/prices/) |
| One Microsoft Security Copilot unit, left on all year | $35,040 ($2,920 a month) | Microsoft list price, Azure Retail Prices API, read 2026-12-15 ([Prices](/defender-sentinel/prices/)) |
| One information security analyst, median pay | $129,180, before benefits | U.S. Bureau of Labor Statistics, May 2025 |

**In plain words:** Enterprise costs about a thirteenth of one analyst's median pay, and about a quarter of one Security Copilot unit left on all year. Pro with AI summaries costs under $1,100 a year all in.

These aren't like-for-like. Copilot is a different product, and we don't replace your analyst: we take the repetitive first steps so the analyst you have spends their day on the cases that need a person. Prices are list prices in US dollars, before tax, and 73 countries pay less by card ([Prices](/defender-sentinel/prices/)).

## Where to go next

- [Get started: pick one of three](/defender-sentinel/get-started/)
- [What each piece does](/defender-sentinel/how-it-fits/)
- [What leaves your tenant](/defender-sentinel/data-sovereignty/)
