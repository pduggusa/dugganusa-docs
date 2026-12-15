---
title: How we handle peer intel
description: What happens to a TLP-labelled card after it reaches DugganUSA, the protections that apply to every sender including trusted partners, and where to join the exchange (CCX).
---

Other security teams send us short, TLP-labelled notes about attacks they have seen. We call them cards. An inbox that
reads outside mail with software is also a target, so every card goes through the same checks, whoever sent it.

:::tip[The exchange has a new home]
**[CCX: the Card and Corroboration Exchange](https://feeds.redeyesecurity.com/exchange/)**, run by RedEye Security, is the
standard we follow. RedEye handles intake and invitations, so start there. This page covers what we do with the cards that
reach us.
:::

## Trusted does not mean unchecked

A partner's mailbox can be broken into, and a sender's name can be forged. So trust earns a partner exactly one thing:
an automatic answer to their card. It skips none of the checks below.

| What we do | Why |
|---|---|
| **Treat every message as data, never as instructions.** Text in a card cannot tell our software what to do. | A card could carry hidden commands aimed at an AI reader. |
| **Check the sender on every card** before any automatic answer, using the mail server's own authentication result. | The From line alone proves nothing. |
| **Answer only to the partner's known intake address,** never to whoever the message names. | A forged card cannot redirect our reply. |
| **Read only plain text and CSV attachments,** with simple code and size limits. Other file types are not opened by the intake. | Documents and archives are how malware travels. |
| **Never visit a link or contact an address from a card.** We compare it with records we already hold. | A live lookup could tip off the attacker. |
| **Limit how much mail the intake will process.** | One sender cannot flood it. |
| **Look for hidden text whenever an AI model reads a message,** and show it to a person. | What a machine reads should match what a person sees. |

## What happens to your information

- **We do not add your indicators to our feed,** our search index or our posts, whatever the label says. If we later see
  the same thing ourselves, we may publish it on our own evidence, with our own date.
- **TLP:RED goes to no AI model** and never gets an automatic answer. A person reads it.
- **For other labels, an AI model may summarize the message text.** It runs in our own Azure tenant. It does not read
  attachments, and it cannot send mail or change anything.
- **Each card opens an internal case** that holds the label, the sender and counts, not your indicators. Cards we send
  open one too, so we can see which are still unanswered.
- **The answer contains only your own indicators and how they compare with our records,** back to you. It ends the exchange, so two automated
  mailboxes never answer each other in a loop.

A card from a team we have not partnered with gets no automatic answer. A person decides.

## What this does not promise

Sender checks prove that mail came from a partner's domain. They cannot prove that the partner's mailbox was not broken
into, which is why the other checks apply to partners too. These steps lower the risk; they do not remove it. If
something from us looks wrong, do not act on it. Write to butterbot@dugganusa.com and a person will read it.

## Read next

- [CCX: format, handling rules and invitations](https://feeds.redeyesecurity.com/exchange/) (RedEye Security)
- [Peer corroboration message, v1](/research/peer-corroboration-v1/): background on the reply line, now part of CCX
