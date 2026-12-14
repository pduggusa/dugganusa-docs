---
title: Rate limits
description: Daily query quotas per plan, per-minute limits, and the headers that report them.
sidebar:
  order: 3
---

## Daily quota

Each keyed request to the feed, search or enrichment counts as one query against your key's daily quota. Quotas reset at midnight UTC.

| Plan | Queries per day | Max results per search |
|---|---|---|
| Free | 10 | 20 |
| Pro | 2,000 | 500 |
| Enterprise | 50,000 | 1,000 |

Prices and current plan details: [analytics.dugganusa.com/pricing](https://analytics.dugganusa.com/pricing). The live values are also at `GET /api/v1/billing/prices`.

Feed pulls have their own allowance: 24 a day per TAXII collection or CSV file on every plan, and paging through one TAXII poll is free (before 2026-12-06 pulls counted as queries). A free key can poll hourly; past 24 pulls a day on one lane it gets HTTP 429. On Pro and Enterprise, pulls past 24 draw from the query allowance.

## Headers

Keyed responses carry:

| Header | Meaning |
|---|---|
| `X-RateLimit-Limit` | Your daily quota |
| `X-RateLimit-Remaining` | Queries left today |
| `X-RateLimit-Reset` | When the quota resets, in Unix seconds |

Over quota returns `429` with the same headers. Check where you stand without spending a query: `GET /api/v1/api-keys/usage`.

## Per-minute limits

Some routes also limit by client IP, independent of your quota:

| Route | Limit |
|---|---|
| `/api/v1/search` | 100 per minute |
| `/api/v1/search/hybrid`, `/api/v1/search/nl` | 20 per minute |
| Account registration | 3 per hour |

## MCP servers

MCP tool calls do not use your daily API quota. Jeevesus limits `tools/call` on its own; listing tools and the handshake are free. Calls with a key are counted per key, calls without one per client address. Daily allowances reset at 00:00 UTC.

| Caller | Per minute | Per day |
|---|---|---|
| No key | 10 | 25 |
| Claude.ai connector, no key | 30 | 500 (per Anthropic egress address, while per-user sign-in is built) |
| Free key | 60 | 100 |
| Pro key | 400 | 10,000 |
| Enterprise key | 2,000 | 100,000 |

When the daily allowance is used up, `tools/call` answers HTTP `200` with a tool result marked `isError: true` whose text says how to continue: register a free key, or upgrade to [Pro](https://analytics.dugganusa.com/pricing). Your agent shows that text to you. The per-minute cap still answers `429`.

Corrected 2026-12-14: feed pulls are 24 a day per lane on every plan and no longer count against the Free 10-query allowance (live values: GET /api/v1/billing/prices).
