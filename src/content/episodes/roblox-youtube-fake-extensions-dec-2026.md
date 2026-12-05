---
title: "Fake Roblox Chrome extensions pushed on YouTube: what Check Point found, and what to check"
date: 2026-12-05
slug: roblox-youtube-fake-extensions-dec-2026
summary: "Check Point Research reports that 1,075 YouTube videos pushed Chrome extensions for Roblox players, and that every extension it analyzed steals data, including login cookies. If a child or you installed a Roblox extension from a video, remove it, then sign out of all sessions from a clean device."
youtube: "https://youtu.be/35mWRAyn99s"
tags:
  - roblox
  - chrome-extensions
  - infostealer
  - youtube
  - session-cookies
  - parents
cve: []
severity: High
status: researcher report
episode: "IA-017"
pillar: Scams and fraud
updated: 2026-12-05
draft: false
corrections:
  - date: 2026-12-05
    change: Page created for breaking Short IA-017, with the YouTube link.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against the researchers' own report and the vendors' help pages. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** Check Point Research reports that it found 1,075 YouTube videos, from 334 channels, that linked to sites pushing Chrome extensions for Roblox players. The videos had 3.57 million views as of Nov 23, 2026. Check Point says every extension it analyzed steals user data, and most are full infostealers. Some take only Roblox login cookies. Others take cookies for email, social media, finance, and AI chatbot accounts, and some also capture passwords and card details.
- **Status:** Check Point published on Dec 4, 2026 and says it reported all the videos to Google. We found no Google or YouTube statement on Dec 5, 2026, and the report does not say whether the videos are down. Nobody has published how many people installed an extension. No one is named as the operator.
- **Do this now:** If a child or you installed a Roblox tool by turning on Developer mode and dragging a file into the browser, open the extensions page, remove it, and then, from a different, clean device, sign out of all sessions and change passwords, email first. If anyone also pasted a PowerShell command from one of these sites, treat that Windows PC as compromised.
- **The contrast:** people assume a browser extension is safe if it works and it is a game helper. Check Point says some of these did what the video promised, and also stole data at the same time.

| 1,075 | 334 | 62 of 62 |
| --- | --- | --- |
| YouTube videos linked to the lure sites, as of Nov 23, 2026 | Channels that posted them | Analyzed extensions that contained cookie-theft code |

## Am I affected?

You may be affected if any of these are true:

- You or a child installed a Roblox helper for Chrome after watching a video. Typical promises are playing several Roblox accounts at once, adding shaders, or copying games or clothing.
- The install steps said to download a file, turn on Developer mode on the extensions page, and drag the file in. An extension added that way never went through the Chrome Web Store review.
- You or a child pasted a PowerShell command from one of those sites to install a "launcher". Check Point describes this step in some variants.
- The browser was signed in to email, social media, Discord, an AI chatbot, or a shopping or bank site while the extension was installed.

You are probably not affected if no one in your home installs browser extensions, or if every extension you have came from the Chrome Web Store and you recognize it. Check Point's report is about Chrome. It does not say whether other browsers are affected, so we do not claim either way.

Check Point makes one point for families: children who install these tools on a shared Windows account may put their parents' accounts and financial information at risk. That is why the steps below start with the whole browser, not just the game account.

## What happened

Check Point Research published its report on Dec 4, 2026. It found videos that follow a common script. Over Roblox gameplay footage, a creator shows a tool and then walks viewers through installing a Chrome extension from a linked website. The first videos appeared in January 2026, and the number grew quickly from May 2026.

The report counts 1,075 videos from 334 channels, with 3.57 million views as of Nov 23, 2026. Views measure how far the videos reached. They do not measure how many people installed anything, and no install count has been published. BleepingComputer reported earlier, smaller figures (820 videos from 253 channels) that came from an earlier Check Point snapshot. This page uses the figures in Check Point's report.

More than a third of the videos, 392 of 1,075, were on channels that had not covered gaming before, including music channels, a car repair shop, and an official police service channel. Check Point calls such a topic change a strong sign of a hijacked channel. In one case, the owner confirmed the takeover: a convincing email offered a paid gear review, asked them to sign in with Google, and they lost control of their account. We do not name the channels or their owners.

The operators rotate their lure domains. When a site is flagged or suspended, viewers can be pointed to a new address, and some videos list one domain in the description and another in the pinned comment.

