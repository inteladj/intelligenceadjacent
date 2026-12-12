---
title: "You approve the transfer, but a hidden Chrome extension sends the money elsewhere"
date: 2026-12-12
slug: walletlink-bank-transfer-extension-dec-2026
summary: "Cleafy, a fraud-prevention company, says a fraud kit it calls WalletLink installs a malicious Chrome extension that swaps the recipient, and sometimes the amount, of a bank transfer the victim starts, then rewrites later screens so the victim still sees their own details. The documented install route is a fake invoice email; a second route that uses a fake robot check is, in Cleafy's words, only a potential delivery vector. Cleafy counts 14 targeted banking apps in Italy and Germany, names no banks, and publishes no victim or loss numbers."
youtube: "https://youtu.be/TCMlVsctWsw"
tags:
  - walletlink
  - cleafy
  - chrome-extension
  - banking-fraud
  - man-in-the-browser
  - invoice-phishing
  - clickfix
cve: []
severity: Medium
status: described by Cleafy (Dec 10, 2026); victim and loss numbers not published; one install route documented, one only possible
episode: "IA-064"
pillar: Scams and fraud
updated: 2026-12-12
draft: false
corrections:
  - date: 2026-12-12
    change: Page created for breaking Short IA-064.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against the fraud-prevention company's own report, the earlier malware analysis it builds on, the outlets that summarized it, and vendor guidance on browser controls. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** Cleafy says a fraud kit it calls WalletLink installs a malicious Chrome extension on a victim's Windows computer. During a bank transfer the victim starts, the extension swaps in the attacker's recipient details, sometimes raises the amount, then rewrites later screens so the victim still sees their own details (sources 1, 3, 4).
- **Status:** Cleafy published the report on Dec 10, 2026 and says it has seen the kit since late August 2026. It counts 14 targeted banking apps in Italy and Germany and names no banks. It publishes no victim count and no loss figure (sources 1, 3).
- **How it gets in:** the documented route is a fake invoice email with an attachment that looks like a PDF but is a script. Cleafy also found a second route on the attackers' servers that uses a fake robot check (ClickFix). It calls that one a "potential delivery vector" and says it has not found a site hosting it (sources 1, 2).
- **Not in the store:** the extension does not come from the Chrome Web Store, so the store's review never applies (sources 1, 3, 9).
- **Do this now:** before you approve a transfer, check the payee and amount in your bank's own app. Never paste a command from a web page. If you find a Chrome extension named "Cloud" plus random characters that you did not add, removing it is not enough: Cleafy says to wipe the computer and reset passwords from a clean device (sources 1, 4).
- **The contrast:** it sounds like a hole in Chrome or a rogue store listing. Cleafy's report describes malware that installs the extension outside the store by changing browser policy settings, and it lists no CVE (sources 1, 9).

| 14 | 0 | 2 |
| --- | --- | --- |
| Banking apps Cleafy counts as targeted, in Italy and Germany | Victim or loss numbers published | Install routes described, only one of them documented in use |

## Am I affected?

