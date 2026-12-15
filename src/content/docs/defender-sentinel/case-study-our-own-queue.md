---
title: "Case study: a Microsoft Sentinel case we couldn't read, fixed the same night"
description: Our own Defender portal showed a DUSA case that made no sense to the person working the queue. What was wrong, what we shipped in two releases before the next daily run, and what it changes for you.
sidebar:
  order: 9
  label: "Case study: our own queue"
---

We run DUSA for Microsoft Defender on our own tenant, and we work our own queue. On 2026-12-13 the queue showed this:

> **DUSA: repeating case pattern on DUSA-fam:source_exposure**

The person working the queue, our owner, could not tell what it meant or what to do. A case that needs a decoder is a broken case, so we treated it as a bug in our product, not in the reader.

## What was wrong

Five things, all ours:

1. **The case numbers pointed at the wrong cases.** The rule listed Sentinel's internal incident number. The Defender portal shows a different number for the same case. Case 95 listed "#95" as one of its members, so it looked like it listed itself. Across our own enriched cases, 17 of 20 showed a number that belonged to a different case in the portal.
2. **A behaviour was shown as a family.** `source_exposure` is the name of one of our edge canaries (scanners probing for exposed `.git` and `.env` files). It describes what a scanner tried, not who it is, and it should never have grouped cases.
3. **One event raised four cases.** The rule opened one pattern case per shared network, so a single blocked exploit attempt produced four cases in the queue.
4. **The text led with a one-liner.** "A familiar name." came first and what to do came last.
5. **A case that needed no decision sat in the queue as New.**

## What we shipped

Both releases went out before the rule's next daily run. Each query was run against our own live workspace before it shipped (one had no matching events that night, so it was checked for syntax only). Templates, history and changelog are public in [dugganusa-sentinel](https://github.com/pduggusa/dugganusa-sentinel/blob/main/CHANGELOG.md).

- **1.16.1:** case numbers are the ones the Defender portal shows. The text reads in working order: what to do, the cases, what they share in plain words ("the network 45.138.12.0/24"), what your team decided last time, then why it matters. One case per set of cases, not one per key. Edge canary behaviours are never families. A new option, `CloseOnCreate` (on by default), closes each pattern case the moment it is created: it records the pattern without sitting in your queue, and it never closes or changes the cases it lists.
- **1.16.2:** the enrich playbook's "we've seen this before" comment uses portal case numbers too, pattern case titles are in plain words ("repeating case pattern on the network 45.138.12.0/24 (4 cases, information only)"), and the case for an address also seen at the website edge opens with what to do first.

Before deploying, an Azure what-if preview showed exactly what would change and nothing else. After deploying, we read the playbooks back to confirm the new text was live.

## What the queue looked like after

Eight open cases, all closed with a note in the time it takes to read them. The decisions were already there: earlier cases from the same networks had been closed with notes like "real scanner, stopped at the website edge, no action beyond the block". The pattern case put those notes in front of us, and each new close points back to the case it followed. That is the job the enrich playbook and the pattern rule exist to do: "we have seen this before, this is what we did last time."

One more catch, which proves the point: closing those cases, we first quoted "case 71" from an old note. Old notes were written with the internal number. In the portal that case is 67. We corrected the note. The bug we fixed that night had already been shaping how people wrote their notes.

## How we keep it fixed

Fixing the template is half of it. A check in our own verification suite now reads the public templates and fails if case text shows Sentinel's internal number, or if the pattern rule stops excluding its own cases. It flags a drift if a case opens with a one-liner before the action. Tested against the old templates, it catches both bugs.

## What it changes for you

- Redeploy the repeating case pattern rule and the enrich playbook from the current release. Pattern cases then arrive closed, readable, one per event, numbered the way your portal numbers them. Set `CloseOnCreate` to false if you want them open.
- If something DUSA puts in your queue does not make sense to the person working it, tell support@dugganusa.com. We treat that as a bug, and this page is what that looks like.

We are a two-person shop. The point of this page is not that we got it right first time. We didn't. The point is how short the distance is between "this case makes no sense" and a tested, shipped fix you can deploy.