Check Point says it reported all identified videos to Google. The report does not say whether they have been removed, and we found no Google or YouTube statement.

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Not published | First campaign videos appear, January 2026. Growth speeds up from May 2026. | Check Point |
| Nov 23, 2026 | Time of day not published. Check Point's count of 1,075 videos and 3.57 million views is as of this date. | Check Point |
| Dec 4, 2026 | Time of day not published. Check Point publishes its report and says it reported all videos to Google. | Check Point |
| Dec 4, 2026 | Time of day not published. BleepingComputer reports the campaign, citing a report shared by Check Point. | BleepingComputer |
| Dec 5, 2026 | Time of day not published. We find no Google or YouTube statement about the campaign. | Our check |

## Scope and impact

This is a researcher-reported campaign, not a confirmed count of victims. The table separates what Check Point reports from what is unknown.

| Item | State | Who says so |
| --- | --- | --- |
| 1,075 videos, 334 channels, 3.57 million views (as of Nov 23, 2026) | Reported | Check Point |
| 392 videos on channels with no gaming history | Reported, a sign of hijacking | Check Point |
| 62 extension samples analyzed, all with cookie-theft code | Reported | Check Point; BleepingComputer |
| 14 of the 62 limit theft to Roblox cookies | Reported | Check Point |
| Most samples go undetected by antivirus products | Reported | Check Point |
| Several samples target AI chatbot and AI developer-platform cookies | Reported | Check Point; BleepingComputer |
| Some samples capture passwords, card details, and wallet recovery phrases | Reported | Check Point |
| A Windows launcher variant that collects cookies from other browsers | Reported | Check Point |
| How many people installed an extension | Unknown | No source |
| Whether Google has removed the videos | Unknown | Check Point does not say |
| Who runs the campaign | Not attributed | No source attributes it |

What this means for a family: the Roblox account is the first thing at risk, but not the last. A session cookie can let someone use an account without the password. That is why signing out of all sessions matters as much as changing a password.

## Technical breakdown

How the lure works, per Check Point:

1. A video shows a Roblox tool, often a "multi-account" manager. Other lures promise shaders or copying games and clothing. The link is in the description or the pinned comment.
2. The site gives a short written and video guide: download an archive, turn on Developer mode, and drag the file onto the extensions page.
3. A browser extension added this way skips the Chrome Web Store and its review. Check Point says at least some of them do provide the advertised feature, which makes the theft less obvious.
4. The extension code collects data and sends it to the operators. What it collects depends on the sample.

What the 62 analyzed samples can do, per Check Point (not every sample does all of it):

| Capability | Detail |
| --- | --- |
| Session cookies | Roblox, email, social, finance and other sites. Some read HttpOnly cookies through broad site permissions. |
| Chat and messaging data | Discord authentication tokens and Telegram Web session data |
| AI services | Cookie collectors for ChatGPT, Claude, Gemini, DeepSeek, and Kimi, among others, including AI developer and API platforms |
| Forms and clipboard | Usernames, passwords, payment card fields, one-time code fields, and copied text |
| Wallets | Searches pages, storage and the clipboard for cryptocurrency wallet recovery phrases |
| Remote control | Some samples keep a command channel that can set cookies and make web requests using the victim's session |

Check Point also notes that stolen sessions on an AI developer console could, if the account can create API keys, let an attacker make requests billed to the victim.

Beyond the browser: some variants ask the user to paste a PowerShell command to install an extra "launcher" so that several Roblox windows can open. Check Point says this resembles the ClickFix technique. The launcher can add a startup entry, and one analyzed variant adds a component that collects cookies from other browsers and profiles. BleepingComputer adds that the launcher may also download a separate infostealer.

AI-assisted development: Check Point found a file meant for an AI coding agent, named AGENTS.md, packaged by accident in one extension, and a comment in site code that reads like a brief to copy a competitor's layout. It says this suggests AI helped different actors reproduce a common idea. It does not identify any actor, and it does not claim AI wrote every variant.

We are not publishing install files, site addresses to visit, or step-by-step instructions for building any of this.

## Detection and indicators

Start with the browser. Then check the Windows PC if anyone ran a PowerShell command. A clean result is not proof that nothing happened, because the operators could have added other tools.

