---
title: Already a customer? Use the key you have
description: You do not need to buy anything again to use DugganUSA in Microsoft Sentinel. One key, kept in your own Key Vault, works for the feed, the playbooks and Defender, on any plan and however you bought it.
sidebar:
  order: 6
---

**The Sentinel solution is free to install, and it is not a second purchase.** It needs one thing: a DugganUSA API key. The key you already have works.

| You have | What to do |
|---|---|
| A **free** key | Use it. The feed, the rules, the hunting queries and the workbook all work on Free |
| **Pro or Enterprise, bought on Microsoft Marketplace** | Use the key you were shown when you activated. Do not buy again |
| **Pro or Enterprise, paid by card or invoice** | Use the same key. Do not buy again on Marketplace |
| **No key yet** | [Get a free one](https://analytics.dugganusa.com/stix/register?utm_source=docs&utm_medium=already-a-customer&utm_campaign=defender). You can upgrade later |

Your plan belongs to the key, not to the way you installed. [What each plan includes](/defender-sentinel/plans/).

## Keep the key in your own Key Vault

Put the key in one place and let everything read it from there. Do not keep it in a chat, a ticket, a script or a saved parameters file.

1. In the Azure portal, open a Key Vault in the **same resource group as your Sentinel workspace**. It should use **Azure role-based access control**.
2. Open **Objects > Secrets > Generate/Import**. Name the secret `dugganusa-api-key` and save your key as the value.
3. When you deploy a DUSA playbook, give it the vault's name and leave the key field empty. The playbook reads the secret with its own Azure identity each time it runs.

**The feed connection is different.** Microsoft's TAXII connector keeps its own copy of the key inside Sentinel and cannot read a Key Vault while it runs. Today you enter the key once, in a masked field, when you connect.

## If you were given a new key

Buying on Microsoft Marketplace upgrades your existing key when Microsoft confirms that your sign-in email is the one your key is registered to. Otherwise you get a new key, shown once. **Your old key keeps working, so nothing stops.** To move over:

1. **Playbooks:** in the Key Vault, open the `dugganusa-api-key` secret and select **New version**. Save the new key there. The playbooks use it from their next run.
2. **The feed:** on the **Threat Intelligence - TAXII** connector page, delete the DugganUSA entry, then [connect again](/siem/sentinel/) with the new key. Indicators you already have stay in your workspace.
3. **Anything else** that used the old key, such as a Defender sync script or a firewall list: change it there too.
4. Then email butterbot@dugganusa.com to have the old key switched off. Never put a key in the email.

## If you already used Deploy to Azure

You are connected. You can also install [our Sentinel solution](/siem/sentinel-content-hub/), live in Microsoft Marketplace since December 17, 2026, for the rules, hunting queries and workbook. Do not make a second feed connection: Sentinel allows one, and refuses another with a message about two connectors with the same kind and context ID. That message means you are already connected and nothing changed.

## Service providers

One Enterprise key covers your own stack and every client you manage. Keep a copy of the secret in each client's own Key Vault, so a client's playbooks never reach into another client's tenant.
