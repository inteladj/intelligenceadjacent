---
title: "Updating isn't enough: Ledger tells some Taproot users to move funds after a signing flaw"
date: 2026-12-12
slug: ledger-taproot-signing-flaw-dec-2026
summary: "Ledger says a flaw in a randomness function in its device operating system (Ledger OS) can let a private key be recovered once that key has signed enough transactions. It says Taproot Bitcoin accounts (addresses starting with bc1p) that sent bitcoin with a Ledger Bitcoin app older than version 2.6.0 may be at risk, along with seven other device apps. Ledger's steps are in order: update first, then move the funds, because signatures already on the blockchain stay public. The recovery phrase is not affected. Ledger says about 1 BTC has been found in transactions consistent with potential exploitation, and that the figure may change. Outside analysts report larger numbers that Ledger has not confirmed."
youtube: "https://youtu.be/FIi4pvCBwDc"
tags:
  - ledger
  - taproot
  - bitcoin
  - hardware-wallet
  - signing-flaw
  - randomness
cve: []
severity: High
status: confirmed by Ledger's own support pages and posts; drain totals and the cause of every reported loss not confirmed
episode: "IA-066"
pillar: Incidents and breaches
updated: 2026-12-15
draft: false
corrections:
  - date: 2026-12-12
    change: Page created for breaking Short IA-066.
    reason: Initial publication
  - date: 2026-12-15
    change: "Corrected the root cause. We wrote that the flaw was in a randomness function in Ledger's SDK, following Ledger's Dec 11, 2026 post on X. Ledger's Dec 15, 2026 technical report places it in the Ledger OS function cx_bn_rng(), and says the SDK used that function's output as the signature nonce. Updated the summary and added dated notes where the page said SDK. Also added a Dec 15, 2026 update: Ledger learned of the issue on Dec 10, 2026 at 19:00 UTC through its bug bounty, and its support page, updated 12/15/2026, now gives Nano S users a path (Bitcoin app 2.2.10, then move funds). Added timeline rows. Earlier text is otherwise unchanged."
    reason: "New information, re-verified against primary sources on Dec 15, 2026"
  - date: 2026-12-15
    change: "Added an Update Dec 15, 2026 entry under Broader context and lessons learned: Bitpanda's statement of Dec 14, 2026 (time of day not published) says that on Dec 12, 2026 a third party used the vulnerability in Ledger's Kaspa app, disclosed Dec 11, 2026, to move KAS from several affected wallets, including Bitpanda's. Bitpanda says the third party has publicly stated it moved the funds to protect them and will return them, and that Bitpanda's own systems and custody infrastructure were not breached and customer KAS balances remain fully credited. This answers the page's promise of a dated update if anyone said whether the seven other apps were involved. Added two timeline rows and source 18. Earlier text is unchanged."
    reason: "New information, re-verified against the primary source on Dec 15, 2026"
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against Ledger's own support pages and posts, the code changes it points to, the outside analysts who reported drained addresses, and the outlets that covered it. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** Ledger says a randomness function in its software development kit (SDK), the shared code its device apps use, made the one-time values used in some signatures slightly uneven. With enough signatures from the same key, that key can be recovered (sources 1, 6). (Update Dec 15, 2026: Ledger's technical report places the root cause in the Ledger OS function cx_bn_rng(), not in the SDK itself. See the corrections log.)
- **Status:** Ledger says its investigation is complete and fixes are available: Bitcoin app 2.6.0 and new Ledger OS versions. Its technical report is not out yet (sources 6, 14). Update Dec 15, 2026: Ledger published its technical report on Dec 15, 2026. See the Dec 15, 2026 update under Broader context and lessons learned.
- **Who:** Taproot Bitcoin accounts (addresses starting with bc1p) that sent bitcoin with a Ledger Bitcoin app older than version 2.6.0. Ledger also lists seven other device apps: Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi and Solar (sources 1, 6).
- **Exploited?** Ledger says about 1 BTC has been identified in transactions consistent with potential exploitation. That is not the same as confirmed theft of that amount, and the figure may change (source 5).
- **Do this now:** update first, then move the funds. Ledger's steps are in order, and updating alone does not protect an account that has already signed, because past signatures stay public on the blockchain (sources 1, 10).
- **Not affected:** your 24-word recovery phrase, Native SegWit (bc1q), SegWit (addresses starting with 3) and Legacy accounts, and Taproot accounts that have only received bitcoin (source 1).
- **Not confirmed:** how much was actually stolen. Ledger says about 1 BTC has been identified in transactions consistent with potential exploitation, and that this may change. Outside analysts report larger numbers that Ledger has not confirmed (sources 5, 8, 9, 10).
- **The contrast:** it is natural to think an update fixes a flaw. Here the update only protects new signatures. The old ones stay public, so Ledger tells affected users to move their funds after updating (sources 1, 10).