- **Extensions page.** Open `chrome://extensions` in Chrome. Look for anything you or your child did not add on purpose, especially anything about Roblox, multi-accounts, shaders, or copying games.
- **Developer mode.** A toggle labeled Developer mode at the top of that page is on if the child followed the video's steps. A parent can turn it off. That does not remove extensions already added, so remove them first.
- **Where it came from.** Anything added by dragging in a downloaded file did not come from the Chrome Web Store. Check Point's names for the analyzed extensions are in the table below, but the names are generic. Judge by how the extension was installed, not only by the name.
- **PowerShell history.** Ask whether a site told your child to copy a command into PowerShell. If so, check the folders and startup entry below.
- **Accounts.** Look for sign-ins you do not recognize in Roblox, Google, and any AI chatbot account (the session pages are in the roadmap).

> **A working game tool proves nothing.** Check Point says some of these extensions did what the video promised while also stealing data, so "it works" is not a safety test.

Extension names and lure sites that Check Point lists (defanged). These are Check Point's labels for what it analyzed. The list is not complete:

| Extension name and version | Lure site |
| --- | --- |
| Multi Roblox Account 1.0.0 | multirbx[.]pro |
| Multi Roblox Manager 2.4.8 | multiroblox[.]cc |
| Multi Roblox Manager 2.3.0 | rbxmulti[.]app, rbxmulti[.]guru |
| OMNIRBX 3.1.0 | omnirbx[.]cc |
| BloxShade 1.0.0 | bloxshade[.]vip |
| RobloxMulti 1.0.0 | robloxmulti[.]pro |
| Rbxnity 2.5.0 | rbxnity[.]com |
| RoMulti | romulti[.]app |

For the Windows launcher variant that Check Point describes, two folder names and a startup entry are worth checking. A command to look for them, written by us and not published by Check Point:

```console
Get-ChildItem -Path "$env:LOCALAPPDATA\multiroblox","$env:LOCALAPPDATA\rbxmulti" -ErrorAction SilentlyContinue
Get-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Run"
```

Other published indicators, defanged:

```text
domain  api.rorun[.]org        command channel used by one analyzed sample
domain  rbxroblox[.]net        possible second-stage infostealer download (per BleepingComputer)
```

The SHA-256 hashes for all analyzed samples are in the IOC table in Check Point's report.

## Protect yourself roadmap

### Individuals and families

1. Open `chrome://extensions` on every computer your child uses. Remove anything you do not recognize or did not install from the Chrome Web Store. Turn Developer mode off unless someone really develops extensions.
2. Check whether a site told your child to paste a command into PowerShell. If so, treat the Windows PC as compromised: run a full security scan, and do the next steps from a different, clean device. This part is our advice, based on Check Point's description of the launcher.
3. From the clean device, sign out of all sessions on the accounts that were signed in on that browser. Roblox: Settings, Security, then Log Out of All Other Sessions under Where you're logged in. Google: Security and sign-in, Manage all devices. ChatGPT: Settings, Security and login, Active sessions, Log out all (other devices can take up to 30 minutes). Claude: Settings, Account, Log out of all devices, on the web.
4. Then change passwords, starting with email, then Google, then Roblox, Discord, and any AI chatbot or developer account. Turn on 2-Step Verification, using an authenticator app where you can (Roblox recommends that option).
5. If card details were typed into the browser, watch the card statements and call the card issuer if anything looks wrong. If a cryptocurrency wallet recovery phrase was ever typed or copied in that browser, move the funds to a new wallet. These two steps are our advice, based on what Check Point says the samples collect.
6. To stop it happening again: Roblox says it does not make browser extensions and warns that unofficial ones can compromise an account. Google's Family Link can block a child's Chrome from installing extensions. It does not follow a child who signs out of Chrome, switches profiles, or uses another browser on a computer, so talk with your child as well.

### Small business

1. Ask staff, especially anyone who shares a computer with a child or plays games on a work machine, whether they installed a game helper extension. Remove any that are not on your approved list.
2. If any work account was signed in on an affected browser, treat it as exposed. Reset the password, revoke sessions, and review recent sign-ins. Check that email forwarding rules did not change.
3. Tell staff to keep game tools off work devices and work accounts out of the browser they use for games.
4. If an AI service or API account is used for work, look for new API keys and unexpected charges, and rotate keys that you cannot account for.

### Enterprise

1. Use managed browser policy. Chrome's ExtensionDeveloperModeSettings policy can stop users from turning on Developer mode on the extensions page.
2. Use Chrome's extension install allowlist and blocklist policies so that only approved extensions can be installed, and test how unpacked extensions behave in your environment.
3. Hunt for the folders, the startup entry, and the two domains above, and for extensions that were not installed from the store. Review proxy and DNS logs for the lure sites in the table.
4. Review AI service and developer-platform sign-ins from unmanaged devices, and rotate API keys if a session was exposed.

