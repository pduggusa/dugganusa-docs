---
title: Trust and proof
description: Why DugganUSA is cheap to trust. We are a feed, so your logs and cases never come to us and card payments never touch our systems. Every security control we run, the date its record starts, and the receipt you can ask for. No SOC 2 report today, and we say so. Read from our evidence records on 2026-12-12.
sidebar:
  order: 7.5
---

## We are a feed. Your data never comes to us.

You pull our intelligence into your Microsoft tenant. We never need access to your network, your logs or your
cases. That keeps two things small: what of yours we have to protect, and what an attacker could steal from us.

| About you | Where it lives |
|---|---|
| **Account email, API key record, usage** | Our Azure tenant. Per call we also log the time, path, user agent and a daily-rotating fingerprint of the calling address. Every byte, per component, is on [What we give, what we take](/defender-sentinel/data-sovereignty/). |
| **Payment card data** | **Never on our systems.** You pay through Stripe-hosted checkout, or on your Microsoft invoice through Azure Marketplace. |
| **Your logs, alerts, cases, files** | **Never sent to us.** Our playbooks run in your tenant. They do send us the one address, domain or file hash being looked up, because that is how a lookup works. [The full list](/defender-sentinel/data-sovereignty/). |

## Here's proof

Built in from the start, on a written risk assessment. The date is when each record starts; the receipt is what
we can show you, a partner or an auditor. Ask for any of them by name at sales@dugganusa.com.

| Control | Running since | Receipt |
|---|---|---|
| Secrets in Azure Key Vault | 2025-09-30 | In use since that date. Not every app secret was in it until 2026-12-04, when we checked them all and moved the rest |
| Automated rules gate on every commit | 2025-10-13 | Judge Dredd checks each commit against our rules before it lands |
| Human approval for every production deploy | 2025-10-24 | Written rule: no deploy without a named human saying yes. Since 2026-10-21 each yes is also a signed approval record (1,251 so far) |
| Standard CI/CD pipeline | 2025-10-27 | Our security site deploys only through GitHub Actions: code scanning (Semgrep), secret scanning (gitleaks) and the rules gate, then deploy |
| Software bill of materials | 2025-11-29 | CycloneDX SBOM of the main service, regenerated over time |
| Risk assessment and security policies | 2025-12-06 | Annual risk assessment, system security plan, incident response plan with tabletop scenarios, key management standard |
| Quarterly access reviews | 2026-03-12 | Reviews for Q1, Q2 and Q3 2026 plus an attestation addendum |
| Rollback drill | 2026-05-16 | Live production rollback, timed step by step |
| Every feed write read back | 2026-07-16 | A record counts as ingested only after it is read back by its key |
| Published corrections | 2026-07-19 | When we get a claim wrong we say so in public, in place, with the evidence |
| Every deploy recorded | 2026-10-12 | The main service ships through a scripted, gated cutover: 437 deploys in the ledger, 419 succeeded, 11 failed, 7 rolled back (a 4.1% change failure rate) |
| MFA coverage verified | 2026-10-12 | Coverage check of every account; the last gap closed that day |
| Signed commits | 2026-10-13 | 1,301 cryptographically signed commits |
| Backup restore drill | 2026-10-13 | Production data disk restored to an isolated machine: 76 indexes, 28.6M documents, counts matched production; PASS |
| CSA STAR Level 1 | 2026-12-04 | Public listing in the [Cloud Security Alliance registry](https://cloudsecurityalliance.org/star/registry/dugganusa-llc) (a self-assessment: CAIQ v4.1, plus STAR for AI Level 1) |

Evidence library: 2,302 files of dated records (2026-12-12). Counts on this page were read that day; we update
them when we change the page.

## SOC 2: not yet

We have **no SOC 2 report** today and we do not claim one. CSA STAR Level 1 is a self-assessment, not an audit.

Because we are a feed, the audit boundary is small: the feed service, its change control, backups and access.
When a customer needs a report, the controls above already have a running record an auditor can test over a
past period, so it will not start from zero.

## If something here is wrong

Tell us at sales@dugganusa.com. We will correct this page, date the correction, and say what changed.
Confidence in anything we publish is capped at 95, because nothing is 100%.