| 2.6.0 | 8 apps | About 1 BTC |
| --- | --- | --- |
| Bitcoin app version below which a sent-from Taproot account is at risk | The Bitcoin app plus seven other apps | Ledger's own figure, which it says may change |

## Am I affected?

**You may be if you hold bitcoin in a Taproot account on a Ledger and sent from it using a Bitcoin app older than 2.6.0.** Ledger says to treat the whole account as potentially at risk (sources 1, 2).

- **Check your account type:** in Ledger Wallet, open Accounts and look at the label next to each Bitcoin account. If none says Taproot, your Bitcoin accounts are not affected. All Taproot addresses start with bc1p (source 2).
- **If it is a Taproot account:** open it and look at the transactions. Only Received transactions means you are not affected, but update the Bitcoin app to 2.6.0 before you send from it. At least one Sent transaction made before you updated means you are affected. Swaps and sales count as sends. If you are not sure which app version you had at the time, treat it as affected (source 2).
- **If you have a Ledger Nano S:** any send counts, because version 2.6.0 is not available for the Nano S (source 2). (Update Dec 15, 2026: Ledger's support page now gives Nano S users a path: update the Bitcoin app to version 2.2.10 first, then move funds. See the Dec 15, 2026 update under Broader context and lessons learned.)
- **If you use one of the seven other apps:** Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi or Solar. Ledger says to update, then move the funds if you signed many transactions from the same address (source 6).
- **If you use bc1q, SegWit or Legacy Bitcoin accounts only:** Ledger says they are not at risk from this flaw (source 1).

## What happened

Ledger posted its first Taproot update on Dec 11, 2026, about 11 hours after a Bitcoin developer, Robert Clarke, warned publicly that old Ledger Bitcoin app versions can expose the key of a Taproot address. Ledger then said, in a second post, that about 1 BTC had been identified in transactions consistent with potential exploitation, and that its investigation was ongoing (sources 4, 5, 7).

Later the same day Ledger said its investigation was complete. It named the root cause as a randomness function in the SDK, said the same defect affects seven more device apps, and published fixed Ledger OS versions (source 6).

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Oct 8, 2026, 14:56 | A code change that makes Taproot signing use message-based randomness is opened on the Bitcoin app (PR #574). | GitHub |
| Oct 19, 2026, 07:06 | PR #574 is merged. | GitHub |
| Nov 12, 2026 | Time of day not published. Bitcoin app 2.6.0 is dated; its changelog does not mention the signing change. | Ledger changelog |
| Dec 1, 2026, 15:38 | The first of 22 Taproot addresses that Bitquery counts as emptied in a first wave. | Bitquery |
| Dec 10, 2026, 19:00 | Ledger says its security team receives a bug bounty report describing the Taproot key-recovery issue. | Ledger technical report |
| Dec 10, 2026, 22:32 | Robert Clarke warns publicly that old Ledger Taproot addresses can be emptied. | Robert Clarke on X |
| Dec 11, 2026, 05:14 | Galaxy Research reports 22 emptied Taproot addresses, 1.1 BTC, and a 1,211 BTC upper limit. | Galaxy Research |
| Dec 11, 2026, 09:40 | Ledger confirms the Taproot issue and tells affected users to update, then move funds. | Ledger on X |
| Dec 11, 2026, 10:00 | Ledger says the Bitcoin app with synthetic nonces is also released for Nano S. | Ledger technical report |
| Dec 11, 2026, 11:43 | Ledger says about 1 BTC is consistent with potential exploitation, and that this may change. | Ledger on X |
| Dec 11, 2026, 16:55 | Ledger says the investigation is complete, names the SDK randomness cause and seven more apps. | Ledger on X |
| Dec 11, 2026, 17:21 | Galaxy Research updates its count to 25 sweeps and 5.67 BTC. | Galaxy Research |
| Dec 12, 2026, 09:17 | Ledger: "The technical investigation is complete, and fixes are available." | Ledger on X |
| Dec 12, 2026 | Time of day not published. Bitquery reports 22 plus 422 emptied Taproot addresses; the count is not final. | Bitquery |
| Dec 15, 2026 | Time of day not published. Ledger publishes its technical report; its support page gives Nano S users a path. | Ledger technical report; Ledger support page |
| Dec 12, 2026 | Time of day not published. A third party uses the Ledger Kaspa app flaw to move KAS from several wallets, Bitpanda says. | Bitpanda |
| Dec 14, 2026 | Time of day not published. Bitpanda posts its statement on the unauthorised transfer from a Bitpanda Kaspa wallet. | Bitpanda |

**What people assume versus what the record says.**

- **Assumed:** a flaw in a hardware wallet is fixed by installing the update.
- **Ledger's guidance:** the update protects signatures made from then on. Signatures already on the blockchain are public, so an account that has already signed enough stays at risk. That is why Ledger's steps end with moving the funds, to a key those signatures do not expose (sources 1, 10).

**Recheck, Dec 12, 2026, about 14:20 UTC.** The support page still reads "Last updated: 12/11/2026" and still says to move funds "today." Several Ledger replies on Dec 12 between 10:37 and 10:49 UTC use the wording "as soon as practicable" instead. The steps themselves are the same (sources 1, 15).

## Scope and impact

This table keeps what Ledger says apart from what is not known.

| Item | State | Who says so |
| --- | --- | --- |
| Flaw | A randomness function in Ledger's SDK produced slightly uneven one-time values for some signature schemes | Ledger |
| Cause is the chip | No. The Secure Element's hardware random number generator is not the cause; the issue is in how its output was converted into the required range | Ledger |
| Bitcoin accounts at risk | Taproot (bc1p) accounts that sent bitcoin with a Bitcoin app older than 2.6.0 | Ledger |
| Other apps affected | Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi, Solar | Ledger |
| Not at risk | Recovery phrase; Native SegWit, SegWit and Legacy accounts; Taproot accounts that only received bitcoin | Ledger |
| Number of signatures that is "enough" | Not given by Ledger. Galaxy Research says exposure appears to take about 55 signed inputs from one address | Galaxy Research |
| Ledger's loss figure | About 1 BTC "consistent with potential exploitation," which "may evolve" | Ledger |
| Outside counts | Galaxy Research: 25 sweeps, 5.67 BTC. Bitquery: 22 plus 422 emptied Taproot addresses. Neither is confirmed by Ledger, and the counts may overlap | Galaxy Research, Bitquery |
| Whether any loss involved the seven other apps | Not stated | Not stated |
| Whether every drained address was a Ledger | Not shown; the blockchain does not show which device signed | Bitquery, Galaxy Research |
| Attacker | Nobody has named one, and we do not guess | Not stated |
| Technical report | Ledger says one will follow; Robert Clarke says he will publish a write-up; neither is out as of Dec 12, 2026 | Ledger, Robert Clarke |

## Technical breakdown

Some signature schemes need a fresh random value for every signature. If those values are even slightly uneven, each signature leaks a small hint about the key. One hint is useless. Many hints from the same key can be combined to recover it. Ledger says that is the case here: "The bias is small but with enough signatures from the same key, it can be exploited to recover that key" (source 6).

Ledger places the fault in how its SDK converted the hardware random number generator's output into values in the required range, not in the generator itself. The same defect is why seven more device apps are on the list (source 6). (Update Dec 15, 2026: Ledger's technical report names the Ledger OS function cx_bn_rng() as the place of the fault. See the corrections log.)

**The Bitcoin app fix.** A code change opened on Oct 8, 2026 and merged on Oct 19, 2026 made the Bitcoin app compute the one-time value for Taproot signatures from the message and extra randomness, as the Bitcoin signature standard BIP-340 recommends, instead of relying only on the device's random number source. It also verifies each signature after signing. Version 2.6.0 contains the change and is dated Nov 12, 2026. The changelog does not mention it (sources 12, 13).

**What Ledger said about November.** Ledger told Cointelegraph that version 2.6.0 "was a general security hardening, rather than a response to any potential exploit," and that it also closed this avenue. It did not answer questions about when it first knew of the weakness or whether it told users in November to move funds (source 11).

**Why updating is not enough.** An update changes how new signatures are made. Past signatures remain on the public blockchain, so a key that could be worked out from them stays at risk after the fix. Moving the funds puts them under a key those signatures do not expose (sources 1, 10).

| Item | Detail |
| --- | --- |
| Fixed Bitcoin app version | 2.6.0 (changelog date Nov 12, 2026) |
| Fixed Ledger OS versions | Stax 1.11.2, Flex 1.7.2, Nano Gen5 1.2.2, Nano X 2.8.2, Nano S Plus 1.7.2; Nano S: updated apps on Ledger OS 2.1.0 |
| Not the cause | The Secure Element's hardware random number generator |

**No exploit details here.** This page does not describe how to recover a key, and neither does Ledger.

## Detection and indicators

There are no network indicators for this issue. The useful checks are about your own accounts:

- **Check the account type and send history** as described in "Am I affected?" (source 2).
- **Look at the account on a block explorer.** A Taproot address that was emptied in one transaction to a new address you do not recognize, while other addresses from the same recovery phrase kept their balances, matches the pattern Robert Clarke described (source 7). The blockchain cannot prove who signed or whether it was a theft (source 10).
- **Report a loss** to Ledger Support through its official Help Center, and to local law enforcement. Include the transaction hashes and the receiving address (source 16).

> Official updates come from Ledger's support site and Ledger's own accounts. Install updates only through Ledger Wallet. Ledger says it will never DM you, call you, send an update link, or ask for your 24 words. If someone does, it is a scam (source 4).

## Protect yourself roadmap

### Individuals and families

1. Check whether you have a Taproot account, and whether it sent bitcoin with an app older than 2.6.0 (source 2).
2. If it did, update the Bitcoin app to 2.6.0 in Ledger Wallet first. Install a Ledger OS update first if one is needed to reach that version (source 1).
3. Only then move the funds. Ledger recommends a new 24-word recovery phrase created on the updated device. At minimum, move them to a different Bitcoin account or a bc1q address. Moving them to the next address in the same Taproot account is not enough (source 1).
4. Check the destination address on the device screen (source 1).
5. If you have a Nano S, move your Taproot funds now to a Native SegWit (bc1q) account, with a fee high enough to confirm quickly, and do not use Taproot on that account again (source 1). (Update Dec 15, 2026: Ledger's support page now says Nano S users should first update the Bitcoin app to version 2.2.10, then move funds.)
6. If you hold Ordinals, inscriptions or Runes, first move them to a new recovery phrase with an Ordinals-aware wallet (Ledger names Xverse), then move the remaining bitcoin. Ledger says this keeps them from being lost permanently (source 1).
7. Avoid reusing Bitcoin addresses. Reuse puts more signatures on one key (source 1).
8. Ignore anyone who contacts you offering to recover funds. Ledger says not to engage accounts claiming to be Ledger staff (source 17).

### Small business

1. List every device and account that holds company bitcoin, and check each Taproot account the same way.
2. Do the move in two steps and test with a small amount first.
3. If you use a Taproot multisig setup with a Ledger signer, note that a third-party assessment says some such setups may be at risk. Ledger has not addressed this, so treat it as unconfirmed and ask your wallet vendor (source 18).

### Enterprise

1. **Inventory:** find hardware-wallet keys and Taproot addresses in treasury, custody and test environments.
2. **Rotate:** plan a move to fresh keys for any Taproot address that signed with an older app, and check the destination on the device screen.
3. **Do not wait for the report:** Ledger's move instruction applies whatever the signature count, and its technical report is not out yet (sources 1, 6).
4. **Watch for follow-on scams:** impersonators are already offering recovery help (source 17).

### What not to panic about

- **"My recovery phrase is exposed."** Ledger says it is not, and that the randomness used to create it is not affected (source 6).
- **"All my Bitcoin accounts are at risk."** Ledger says bc1q, SegWit and Legacy accounts, and Taproot accounts that only received bitcoin, are not at risk (source 1).
- **"Ledger was hacked."** Ledger has not said its systems were breached. It describes a flaw in its software kit (sources 1, 6).
- **"It is the same as the October reseller device."** No. The October issue was a hardware implant in devices from one reseller. This is a software flaw on genuine devices. Ledger lists the earlier issue separately (sources 3, 19).
- **"Hundreds of BTC have been stolen."** Ledger says about 1 BTC so far, and that this may change. Outside counts are larger and unconfirmed (sources 5, 8, 9, 10).

## Broader context and lessons learned

This is a case of a flaw that is fixed going forward but stays dangerous for what has already happened. A software update cannot remove signatures from a public ledger. That is why the guidance asks for a second step.

Outside analysts counted drained addresses before Ledger spoke. Galaxy Research counted 22 on Dec 11, 2026, then 25 with 5.67 BTC later the same day. Bitquery counted 22 first-wave addresses with 1.19 BTC, then 422 more after the public warning, and says 310 by a stricter test. The counts use different methods and may overlap, so they cannot be added. Both firms say the blockchain cannot show which device signed, and Bitquery says no owner of its first 22 addresses has confirmed a theft to it. The firms also published upper limits on the bitcoin at risk (1,211 BTC and 1,646 BTC), which count Taproot addresses of any brand (sources 8, 9, 10).

Open questions: when Ledger first knew, why the November changelog was silent, and how much was taken. We will add a dated update if Ledger changes its figure or steps, publishes its technical report, or says whether the seven other apps were involved in any theft.

> **Update Dec 15, 2026 (Ledger technical report and a path for Nano S users):** Ledger published "OS Randomness & Signatures: A Technical Report," dated 12/15/2026 ([Ledger technical report](https://www.ledger.com/blog-os-randomness-signatures-technical-report)).
>
> - **Root cause, and a correction.** Ledger places the fault in a Ledger OS function, cx_bn_rng(), which returns a random number between 1 and n-1. The report says the function drew 40 random bytes but loaded them into a 64-byte working number and left the other 24 bytes at zero, then reduced modulo n-1, which is divisible by 64 for the curve Bitcoin uses. The result was that the six lowest bits of every value were always 000001. Only apps using Schnorr signatures in random-nonce mode were affected, because the SDK used the output of this function directly as the signature nonce. Our earlier text, following Ledger's Dec 11, 2026 post on X, called the cause a randomness function in the SDK. See the corrections log.
> - **Timeline from the report.** Ledger says its security team received the report through its Bug Bounty Program on Dec 10, 2026 at 19:00 UTC (8:00 PM CET), and that the researcher shared his findings on X at 22:32 UTC. It says it found and fixed the root cause on Dec 11 and released Ledger OS with updated apps on all devices, including Nano S, at 16:55 UTC. It also says Bitcoin app 2.6.0 (Nov 12, 2026) was not a response to this issue: "It was an improvement to bring our implementation closer to the BIP340 recommendations, made before we knew about the bias."
> - **Affected apps.** Bitcoin Taproot (app 2.5.1 and earlier on all devices except Nano S, and 2.2.9 on Nano S), Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi and Solar. Not affected: Secret Recovery Phrases and the hardware random number generator.
> - **Nano S.** Ledger's support page, "Ledger security update: Bitcoin Taproot," now reads "Last updated: 12/15/2026" and gives Nano S users a path ([Ledger support page](https://support.ledger.com/article/Ledger-security-update-Bitcoin-Taproot)). Step 1: update the Ledger Bitcoin app to version 2.2.10, installing a Ledger OS update first if one is needed to get it. Step 2, only then, move Taproot funds. Ledger recommends moving them to a new 24-word Secret Recovery Phrase generated on a device running app 2.2.10. At minimum, move them to a different Bitcoin account or a bc1q address, because moving them to the next address in the same Taproot account is not enough. The technical report adds that Nano S users should update Ledger OS to version 2.1.0, reinstall their apps and migrate to a Native SegWit (bc1q) account.
>
> Earlier lines on this page that say version 2.6.0 is not available for the Nano S, or that the technical report is not out yet, describe the position on Dec 11 and Dec 12, 2026. The report does not give a loss total, and we do not add one.

> **Update Dec 15, 2026 (Bitpanda says a third party used the Kaspa app flaw):** Bitpanda posted "Information on an unauthorised transfer from a Bitpanda Kaspa wallet," dated Dec 14, 2026, with no time of day given ([Bitpanda statement](https://blog.bitpanda.com/en/information-on-an-unauthorised-transfer-from-a-bitpanda-kaspa-wallet); source 18).
>
> - **What Bitpanda says happened.** Bitpanda says that on Dec 12, 2026, Kaspa (KAS) held in a Bitpanda wallet was transferred without its authorization. It says Ledger disclosed a vulnerability in its Kaspa application on Dec 11, 2026 and released a fix, and that on Dec 12, 2026, a third party "used this vulnerability" to move KAS from several affected wallets, including Bitpanda's.
> - **What the third party says, as Bitpanda reports it.** Bitpanda says the third party has publicly stated that it moved the funds to protect them from attackers and that it will return them to their owners once ownership is verified. Bitpanda says it is in touch with the third party and working on the recovery.
> - **Bitpanda's own position.** Bitpanda says its systems and custody infrastructure were not breached, that customer KAS balances remain fully credited in their Bitpanda accounts and do not depend on the recovery, and that no other assets and no customer data are affected. The statement gives no amount moved.
> - **What this does and does not settle.** This page said it would add a dated update if anyone said whether the seven other apps were involved in any theft. Bitpanda says the Kaspa app flaw, one of those seven, was used to move KAS from several wallets, and it calls the transfer from its wallet unauthorised. It also reports the third party's claim that the funds were moved to protect them, so whether the moves were theft is not settled by this statement. Bitpanda speaks only about Kaspa, not the other six apps, and Ledger's own figure and steps are unchanged by it.

## Free tools, trainings, and runbooks

- [Ledger: Ledger security update: Bitcoin Taproot](https://support.ledger.com/article/Ledger-security-update-Bitcoin-Taproot). The ordered steps.
- [Ledger: Do I have a Taproot account? How to check.](https://support.ledger.com/article/Do-I-have-a-Taproot-account-How-to-check). The two-minute check.
- [Ledger: how to install, uninstall and update apps](https://support.ledger.com/article/4404382258961-zd). The update guide Ledger links from its first post.
- [Ledger: Ongoing Issues](https://support.ledger.com/article/15158192560157-zd). Ledger's list of open incidents.

## Sources

### Cited and authoritative

1. [Ledger support, "Ledger security update: Bitcoin Taproot" (last updated Dec 11, 2026)](https://support.ledger.com/article/Ledger-security-update-Bitcoin-Taproot). Used for: who is affected (Taproot bc1p accounts that sent with a Bitcoin app older than 2.6.0), who is not, the ordered steps for Nano S Plus, Nano X, Nano Gen5, Flex and Stax, the Nano S steps, the Ordinals, inscriptions and Runes steps, and the address-reuse tip.
2. [Ledger support, "Do I have a Taproot account? How to check." (last updated Dec 11, 2026)](https://support.ledger.com/article/Do-I-have-a-Taproot-account-How-to-check). Used for: the two-minute account check, swaps and sales counting as sends, treating an uncertain account as affected, the Nano S rule, and 2.6.0 becoming available in November 2026.
3. [Ledger support, "Ongoing Issues" (last updated Dec 11, 2026)](https://support.ledger.com/article/15158192560157-zd). Used for: the Taproot update listed as ongoing, created Dec 11, 2026, and the separate Oct 9, 2026 reseller entry.
4. [@Ledger on X, first Taproot security update (Dec 11, 2026, 09:40 UTC)](https://x.com/Ledger/status/2131323321278943706). Used for: Ledger's confirmation time, the steps, and the line that Ledger will never call, DM, or ask for the 24-word recovery phrase.
5. [@Ledger on X, interim update (Dec 11, 2026, 11:43 UTC)](https://x.com/Ledger/status/2131354207596744812). Used for: "approximately 1 BTC has been identified in transactions consistent with potential exploitation" and "this figure may evolve."
6. [@Ledger on X, "Investigation complete, fixes available" (Dec 11, 2026, 16:55 UTC)](https://x.com/Ledger/status/2131432810787283039). Used for: the SDK randomness root cause, the bias quote, the Secure Element generator not being the cause, the seven other apps, the fixed Ledger OS versions, the steps for those apps and their Nano S users, the promised technical report, and the recovery phrase not being affected.
7. [@robertjfclarke on X, original public warning (Dec 10, 2026, 22:32 UTC)](https://x.com/robertjfclarke/status/2131155113192329631). Used for: the first public warning time, his account of helping people whose Taproot addresses were emptied while other balances stayed, and that he sent details to Ledger's security team.
8. [@glxyresearch on X, thread (Dec 11, 2026, 05:14 UTC)](https://x.com/glxyresearch/status/2131256199534280881). Used for: 22 Taproot addresses emptied Dec 1-10, 1.1 BTC, 61 or more signed inputs each, and the 1,211 BTC and 52,000-address upper-limit estimate that covers any signer.
9. [@glxyresearch on X, update (Dec 11, 2026, 17:21 UTC)](https://x.com/glxyresearch/status/2131439309857169701). Used for: 25 sweeps and 5.67 BTC, including a Nov 24 sweep reported by its owner.
10. [Bitquery, "Ledger Taproot flaw: 444 Bitcoin wallets drained in two waves" (figures verified Dec 12, 2026)](https://bitquery.io/investigations/ledger-taproot-bitcoin-theft). Used for: the first-wave 22 addresses and 1.19 BTC with UTC times, the second wave of 422 (310 by a stricter test), the 1,646 BTC upper limit, why old signatures stay at risk, and its own limits (the blockchain cannot prove theft or show the device).
11. [Cointelegraph, "Ledger says Bitcoin Taproot flaw was patched in November" (Dec 11, 2026, updated 12:35 UTC)](https://cointelegraph.com/news/ledger-bitcoin-taproot-flaw-patched-november). Used for: Ledger's "general security hardening" statement, the unanswered questions about when Ledger knew, and the Dec 9 Ordinals community loss report.
12. [Ledger Bitcoin app changelog, version 2.6.0](https://github.com/LedgerHQ/app-bitcoin/blob/master/CHANGELOG.md). Used for: the version 2.6.0 date (12-11-2026, meaning Nov 12, 2026) and that it does not mention the signing change.
13. [Ledger Bitcoin app, pull request 574, "Improve BIP-340 conformance" (opened Oct 8, 2026; merged Oct 19, 2026)](https://github.com/LedgerHQ/app-bitcoin/pull/574). Used for: the nonce change to message plus auxiliary randomness, the added signature verification, and the dates.
14. [@Ledger on X, post of Dec 12, 2026, 09:17 UTC](https://x.com/Ledger/status/2131679951208251817). Used for: "The technical investigation is complete, and fixes are available."
15. [@Ledger on X, post of Dec 12, 2026, 10:49 UTC](https://x.com/Ledger/status/2131703037487915294). Used for: the "as soon as practicable" wording on Dec 12, 2026, and the repeated not-at-risk list.
16. [@Ledger on X, post of Dec 12, 2026, 11:00 UTC](https://x.com/Ledger/status/2131705769691136320). Used for: the loss-of-funds guidance, to contact Ledger's Help Center and report to local law enforcement with the transaction hashes and receiving address.
17. [@Ledger on X, post of Dec 12, 2026, 10:51 UTC](https://x.com/Ledger/status/2131703485733183641). Used for: Ledger telling people not to engage accounts claiming to be Ledger staff or offering recovery help.
18. [Bitpanda, "Information on an unauthorised transfer from a Bitpanda Kaspa wallet" (Dec 14, 2026, time of day not published)](https://blog.bitpanda.com/en/information-on-an-unauthorised-transfer-from-a-bitpanda-kaspa-wallet). Used for: the Update Dec 15, 2026: Bitpanda's account that on Dec 12, 2026 a third party used the vulnerability in Ledger's Kaspa app to move KAS from several affected wallets, including Bitpanda's, the third party's stated intent to protect and return the funds, and Bitpanda saying its systems and custody infrastructure were not breached and customer KAS balances remain fully credited.

### Research and inspiration

18. [21ideas incident log, Liana relays a multisig warning (Dec 12, 2026)](https://sec.21ideas.org/en/incidents/liana-2026-12-12-security-alert/). A third-party assessment that some Taproot multisig setups with Ledger signers may be at risk; not a Ledger statement.
19. [The Hacker News, "Ledger finds unauthorized hardware" (Oct 2026)](https://thehackernews.com/2026/10/ledger-finds-unauthorized-hardware.html). Background on the separate October reseller-device issue.
20. [The Hacker News, "Ledger Urges Affected Users to Move Funds as Signing Flaw Risks Private Keys in 8 Crypto Apps" (Dec 12, 2026)](https://thehackernews.com/2026/12/ledger-urges-affected-users-to-move.html). Full summary of Ledger's steps and the outside counts; cross-check.
21. [21ideas incident log, Ledger SDK randomness update (Dec 11, 2026)](https://sec.21ideas.org/en/incidents/ledger-2026-12-11-security-alert-upd2/). Cross-check of Ledger's second update text and the incident history.
22. [CryptoSlate, "Ledger Taproot warning for older Bitcoin apps"](https://cryptoslate.com/reusing-a-bc1p-bitcoin-taproot-address-on-an-older-ledger-could-put-the-whole-account-at-risk/). Coverage of address reuse and the at-risk accounts.
23. [Crypto Briefing, "Ledger Bitcoin app update changes how Taproot nonces are generated"](https://cryptobriefing.com/ledger-update-taproot-nonce-generation/). Background on the nonce change.
24. [TokenPost, "Ledger Patches SDK Randomness Flaw Affecting Seven Device Apps"](https://www.tokenpost.com/news/technology/73586). Cross-check of the seven apps.
25. [PANews, "Ledger Discloses SDK Randomness Vulnerability Affecting 7 Device Apps Including Kaspa, Fix Now Live"](https://panews.io/articles/01a267d6-244d-76b8-ae55-dd5fe3f6dd19). Cross-check of the seven apps and the fixed Ledger OS versions.
26. [The Block, "Ledger confirms flaw in older Bitcoin app versions, urges affected Taproot users to move funds today" (Dec 11, 2026)](https://www.theblock.co/news/business/2026-12-11-ledger-confirms-flaw-in-older-bitcoin-app-versions-urges-affected-taproot-users-to-move-funds-today-454711). Cross-check of Ledger's confirmation and steps.
27. [Cointelegraph, "Ledger Users Warned of Suspected Taproot Vulnerability"](https://cointelegraph.com/news/outdated-ledger-users-warned-of-possible-bitcoin-taproot-security-flaw). The early warning coverage.
28. [Ledger support, how to install, uninstall and update apps](https://support.ledger.com/article/4404382258961-zd). Linked from Ledger's first post; the update steps.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 12, 2026 | Page created for breaking Short IA-066. | Initial publication |
| Dec 15, 2026 | Corrected the root cause. We wrote that the flaw was in a randomness function in Ledger's SDK, following Ledger's Dec 11, 2026 post on X. Ledger's Dec 15, 2026 technical report places it in the Ledger OS function cx_bn_rng(), and says the SDK used that function's output as the signature nonce. Updated the summary and added dated notes where the page said SDK. Also added a Dec 15, 2026 update: Ledger learned of the issue on Dec 10, 2026 at 19:00 UTC through its bug bounty, and its support page, updated 12/15/2026, now gives Nano S users a path (Bitcoin app 2.2.10, then move funds). Added timeline rows. Earlier text is otherwise unchanged. | New information, re-verified against primary sources on Dec 15, 2026 |
| Dec 15, 2026 | Added an Update Dec 15, 2026 entry under Broader context and lessons learned: Bitpanda's statement of Dec 14, 2026 (time of day not published) says that on Dec 12, 2026 a third party used the vulnerability in Ledger's Kaspa app, disclosed Dec 11, 2026, to move KAS from several affected wallets, including Bitpanda's. Bitpanda says the third party has publicly stated it moved the funds to protect them and will return them, and that Bitpanda's own systems and custody infrastructure were not breached and customer KAS balances remain fully credited. This answers the page's promise of a dated update if anyone said whether the seven other apps were involved. Added two timeline rows and source 18. Earlier text is unchanged. | New information, re-verified against the primary source on Dec 15, 2026 |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-066. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with Ledger, Galaxy, Bitquery, Cointelegraph or any organization named here. Times on this page are UTC only. Update Dec 15, 2026: added a dated update on Bitpanda's statement of Dec 14, 2026 about a third party using the Ledger Kaspa app flaw, two timeline rows and source 18, checked against Bitpanda's statement on Dec 15, 2026. Update Dec 15, 2026: corrected the root cause from the SDK to the Ledger OS function cx_bn_rng() (see the corrections log) and added a dated update on Ledger's technical report and its Nano S path, checked against both pages on Dec 15, 2026. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is financial advice or exploit guidance.