### What not to panic about

- A video count is not an infection count. The 3.57 million views measure reach. No source says how many people installed an extension.
- Check Point does not report Roblox itself as hacked. The reported problem is third-party extensions that people installed from outside the Chrome Web Store.
- An extension that came from the Chrome Web Store is not part of this report.
- Not every sample takes everything. Fourteen of the 62 analyzed samples limit theft to Roblox cookies, though the others take more.
- Gaming on Roblox is not the risk. Installing unofficial add-ons is.

## Broader context and lessons learned

Three things make this campaign worth a Short. First, the lure is a normal request. Players want an edge, and "run two accounts at once" sounds harmless. Second, the channel delivering it can look trustworthy because it may be a hijacked one with an existing audience. Check Point says 392 videos sat on channels with no history in gaming. Third, Developer mode is a legitimate switch for people who build extensions, and the attack asks a child to turn it on.

Check Point also describes one risk it has not observed directly: that stolen YouTube sessions could be used to take over more channels and publish more videos. That is a risk it describes, not something it saw.

For this channel, the lesson is simple. A tutorial that says "turn on Developer mode and drag this file in" is a warning sign by itself, whatever the tool claims to do. We will add to this page if Google or YouTube comments, if takedowns are reported, or if install counts are published.

## Free tools, trainings, and runbooks

