---
title: Indicator labels
description: The open label set DugganUSA puts on every indicator - where it came from, how exact it is, whether blocking it hurts anyone else, and which date means what. Version 1.0, CC BY 4.0.
---

| Field | Value |
|---|---|
| **Version** | 1.0 (2026-12-13) |
| **Steward** | DugganUSA LLC |
| **License** | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) for this page and the label set. The feed data itself is not covered by this license. |
| **Canonical home** | https://docs.dugganusa.com/reference/indicator-labels/ |

## Why this exists

Most threat feeds give you one confidence number per indicator. Behind that number sit very different things: something the vendor saw itself, something copied from a public list, a range that happens to contain the address, and an address that only appeared in a proof-of-concept script. They all look the same, so the analyst cannot tell what they are trusting.

Other feeds tell you an address is bad. **These labels tell you how we know**, how exact the match is, and whether blocking it costs anyone else anything. They are what we print in every case we write into Microsoft Sentinel and Defender, and what our lookups return. We publish them openly so anyone can use the same words, including other vendors.

## The four questions

Every indicator answers four questions. Each has a small, closed set of answers, and each set has an explicit answer for "we don't know".

### 1. Where did it come from? (provenance)

| Label | Meaning |
|---|---|
| `observed` | Seen by DugganUSA sensors: our edge traps and our own scanning. |
| `curated` | DugganUSA research: an analyst read the primary source and entered the record. |
| `feed` | A public list we redistribute, named at its source. The credit belongs to whoever runs the list. |
| `reference-only` | Named in public proof-of-concept code or vendor research. A reference, **not a detection**. |
| `block-coverage` | A range we carry covers it. We hold no record of the exact indicator. |
| `adjacent-only` | Not held, but its /24 network or its registrable domain is. |
| `not-held` | We have no record. That is not the same as clean. |
| `unknown` | The lookup failed or was incomplete. **Never read it as clean.** |

When an indicator has records in several lanes, the strongest one is reported, in this order: `observed`, `curated`, `feed`, `reference-only`.

### 2. How exact is the match?

An **exact** match means we hold that address, domain, URL or hash. A **range** match (`block-coverage`) means we hold a CIDR block containing it. A blocking defender is protected either way, but a range is not a detection of the address, and we never describe it as one. The [enrichment](/search/enrichment/) response says which with `dugganusa_block_coverage`.

### 3. Does blocking it hurt anyone else? (origin)

Add `?origin=1` to a CSV feed pull to get this column ([CSV blocklists](/feed/csv-blocklists/)).

| Value | Meaning | What to do |
|---|---|---|
| `actor-infra` | A host the operator rented or compromised and controls. | Block it. Nobody else pays for that. |
| `shared-egress` | A doorway many unrelated people share: consumer VPN exits, mobile carrier NAT, Tor exits, Cloudflare WARP. | Don't block it. You deny everyone behind it while the attacker moves to the next exit. |
| `unclassified` | A real network we will not guess about. | Treat as unknown and use your own context. |
| `unknown` | The network could not be resolved. | Not a verdict. |

### 4. Which date means what? (two clocks)

An indicator carries two different times, and they must never be confused:

- **The source's date**: when the finder published it (a vendor report date, an advisory date) or when our own sensor saw it.
- **The ingest date**: when the record entered our index.

The ingest date is **never** a detection date. A record we imported from someone else's report the day after they published it was not "in our feed first". We only claim to have seen something early when the sighting is our own (`observed`) and its timestamp comes before the comparison, or when sources unrelated to the comparison corroborate it with earlier dates. Field names differ by surface: see [enrichment](/search/enrichment/) for that response's fields.

## Rules that go with the labels

1. **Credit stays attached.** Every `feed` and `reference-only` record names its source. We never relabel someone else's work as our observation.
2. **Machines assert, people attest.** Automation writes labels and tags onto your incidents (tag-only by default). It raises severity only where the traffic actually reached your estate. Closing a case and changing posture are human decisions.
3. **Corrections are appended, not erased.** A wrong post gets a dated correction note and the original stays readable. A withdrawn indicator is re-published to TAXII consumers as revoked (STIX 2.1, same id, `revoked: true`), so Sentinel marks it inactive instead of leaving a stale copy live.
4. **Unknown is a label, not a gap.** Every set above has an explicit "we don't know" answer. A growing share of `unknown` or `unclassified` tells us where our labeling is missing something; we watch that share.
5. **Nothing is 100%.** Confidence is capped at 95.

## Lineage

The ideas are not new; using them together on every row of a threat feed is the contribution. Provenance follows the W3C PROV distinction between who generated a record and who it is attributed to. The indicator format is STIX 2.1, including its revocation semantics. "Exact versus range" and "origin" come from mistakes we made and corrected in public. The way this page is published (versioned, append-only, openly licensed, citable) follows [the Weft Schema](https://weftgraph.org) by Cleansheet, our partner Paul Galjan's company, which did it first for healthcare.

## How to cite

> *DugganUSA Indicator Labels, version 1.0.* DugganUSA LLC, 2026. https://docs.dugganusa.com/reference/indicator-labels/
>
> Archived with DOI [10.5281/zenodo.25168510](https://doi.org/10.5281/zenodo.25168510) (this version) in [DugganUSA Threat Intelligence Research](https://github.com/pduggusa/dugganusa-research); the concept DOI [10.5281/zenodo.17810099](https://doi.org/10.5281/zenodo.17810099) always resolves to the latest release.

Versions are append-only: labels can be added and marked deprecated, never silently removed or redefined. Changes are listed in the [changelog](/changelog/).

*"DugganUSA" and "DUSA" are names used by DugganUSA LLC; trademark rights are reserved and are not licensed under CC BY 4.0.*
