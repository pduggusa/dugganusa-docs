---
title: CSV blocklists
description: IP, domain, URL, hash and certificate indicators as CSV, for firewalls, proxies and scripts.
sidebar:
  order: 1
---

Plain CSV, one indicator per row, refreshed continuously. All lanes need a key. Base URL: `https://analytics.dugganusa.com`.

| Lane | Path |
|---|---|
| IPs and CIDR ranges | `/api/v1/stix-feed/ips.csv` |
| Domains | `/api/v1/stix-feed/domains.csv` |
| URLs | `/api/v1/stix-feed/urls.csv` |
| File hashes | `/api/v1/stix-feed/hashes.csv` |
| TLS certificates | `/api/v1/stix-feed/certs.csv` |
| Tor v3 onion services | `/api/v1/stix-feed/onions.csv` (also `onions.json`) |

```sh
curl -sS -H "Authorization: Bearer $DUGGANUSA_API_KEY" \
  "https://analytics.dugganusa.com/api/v1/stix-feed/ips.csv?min_confidence=80" -o dugganusa-ips.csv
```

## Parameters

| Parameter | Lanes | Default | Meaning |
|---|---|---|---|
| `days` | `ips.csv`, `domains.csv`, `certs.csv` | `7` | Only indicators seen in the last N days. `urls.csv` and `hashes.csv` use their own fixed windows |
| `limit` | all | the full lane | Return at most N rows |
| `min_confidence` | `ips.csv` | `50` | Drop rows scored below this |
| `origin` | `ips.csv` | off | `origin=1` adds an `origin` column: `actor-infra`, `shared-egress`, `unclassified` or `unknown` ([indicator labels](/reference/indicator-labels/)) |
| `labels` | `ips.csv`, `domains.csv`, `hashes.csv` | off | `labels=1` adds a `provenance` column as the last column: `observed`, `curated`, `feed`, `reference-only` or `unknown` ([indicator labels](/reference/indicator-labels/)) |

The domain, URL and hash lanes do not filter on confidence. Every row carries its score, so filter on that column if you need a floor there.

## Columns

```csv
ip,confidence,threat_type,source,first_seen
domain,confidence,threat_type,source,first_seen
url,confidence,threat_type,source,first_seen
hash,type,malware_family,confidence,first_seen,source
```

- **`confidence`** runs from 0 to 95. We cap at 95 on purpose: nothing is 100%.
- **`source`** names where the indicator came from. Third-party feeds we redistribute, such as ThreatFox or Spamhaus, keep their own name. `dugganusa-honeypot` and `edge-honeypot` are our own sensors.
- **`first_seen`** is when the indicator entered our index, not when the threat began.
- **`provenance`** (with `labels=1`) says how we know: `observed` is our own sensors, `curated` our own research, `feed` a public list we redistribute (named in `source`), `reference-only` a citation in public proof-of-concept code. `unknown` is never clean. Default output is unchanged, so existing parsers keep working.

## Onion lane

`onions.csv` lists every Tor v3 onion service we hold, one row per address. Each value is checked: 56 base32 characters plus `.onion`, version 3, valid checksum. Truncated, v2 and mistyped addresses are left out and counted in the `X-Onion-Rejected` header. URL and port forms are reduced to the address and merged.

```csv
onion,first_seen,last_seen,sources,max_confidence,malware_family,actor,threat_type,record_count
```

`days=N` (1 to 3650) keeps onions last seen in the past N days. Without it you get them all. `sources` lists every source, separated by `;`. Send the key as a Bearer header; `?api_key=` is refused on this lane. `domains.csv` is a 7-day DNS blocklist and only carries the onions seen that week.

## Choosing a confidence floor

`min_confidence` is your dial. 50 casts a wide net for logging and alerting. 80 is the floor our own Cloudflare Worker blocks at. Start with alerting on everything and blocking at 80, then tune to your false-positive tolerance.

## Caching and polling

Lanes are cached for a few minutes at our edge. Polling more than every 15 minutes gains nothing, and each pull counts against your [daily quota](/rate-limits/).