**You are only at risk if all of these are true:** you use Chrome (Cleafy's text names Chrome; one table row also says Edge) on a Windows computer, malware got onto it, and you bank online with one of the 14 targeted apps. Cleafy does not say which banks those are (sources 1, 3).

- **If you bank in Italy or Germany on a Windows computer:** the story applies most. The invoice lures Cleafy and D3Lab describe are written in Italian. Cleafy describes no German lure, so how German targets are reached is not stated (sources 1, 2).
- **If you bank elsewhere:** nothing in the sources says the kit targets your bank today. Cleafy says its list of 14 is a snapshot, not a final count (sources 1, 3).
- **If you use a phone or a Mac:** both described install chains use Windows tools (Windows Script Host, PowerShell, the Run box). The sources do not say whether other systems are affected (source 1).
- **If you are not sure:** open `chrome://extensions` and look for any extension named "Cloud" followed by random characters that you did not add (sources 1, 4).

## What happened

Cleafy's threat intelligence team says that since late August 2026 it has identified a web-inject kit it tracks as WalletLink. Its report was published on Dec 10, 2026. Malwarebytes and The Hacker News summarized it on Dec 10 and Dec 11 (sources 1, 3, 4).

The kit works as a "man in the browser." A malicious extension runs inside Chrome and can read and change what the victim sees on the bank's real website. Cleafy says each injected module is built for one specific bank site (source 1).

The report describes two ways the extension gets installed. The first was documented in June 2026 by an Italian anti-fraud firm, D3Lab. The second Cleafy rebuilt from files it found on the attackers' own servers (sources 1, 2).

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Jun 22, 2026 | Time of day not published. D3Lab analyzes an invoice-lure email that installs a "Cloud" Chrome extension. | D3Lab |
| Not published | Cleafy says it first identified the WalletLink kit in "late August 2026." | Cleafy |
| Dec 10, 2026 | Time of day not published. Cleafy publishes its WalletLink report. | Cleafy |
| Dec 10, 2026 | Time of day not published. Malwarebytes publishes a summary with protection steps. | Malwarebytes |
| Dec 11, 2026 | Time of day not published. The Hacker News publishes a summary of the Cleafy report. | The Hacker News |
| Dec 12, 2026, 14:10 | Our check finds no Chrome Web Store listing for the extension ID D3Lab published. | Our check |
| Not published | Any victim count, loss figure, bank name, or attacker name. | Not stated |

**What people assume versus what the record says.**

- **Assumed:** a bad extension must have slipped into the Chrome Web Store, so Google can pull it and the problem ends there.
- **The report's account:** the extension is installed outside the store, by malware that edits Chrome's policy settings so the extension looks like an administrator-approved one. Cleafy says the store's review never applies (sources 1, 3).

## Scope and impact

This table keeps what the report says apart from what is not known.

| Item | State | Who says so |
| --- | --- | --- |
| Targeted banking apps | 14, "distributed between Italy and Germany," at the time of writing | Cleafy |
| Banks named | None; the split between the two countries is not given | Cleafy, The Hacker News |
| Customers covered | Personal and business banking, per The Hacker News | The Hacker News |
| What the kit does to a transfer | Swaps the recipient; may raise the amount within set ceilings | Cleafy |
| What the victim sees afterward | Later screens are masked so their own details show; Cleafy's technique table also lists "Rewrite balances & history" | Cleafy |
| Receipts | Download buttons are blocked and a fake error is shown | Cleafy |
| Install route 1 | Fake invoice email with a script disguised as a PDF; documented | Cleafy, D3Lab |
| Install route 2 | Fake robot check that tells you to paste a command; "potential delivery vector," no hosting site found | Cleafy |
| Which route is most used | Not stated; Cleafy suspects the email route "remains the main one" | Cleafy |
| In the Chrome Web Store | No; installed "bypassing the official Store review" | Cleafy |
| Victims, diverted transfers, money lost | No numbers published | Not stated |
| Attacker | A "threat actor or group of affiliates" is tracked; none is named, and we do not guess | Not stated |
| Whether it is still active after Dec 10 | Not stated | Not stated |

## Technical breakdown

Defensive mechanics only. This page does not describe how to build or run the kit.

The report describes several parts that work together:

| Part | What Cleafy says it does | Source |
| --- | --- | --- |
| Dropper | A script (invoice route) or a pasted command (fake-check route) that starts a hidden PowerShell process | 1, 2 |
| Browser policy changes | Adds the extension to Chrome's install allowlist and lists a local address as a trusted install source, so the extension looks admin-approved and installs without a normal prompt | 1, 2 |
| Extension | Named "Cloud" plus a random string; a background script talks to the attackers, steals cookies and tokens, and sends code to the bank page | 1 |
| Native messaging helper | A companion program that lets the extension run commands on Windows | 1, 2 |
| Bank injections | One module per bank site; modules swap the payee, mask later screens, block receipts, capture logins, or show fake screens | 1 |
| Live control | A channel that lets a human operator watch tabs and drive the session; Cleafy says the silent payee-swap modules do not use it | 1 |

Cleafy groups the injection modules into families:

- **Silent transfer swap:** swaps in the recipient, optionally raises the amount within ceilings, then masks later views. One variant carried the recipient hardcoded and a kill switch.
- **Swap plus login theft and second-factor tricks:** captures logins, coaxes the victim to reveal masked phone digits, and rewrites support phone numbers.
- **Operator-driven overlays:** fake wait, one-time-code, push and lock screens pushed by a human operator.
- **Config-driven harvesting:** credential scraping and keylogging steered by server settings.
- **Fully automatic swap:** drives a bank's transfer flow end to end without an operator.
- **Receipt blocking:** cancels the receipt and export buttons and shows a plausible error, so the record that would reveal the fraud is never saved.

**Why "fakes your balance" needs care.** The report's body text says the swap modules mask later views "so the victim sees their own data." The words "Rewrite balances & history" appear in Cleafy's technique table under data manipulation. The report does not walk through a balance rewrite in detail, so this page and the video say later screens are rewritten, "including balances and history," as the table lists it (source 1).

**Where sources differ.**

- **ClickFix:** Cleafy's introduction says the kit is "delivered via an obfuscated dropper hosted on ClickFix phishing pages." Its detailed section calls that chain a "potential delivery vector" rebuilt from the attackers' servers, with no hosting site found. Malwarebytes lists both routes side by side. We follow Cleafy's detailed section (sources 1, 4).
- **Browsers:** Cleafy's text says Chrome; one table row says "Chrome/Edge." The Hacker News names Chrome and the closely related Edge (sources 1, 3).

**No exploit details here.** There is no CVE in Cleafy's report, and this page describes no way to build or run the kit.

## Detection and indicators

Cleafy and D3Lab publish a short set of signs. They are for checking your own computer or your fleet, not for visiting.

**Signs of the kit:**

- An extension named "Cloud" followed by random characters that you did not add, in `chrome://extensions` (sources 1, 4).
- A service worker from that extension listed at `chrome://serviceworker-internals/` (source 1).
- A payment where the payee, account number, or amount shown on a second channel, such as your bank's phone app, does not match what you entered (sources 1, 4).
- Unexpected values in Chrome's `ExtensionInstallAllowlist` or `ExtensionInstallSources` policy keys on a computer that nobody manages, especially an install source that points to a local address (source 2).
- Receipt or PDF downloads from your bank that suddenly fail with an error (source 1).

**Published indicators (Cleafy, defanged; for blocking and log searches only):**

| Type | Value |
| --- | --- |
| Command and control domains | sport9green2026[.]com, cnd-lin-2026[.]com, I5m[.]org, cdn2[.]info |
| Extension SHA-256 | 1a2d3bfcf63ebe6cd09484272fed35cf8f3eac2ddccd69a840cb016ebba1df02 |
| Extension name pattern | "Cloud" plus a random string, for example "Cloud vn105rkj64" |
| Extension ID seen by D3Lab in June 2026 | gghagmhimhgfeajfdmjkgmmehbokmglg |

To check the two policy keys on a Windows computer that nobody manages, a technician can run:

```console
# Windows Command Prompt: lists values under Chrome's policy key
reg query "HKCU\Software\Policies\Google\Chrome" /s
```

> **Official path.** If your bank asks you to confirm a payment, do it in the bank's own app or website that you opened yourself. If any detail differs from what you entered, decline the payment and call the number on your bank card.

## Protect yourself roadmap

### Individuals and families

1. When your bank asks you to approve a transfer in its app or by text, check the payee, account number, and amount there. If anything differs from what you meant to send, decline it and call your bank on the number on your card (sources 1, 4).
2. Be careful with unexpected invoice emails and attachments, even from senders you know. Cleafy says the lures show good writing quality and use compromised senders (source 1).
3. Turn on file name extensions in Windows File Explorer so a script named like a PDF shows its real ending (sources 1, 8).
4. Never paste a command from a web page into the Run box, PowerShell, or Terminal, whatever the page says it is checking (source 4).
5. Open `chrome://extensions` and remove anything you did not add, especially a name that starts with "Cloud" (sources 1, 4).
6. If you find it, removing the extension is not enough. Cleafy says "a single CRX removal is not enough" and that the safest fix is to format the device and reset account passwords from a clean device. Then ask your bank to review recent transfers and to freeze new payees (our suggestion) (source 1).
7. Use up-to-date anti-malware (sources 1, 4).

### Small business

1. Treat any invoice that changes the bank account to pay as suspect until you confirm it by phone, using a number you already had (our suggestion, in line with Cleafy's warning about invoice emails).
2. Set your bank to require approval on a second channel that shows the payee and amount, and require extra approval when a payee is added or changed. Cleafy's advice to banks is the same (source 1).
3. Pay from a separate computer that is not used for email and general browsing, and keep it free of extensions you do not need (our suggestion).
4. If one computer is infected, treat every account used on it as exposed, not only the bank (source 1).

### Enterprise

1. **Block unapproved extensions:** Google says a value of `*` in `ExtensionInstallBlocklist` blocks all extensions except those you allow (source 5).
2. **Do not add local addresses as install sources:** `ExtensionInstallSources` lists the web addresses that may install extensions, and Cleafy's second chain declares a local listener as one (sources 1, 6).
3. **Control native messaging:** Google says leaving `NativeMessagingBlocklist` unset lets Chrome load all installed native messaging hosts, and the kit registers one (sources 2, 7).
4. **Alert on changes:** watch for writes to the Chrome policy keys and new native messaging registrations on computers where you do not set them, and for extensions named "Cloud" plus random characters (sources 1, 2).
5. **Block the published indicators:** the four domains and the hash above (source 1).
6. **Test before you rely on it:** the sources do not say how a managed policy behaves against the keys the malware writes. Pilot any policy change first (our caution).
7. **For banks:** show the payee and amount on a second channel, require strong authentication when a contact or payee changes, and combine page-integrity, behavior, and transaction-risk signals (source 1).

### What not to panic about

- **"A Chrome flaw lets anyone do this."** The report describes malware installing the extension and adds no CVE. It is not a hole you can patch by updating Chrome (source 1).
- **"My bank is on the list."** Cleafy names no bank, and says 14 is a snapshot, not a final count (sources 1, 3).
- **"Everyone is losing money."** No victim count, loss figure, or number of diverted transfers has been published. Cleafy says it examined infected devices with one client (sources 1, 3).
- **"It is spreading through fake robot checks right now."** Cleafy calls that route a potential delivery vector and has not found a site hosting it. The invoice route is the documented one (sources 1, 2).
- **"A known group did it."** Cleafy names no one, and neither do we.

## Broader context and lessons learned

Cleafy's conclusion calls the campaign "a meaningful shift" from the phishing, SIM-swap, and impersonation fraud that has long dominated Italian online banking. This kit needs no help from the victim beyond the initial install, and it hides its own traces (source 1).

The delivery history matters. D3Lab described the invoice route on Jun 22, 2026, at least 60 days before Cleafy's earliest date for first spotting the kit (our count, taking Aug 21 as the earliest reading of "late August"). That is why this page ties the extension to the same operation only through the shared names, design, and campaign tag that Cleafy lists (sources 1, 2).

Two limits apply to everything above. Cleafy sells fraud detection, and the report rests on its own telemetry and work with one customer. Every outlet we found repeats Cleafy's report. We found no statement from a bank, from Google, or from law enforcement (sources 1, 3, 4).

The lesson is the same for people and banks: an approval screen that the same browser draws is not an independent check. Confirming the payee and amount on a different device, with details the bank sends, is.

We will add a dated update if Cleafy, a bank, or Google publishes victim or loss numbers, names a bank, or confirms the fake-check route in use.

## Free tools, trainings, and runbooks

- [Chrome Help: remove unwanted programs, ads and malware](https://support.google.com/chrome/answer/2765944). Steps for removing unwanted software and resetting Chrome. After an infection, Cleafy says to wipe the device instead.
- [Microsoft Support: common file name extensions in Windows](https://support.microsoft.com/en-us/windows/common-file-name-extensions-in-windows-da4a4430-8e76-89c5-59f7-1cdbbc75cb01). How to show file extensions in File Explorer.
- [Chrome Enterprise policy: ExtensionInstallBlocklist](https://chromeenterprise.google/policies/?policy=ExtensionInstallBlocklist). Block all extensions except an approved list.
- [Chrome Enterprise policy: ExtensionInstallSources](https://chromeenterprise.google/policies/?policy=ExtensionInstallSources). Which addresses may install extensions.
- [Chrome Enterprise policy: NativeMessagingBlocklist](https://chromeenterprise.google/policies/?policy=NativeMessagingBlocklist). Which native messaging hosts Chrome may load.
- [Cleafy's WalletLink report](https://www.cleafy.com/cleafy-labs/walletlink-a-malicious-browser-extension-adapted-for-fraud-operations). The primary document, with indicators.

## Sources

### Cited and authoritative

1. [Cleafy, "Walletlink: a malicious browser extension adapted for Fraud Operations" (Dec 10, 2026)](https://www.cleafy.com/cleafy-labs/walletlink-a-malicious-browser-extension-adapted-for-fraud-operations). Used for: the kit and its extension, both install routes and the "potential delivery vector" wording, the payee and amount swap, masked screens and "Rewrite balances & history," receipt blocking, the 14 targeted apps in Italy and Germany, the store bypass, protection advice, and the indicators.
2. [D3Lab, "Breaking Out of Chrome's Sandbox: A Native Messaging Backdoor Observed in Italy" (Jun 22, 2026)](https://www.d3lab.net/breaking-out-of-chromes-sandbox-a-native-messaging-backdoor-observed-in-italy/). Used for: the fake invoice email and script, the policy changes, the native messaging helper, the extension ID, and the registry checks.
3. [The Hacker News, "Hackers Use Malicious Chrome Extension to Hijack Bank Transfers and Hide Payment Fraud" (Dec 11, 2026)](https://thehackernews.com/2026/12/hackers-use-malicious-chrome-extension.html). Used for: an independent summary, that Cleafy published no victim or loss count, that the extension does not come from the Chrome Web Store, and that the report names no attacker or country.
4. [Malwarebytes, "Malicious Chrome extension secretly redirects your bank transfer" (Dec 10, 2026)](https://www.malwarebytes.com/blog/threat-intel/2026/12/malicious-chrome-extension-secretly-redirects-your-bank-transfer-to-attackers). Used for: both install routes as described, and protection steps (check the payee on a second channel, never paste a command, check for "Cloud" extensions).
5. [Google Chrome Enterprise, ExtensionInstallBlocklist policy](https://chromeenterprise.google/policies/?policy=ExtensionInstallBlocklist). Used for: what a blocklist value of `*` does.
6. [Google Chrome Enterprise, ExtensionInstallSources policy](https://chromeenterprise.google/policies/?policy=ExtensionInstallSources). Used for: what the install sources list allows.
7. [Google Chrome Enterprise, NativeMessagingBlocklist policy](https://chromeenterprise.google/policies/?policy=NativeMessagingBlocklist). Used for: how Chrome treats native messaging hosts when the policy is unset.
8. [Microsoft Support, "Common file name extensions in Windows"](https://support.microsoft.com/en-us/windows/common-file-name-extensions-in-windows-da4a4430-8e76-89c5-59f7-1cdbbc75cb01). Used for: how to show file name extensions in File Explorer.
9. [Chrome Web Store, detail page for extension ID gghagmhimhgfeajfdmjkgmmehbokmglg](https://chromewebstore.google.com/detail/gghagmhimhgfeajfdmjkgmmehbokmglg) and [store search for "Cloud vn105rkj64"](https://chromewebstore.google.com/search/Cloud%20vn105rkj64). Used for: our Dec 12, 2026, 14:10 UTC check that the store shows no listing and no search results for the extension.

### Research and inspiration

10. [P.K. Sharma, "Cleafy says WalletLink Chrome extension swaps bank transfer payees in 14 target apps" (Dec 12, 2026)](https://www.pk-sharma.com/briefing/cleafy-walletlink-chrome-extension-swaps-bank-transfer-payees-14-target-apps-what-cleafy-says). A close reading of what the report states and does not state.
11. [Daily Security Review, "WalletLink Chrome Extension Rewrites Transfers at 14 Banking Apps"](https://dailysecurityreview.com/cyber-security/walletlink-chrome-extension-rewrites-transfers-at-14-banking-apps/). Summary of the report; notes the missing victim count.
12. [HOL, "WalletLink puts a fake Cloud extension in Chrome that rewrites your bank transfers"](https://hol.org/blog/walletlink-chrome-extension-bank-fraud). Summary and checks for users.
13. [KyberKit, "WalletLink: Chrome extension silently reroutes bank transfers"](https://kyberkit.com/en/articles/walletlink-malicious-chrome-extension-bank-transfer-fraud-cleafy). Summary with defender checks.
14. [About Chromebooks, "WalletLink Malicious Chrome Extension Hijacks Bank Transfers In Italy And Germany"](https://www.aboutchromebooks.com/insights/walletlink-malicious-chrome-extension-hijacks-bank-transfers-in-italy-and-germany/). Summary of the targets.
15. [2-Spyware, "WalletLink Chrome extension rewrites bank transfers in EU"](https://www.2-spyware.com/walletlink-chrome-extension-bank-transfer-fraud). Summary of the kit.
16. [Matrice Digitale (Italian), "WalletLink: il malware che altera i bonifici bancari in Italia" (Dec 11, 2026)](https://www.matricedigitale.it/2026/12/11/walletlink-malware-bonifici-banche-italiane-chrome/). Italian-language coverage of the report.
17. [CyberDeutsch (German), "WalletLink: Schädliche Chrome-Erweiterung leitet Banküberweisungen in Italien und Deutschland um"](https://www.cyberdeutsch.com/posts/1774-walletlink-schaedliche-chrome-erweiterung-leitet-bankueberweisungen-in-italien/). German-language coverage.
18. [Tech and Space (German), WalletLink coverage (Dec 11, 2026)](https://techand.space/de/article/technology/2026-12-11-hackers-use-malicious-chrome-extension-to-hijack-bank-transfers-and-hide-payment-fraud). A rewrite of The Hacker News piece.
19. [IT Boltwise (German), "Cleafy warnt vor WalletLink"](https://www.it-boltwise.de/cleafy-warnt-vor-walletlink-browser-extension-kapert-online-banking-ueberweisungen.html). German-language summary.
20. [MalwareTips, "WalletLink Malware: How to Spot a Changed Bank Transfer and Recover Safely"](https://malwaretips.com/blogs/walletlink-malware-bank-transfer-windows-recovery/). Recovery steps for users.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 12, 2026 | Page created for breaking Short IA-064. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-064. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with Cleafy, D3Lab, Malwarebytes, Google, Microsoft or any organization named here. Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
