---
title: Indicator labels
description: The open label set DugganUSA puts on every indicator - where it came from, how exact it is, whether blocking it hurts anyone else, and which date means what. Version 1.1, CC BY 4.0.
---

| Field | Value |
|---|---|
| **Version** | 1.1 (2026-12-13): machine-readable. The labels now travel on every TAXII indicator as a STIX 2.1 extension, with a JSON Schema. 1.0 (2026-12-13): the label set. |
| **Steward** | DugganUSA LLC |
| **License** | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) for this page and the label set. The feed data itself is not covered by this license. |
| **Canonical home** | https://docs.dugganusa.com/reference/indicator-labels/ |
| **Schema** | [indicator-labels-1.1.json](/schemas/indicator-labels-1.1.json) (JSON Schema 2020-12) |
| **STIX extension id** | `extension-definition--fcd19ca0-463f-48cd-850e-446e7431aa23` |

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

## How the labels travel (version 1.1)

The same lane decision runs behind every surface, so they cannot disagree: our lookups, the TAXII collection, the CSV blocklists and the cases our playbooks write.

**TAXII (Microsoft Sentinel, Defender, OpenCTI, MISP).** Every indicator carries a STIX 2.1 property extension under the id above. The collection also serves the `extension-definition` object itself, which points at the schema.

| Field | Values |
|---|---|
| `provenance` | `observed`, `curated`, `feed`, `reference-only`, `unknown` |
| `match` | `exact`, `range` |
| `origin` | addresses only: `actor-infra`, `shared-egress`, `unclassified`, `unknown` |
| `source` | the source we name for the record |
| `source_date` | clock one, only when the record carries it |
| `ingest_date` | clock two; never a detection date |

Each indicator also gets one plain label, `dusa-provenance:<lane>`, which Sentinel keeps as a tag.

The collection also serves a second definition, **DugganUSA record metadata** (`extension-definition--80e50ed2-2d87-428b-8785-7e793cbdf4ce`, a `toplevel-property-extension`). It declares the older `x_dugganusa_*` properties our objects have carried since before STIX 2.1 extensions existed. Nothing was removed, so nothing that reads them breaks.

**Checked by the standard's own tool.** A collection page shaped by the production code, with one indicator in each lane, passes the OASIS STIX 2.1 validator (`stix2-validator` 3.2.0) in `--strict` mode. The schema reference in the extension-definition carries the SHA-256 of the schema file. Version 1.1 of the schema never changes; a change ships as `indicator-labels-1.2.json`.

**Why an extension, and a tag as well.** We measured our own workspace on 2026-12-13: Sentinel's import keeps a STIX object's `extensions` but drops custom `x_` properties. Not one of ours survived. The extension is the structured form. The tag is a fallback that needs no JSON parsing, and it still works if a consumer drops extensions.

**No re-import burst.** Adding the labels does not re-send unchanged indicators. That would make every customer pay ingestion for a new field. New and changed indicators carry the labels at once; older ones gain them as they change. Until then, our hunting queries read them as `unlabelled`: unknown, never clean.

**CSV blocklists.** Add `?labels=1` to `ips.csv`, `domains.csv` or `hashes.csv` to get a `provenance` column. It combines with `?origin=1` on `ips.csv`. See [CSV blocklists](/feed/csv-blocklists/).

**Hunting in Sentinel and Defender.** Our hunting queries and Defender custom detections return `Provenance` and `Origin` columns and have two settings at the top: `lanes`, the lanes to keep, and `skip_shared_egress`. By default nothing is filtered. The lookup they use:

| Step | KQL |
|---|---|
| The extension | `Data.extensions["extension-definition--fcd19ca0-463f-48cd-850e-446e7431aa23"]` |
| The lane | `coalesce(tostring(<extension>.provenance), extract(@"dusa-provenance:([a-z-]+)", 1, tostring(Tags)), "unlabelled")` |

Validate a record against the schema with any JSON Schema 2020-12 validator.

## Rules that go with the labels

1. **Credit stays attached.** Every `feed` and `reference-only` record names its source. We never relabel someone else's work as our observation.
2. **Machines assert, people attest.** Automation writes labels and tags onto your incidents (tag-only by default). It raises severity only where the traffic actually reached your estate. Closing a case and changing posture are human decisions.
3. **Corrections are appended, not erased.** A wrong post gets a dated correction note and the original stays readable. A withdrawn indicator is re-published to TAXII consumers as revoked (STIX 2.1, same id, `revoked: true`), so Sentinel marks it inactive instead of leaving a stale copy live.
4. **Unknown is a label, not a gap.** Every set above has an explicit "we don't know" answer. A growing share of `unknown` or `unclassified` tells us where our labeling is missing something; we watch that share.
5. **Nothing is 100%.** Confidence is capped at 95.

## Lineage

The ideas are not new; using them together on every row of a threat feed is the contribution. Provenance follows the W3C PROV distinction between who generated a record and who it is attributed to. The indicator format is STIX 2.1, including its revocation semantics. "Exact versus range" and "origin" come from mistakes we made and corrected in public. The way this page is published (versioned, append-only, openly licensed, citable) follows [the Weft Schema](https://weftgraph.org) by Cleansheet, our partner Paul Galjan's company, which did it first for healthcare.

## How to cite

> *DugganUSA Indicator Labels, version 1.1.* DugganUSA LLC, 2026. https://docs.dugganusa.com/reference/indicator-labels/
>
> Archived with DOI [10.5281/zenodo.25168510](https://doi.org/10.5281/zenodo.25168510) (this version) in [DugganUSA Threat Intelligence Research](https://github.com/pduggusa/dugganusa-research); the concept DOI [10.5281/zenodo.17810099](https://doi.org/10.5281/zenodo.17810099) always resolves to the latest release.

Versions are append-only: labels can be added and marked deprecated, never silently removed or redefined. Changes are listed in the [changelog](/changelog/).

*"DugganUSA" and "DUSA" are names used by DugganUSA LLC; trademark rights are reserved and are not licensed under CC BY 4.0.*
