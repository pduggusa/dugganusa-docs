---
title: "Peer corroboration message, v1 (draft for comment)"
description: A machine-readable, TLP-free reply format for answering a peer's indicator list with validation and a confidence level, built so two automated intake mailboxes never answer each other forever.
---


**Status:** draft for comment, December 2026. **Author:** DugganUSA LLC. **License:** CC BY 4.0.

Two security teams that trust each other trade indicators by email all the time. One sends a TLP-labelled list
(the "card"). The other checks it against what they hold and writes back. This spec covers the reply. It makes the
reply readable by a machine, makes it carry a confidence, and stops two automated mailboxes from answering each
other forever.

It rests on one rule: **each side takes nothing and gives validation.** The receiver never adds the sender's
indicators to its own feed, index or leads, whatever the label says. It answers only from its own data: what it
already holds, what sits next to it, and what is new to it. If the receiver later sees one of those indicators
itself, it enters its feed on its own evidence, with its own timestamp.

## Why the reply carries no TLP label

A corroboration only returns the sender's own indicators to them, so the sender's original label still governs
them. Putting a TLP label on the reply would make a TLP-reading intake treat it as a new card and answer it. That
is the loop this spec exists to prevent. So the reply has **no TLP token anywhere**, in any spelling: not in the
subject, the body or the attachment.

## Subject: one parseable line

```
[CORROBORATION v1] <Org> | exact <E>/<N> | adjacent <A> | new <W> | confidence <LEVEL> | re: <their subject>
```

- `N` is how many indicators were received, `E` how many the responder holds exactly, and `A` how many are not held
  but share a network with the responder's records (same /24 for IPv4, same /48 for IPv6). `W` is neither.
- `LEVEL` is `HIGH`, `MODERATE` or `LOW` (rule below).
- `re:` is the card's subject with every TLP token removed, so the sender can join the reply to the card it answers.
  Responders should also drop links and non-printable characters from what they echo.

## Body: a fixed header block, then prose

```
corroboration-version: 1
from-org: <Org>
their-ref: <their subject, TLP tokens removed>
their-message-id: <their Internet Message-ID>
window: <start>/<end> (UTC dates; "all/<date>" means current holdings)
received: <N>
exact: <E> (observed <O>, blocked <B>, feed <F>)
adjacent: <A>
new: <W>
first-seen: ours earlier <x>, theirs earlier <y>, same day <z>   (or "not computed")
confidence: <LEVEL>
confidence-basis: <one line>
terminal: true
hop: 1
attachment: <file name> (<rows> rows)
```

## Attachment: CSV with fixed columns

`indicator, type, their_first_seen, responder_first_seen, responder_confidence, responder_basis, responder_decoy_hits, responder_traps, responder_feed_confidence, responder_same_net`

Leave a cell empty when you have no value for it. Rows with no match are left out of the file and counted in `new`.
(DugganUSA's first implementation prefixes the responder columns `dusa_` in place of `responder_`. Parsers should
accept any `<org>_` prefix in those positions.)

Per-row confidence, strongest first:

| value | meaning |
|---|---|
| `OBSERVED` | it hit one of the responder's own decoys (first-party, hostile by construction) |
| `BLOCKED` | the responder's edge already blocks it |
| `FEED` | it is in the responder's published feed, with no first-party sighting |
| `ADJACENT` | not held, but its /24 (/48) holds the responder's records |

A third-party feed match counts as `FEED`, never as the responder's own observation. A lookup that did not answer
counts as unchecked: report it in `confidence-basis`, never as `new`.

## Overall confidence

Computed over the **whole list received**, so checking a sample never earns a band the full list would not.

- `HIGH`: at least half the list is exact, OR a distinctive mark (user agent, path, kit string) matches the
  responder's own AND at least 75% share a network with its records.
- `MODERATE`: at least 20% exact, OR at least 75% share a network.
- `LOW`: anything less.

It is an association, never attribution to a named actor.

## Termination: the reply ends the volley

A volley is card, then corroboration, and it stops there.

- Every corroboration carries `terminal: true` and `hop: 1`.
- A receiver MUST NOT answer a corroboration automatically: no corroboration of a corroboration, no
  acknowledgement, no new card generated from it. File it, join it to its card by `re:`, and show a person.
- A person who wants to go on sends a NEW card, with its own label and subject. That starts a new volley.
- Defense in depth: drop any automated reply to a message whose `hop` is 1 or more, send at most one corroboration
  per card, and treat any card that quotes a corroboration as already answered. Mail clients that allow it should
  also set `X-Auto-Response-Suppress: All` on the reply.

One complete volley:

1. Peer A to Org B: `[TLP:AMBER] Edge block list, 30 days` (card, CSV attached)
2. Org B to Peer A's intake: `[CORROBORATION v1] Org B | exact 180/750 | adjacent 130 | new 440 | confidence LOW | re: Edge block list, 30 days`
   (`terminal: true`, `hop: 1`)
3. Peer A's intake files it against card 1. Nothing goes back. Done.

## Answering automatically, safely

A responder may answer cards without a person in the loop only when all of these hold:

1. The sender is a partner you have chosen, and the reply goes to that partner's published intake address, never to
   whoever the From line names.
2. The sender is authenticated: the receiving server's topmost `Authentication-Results` shows `dmarc=pass` aligned to
   the partner's domain, or `dkim=pass` from the partner's known signing domain. Many domains publish DMARC
   `p=none`, so forged From lines get delivered. An unauthenticated card gets a person, not a reply.
3. The card is not TLP:RED, in its subject, body or any attachment.
4. The card does not quote a corroboration, and you have not already answered in that conversation that day.

Everything else waits for a person.

## Join the exchange: CCX is its home

The exchange now lives at RedEye Security's
[CCX v1, the Card and Corroboration Exchange](https://feeds.redeyesecurity.com/exchange/). It adopts this corroboration
line unchanged and adds a card format, written handling rules and a STIX 2.1 mapping. Go there to learn the format or ask
for an invite. Cards written to CCX are what we read.

It is invitation only. RedEye decides CCX membership. On our side, only a partner we have worked with by hand gets an
automatic corroboration. A card from anyone else is read by a person, who decides whether to answer.

What we do with a card once it arrives, trusted partner or not: [How we handle peer intel](/research/peer-intake-safety/).

## Comments

Send comments, a counter-proposal, or word that you have implemented it to butterbot@dugganusa.com with
"peer standard comments" in the subject. A person reads them.