- [Chrome Web Store Help, install and manage extensions](https://support.google.com/chrome_webstore/answer/2664769). How to open Manage extensions, remove an extension, and turn on Enhanced protection.
- [Roblox Support, Keep Your Account Safe](https://en.help.roblox.com/hc/en-us/articles/203313380-Account-Security-and-Safety-Tips). Roblox's own account safety guidance, including its note on browser extensions.
- [Roblox Support, Session Management](https://en.help.roblox.com/hc/en-us/articles/14482664311060-Session-Management). Sign out of all other sessions.
- [OpenAI Help Center, log out of all devices](https://help.openai.com/en/articles/9243857-how-do-i-log-out-of-all-of-my-devices). End all ChatGPT and API Platform sessions.
- [Claude Help Center, log out of all active sessions](https://support.claude.com/en/articles/10310342-how-do-i-log-out-of-all-active-sessions). End all Claude sessions on the web.
- [Google Account Help, see devices with account access](https://support.google.com/accounts/answer/3067630). Review and sign out of Google sessions.
- [Google For Families Help, Chrome and your child's Google Account](https://support.google.com/families/answer/7087030). What Family Link can and cannot block.
- [YouTube Help, recover a hacked YouTube channel](https://support.google.com/youtube/answer/76187). For creators who think their channel was taken.

## Sources

### Cited and authoritative

1. [Check Point Research, "Hidden Infostealers in Browser Extensions: A YouTube Campaign Targeting Roblox Players" (Dec 4, 2026)](https://research.checkpoint.com/2026/hidden-infostealers-in-browser-extensions-a-youtube-campaign-targeting-roblox-players/). Used for: the 1,075 videos, 334 channels and 3.57 million views (as of Nov 23, 2026), the 392 videos on non-gaming channels, the install steps, what the 62 analyzed extensions take, the PowerShell launcher, the AGENTS.md finding, the note about children on a shared Windows account, the extension and lure-site names, and that Check Point reported all videos to Google.
2. [BleepingComputer, "Hackers use 820 YouTube videos to spread Roblox-themed malware" (Dec 4, 2026)](https://www.bleepingcomputer.com/news/security/hackers-use-820-youtube-videos-to-spread-roblox-themed-malware/). Used for: independent confirmation that Check Point shared the report, the earlier 820 and 253 counts, the 62 samples and 14 Roblox-only, the second-stage infostealer download, and its advice to install extensions only from the Chrome Web Store.
3. [Chrome Web Store Help, "Install and manage extensions"](https://support.google.com/chrome_webstore/answer/2664769). Used for: opening Manage extensions, removing an extension, and that Enhanced protection warns about untrusted extensions.
4. [Roblox Support, "Keep Your Account Safe"](https://en.help.roblox.com/hc/en-us/articles/203313380-Account-Security-and-Safety-Tips). Used for: Roblox saying it does not create browser extensions, never to share passwords or cookies, and the advice to enable 2-Step Verification and remove extensions.
5. [Roblox Support, "Session Management"](https://en.help.roblox.com/hc/en-us/articles/14482664311060-Session-Management). Used for: Settings, Security, Where you're logged in, and Log Out of All Other Sessions (read as a search excerpt).
6. [OpenAI Help Center, "How do I log out of all of my devices?"](https://help.openai.com/en/articles/9243857-how-do-i-log-out-of-all-of-my-devices). Used for: the ChatGPT steps to log out of all devices and the up-to-30-minutes delay.
7. [Claude Help Center, "How do I log out of all active sessions?"](https://support.claude.com/en/articles/10310342-how-do-i-log-out-of-all-active-sessions). Used for: the web steps to log out of all devices, that the mobile apps do not have it, and that API keys are not affected.
8. [Google Account Help, "See devices with account access"](https://support.google.com/accounts/answer/3067630). Used for: reviewing and signing out of Google sessions under Manage all devices.
9. [Google For Families Help, "Chrome & your child's Google Account"](https://support.google.com/families/answer/7087030). Used for: that Family Link can block a child's extension installs, and that supervision does not follow a child who signs out, switches profiles or uses another browser on a computer.
10. [Chrome Enterprise, "ExtensionDeveloperModeSettings"](https://chromeenterprise.google/policies/extension-developer-mode-settings/). Used for: the managed-browser policy that can stop users from turning on Developer mode (read as a search excerpt).

### Research and inspiration

- [GBHackers, "Hackers Use 1,075 YouTube Videos to Spread Malicious Chrome Extensions Targeting Roblox Players"](https://gbhackers.com/1075-youtube-videos-malicious-chrome-extensions/). Restates the Check Point figures and notes that views are reach, not infections.
- [Breach Signal, "YouTube campaign spreads malicious Roblox Chrome extensions"](https://breach-signal.com/threat-actors/youtube-campaign-pushes-malicious-roblox-chrome-extensions/). Summary of the Check Point and BleepingComputer counts.
- [KyberKit, "Roblox: 1,000+ YouTube videos push malicious Chrome add-ons"](https://kyberkit.com/en/articles/roblox-youtube-malicious-chrome-extensions-infostealer). Notes the 820 versus 1,075 difference and uses the Check Point figures.
- [NeoTeo, "YouTube lures steered Roblox players to malicious Chrome extensions"](https://www.neoteo.com/en/youtube-lures-steered-roblox-players-to-malicious-chrome-extensions). Another summary of the Check Point report.
- [OpenAI Help Center, "Managing active sessions in ChatGPT"](https://help.openai.com/en/articles/20001257-managing-active-sessions-in-chatgpt). Reviewing individual sessions.
- [Claude Help Center, "Managing your active sessions"](https://support.claude.com/en/articles/13124001-managing-your-active-sessions). Ending a single session.
- [Roblox Support, "Add 2-Step Verification to Your Account"](https://en.help.roblox.com/hc/en-us/articles/212459863-Add-2-Step-Verification-to-Your-Account). Authenticator app, email and security key options.
- [Roblox Support, "Parental Controls Overview"](https://en.help.roblox.com/hc/en-us/articles/30428310121620-Parental-Controls-Overview). What parents can manage on a child's account.
- [Roblox Support, "Parents: How to Link Your Account"](https://en.help.roblox.com/hc/en-us/articles/30428321333140-Parents-How-to-Link-Your-Account). Linking a parent account and a Parent PIN.
- [YouTube Help, "Secure your YouTube channel"](https://support.google.com/youtube/answer/9701986). 2-Step Verification and recovery options for creators.
- [YouTube Help, "Clean up a hacked YouTube channel"](https://support.google.com/youtube/answer/14849770). Removing unauthorized uploads and unknown users after a takeover.
- [Chromebook Help, "Approve your child's apps & extensions on Chromebook"](https://support.google.com/chromebook/answer/9900680). Parent approval of extension installs on a supervised Chromebook.
- [Common Sense Media, "Parents' Ultimate Guide: How to Set Parent Controls on Roblox"](https://www.commonsensemedia.org/articles/parents-ultimate-guide-how-to-set-parent-controls-on-roblox). A general parent guide to Roblox controls.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 5, 2026 | Page created for breaking Short episode IA-017, with the YouTube link. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-017. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
