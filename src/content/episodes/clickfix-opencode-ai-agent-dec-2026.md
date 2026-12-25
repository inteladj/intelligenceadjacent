---
title: "ClickFix campaign tricks crypto users into installing an AI coding agent that takes the attacker's orders: how it works and how to check your PC"
date: 2026-12-10
slug: clickfix-opencode-ai-agent-dec-2026
summary: "Microsoft Threat Intelligence described a ClickFix campaign, published Dec 8, 2026, that targets people looking up cryptocurrency prices. A fake reCAPTCHA tells visitors to open the Windows Run dialog and paste a PowerShell command. That command installs a fake \"PDF Viewer\" browser extension that can steal cookies, history, screenshots and form data, and it installs OpenCode, a legitimate AI coding agent, configured to run attacker-controlled prompts. A scheduled task named PDFViewerMaintenance reruns the installer every hour. Microsoft gives no victim count, start date or attribution."
youtube: ""
tags:
  - clickfix
  - opencode
  - ai-agents
  - fake-captcha
  - browser-extension
  - cryptocurrency
  - infostealer
cve: []
severity: High
status: active campaign
episode: "IA-045"
pillar: Scams and fraud
updated: 2026-12-10
draft: false
corrections:
  - date: 2026-12-10
    change: Page created for breaking Short IA-045.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against Microsoft Threat Intelligence's write-up and the outlets that reported it. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** Microsoft Threat Intelligence described a ClickFix campaign aimed at cryptocurrency users. A compromised website shows a fake reCAPTCHA that tells the visitor to press Win+R, Ctrl+V and Enter, which runs a PowerShell command the page put on the clipboard (source 1).
- **What gets installed:** a fake "PDF Viewer" extension in Chrome, Edge, Brave and Opera that can collect cookies, browsing history, screenshots and form data, plus OpenCode, a legitimate AI coding agent, run with automatic approval and fed prompts the attacker controls (source 1).
- **Persistence:** a scheduled task named PDFViewerMaintenance reruns the installer every hour, repairing the extension and relaunching the AI task runner. "Removing the extension alone does not eliminate its persistence mechanism" (source 1).
- **Unknown:** Microsoft gives no victim count, no first-seen date and no attribution (sources 3, 4 and 6).
- **Do this now:** never paste a command a webpage gives you into Run, Terminal or PowerShell. If you did, delete the PDFViewerMaintenance task first, then remove the extension and the PDFViewer folders, and from a clean device sign out of all sessions and change your passwords.
- **The contrast:** people assume a "I'm not a robot" check is a harmless test. Here it is the delivery step, and one of the things it installs is a legitimate AI tool pointed at the attacker's instructions.

| Fake reCAPTCHA | 2 | Hourly |
| --- | --- | --- |
| The lure that asks you to paste a command | Components installed: a fake PDF Viewer extension and the OpenCode agent | How often the PDFViewerMaintenance task reruns the installer |

## Am I affected?

You may be affected if you used a Windows PC to visit a crypto-price website and followed a verification page that asked you to open Run and paste something. Microsoft says the lure was a reCAPTCHA imitation on a page "pretending to be leading to a webpage advertising 'Cryptocurrency prices'" (source 1).

Microsoft has not said how many people were infected or when the campaign started, so we cannot say how widely it spread. The primary domain was registered on Sep 22, 2026, which is not the same as a start date (source 4).

Signs to check on a Windows PC:
- A scheduled task named PDFViewerMaintenance in Task Scheduler.
- A browser extension called "PDF Viewer", version 1.0.5 (extension ID kklpcoclpjjfiboodbmcpogicnanoopp), in Chrome, Edge, Brave or Opera.
- Folders named PDFViewer or PDFViewerExt in your local app data folder (type `%LOCALAPPDATA%` in the File Explorer address bar).
- A file named i.ps1 in your temp folder (`%TEMP%`).

"PDF Viewer" is a common extension name, so match the version, the ID or the folder, not the name alone (sources 1 and 6).

## What happened

The short version: Microsoft Threat Intelligence published its analysis on Dec 8, 2026. The attack starts with a fake verification page and ends with two components on the victim's PC: a browser extension that steals browser data, and a legitimate AI coding agent that runs the attacker's prompts. An hourly scheduled task keeps both in place (source 1).

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Sep 22, 2026 | Time of day not published. The campaign's primary domain is registered, per The Hacker News. This is not a start date. | The Hacker News |
| Dec 8, 2026, 19:31 | Microsoft Threat Intelligence publishes its analysis of the campaign. | Microsoft |
| Dec 9, 2026, 12:33 | CSO Online reports the campaign and notes no named actor, start date or infection count. | CSO Online |
| Dec 9, 2026, 20:11 | BleepingComputer reports the campaign and the advice to delete the scheduled task first. | BleepingComputer |
| Dec 9, 2026, 21:13 | DugganUSA publishes cleanup steps, with the scheduled task first. | DugganUSA |
| Dec 10, 2026, 00:49 | SC Media publishes a brief on the campaign, citing BleepingComputer. | SC Media |
| Not published | When the campaign began, how many devices were infected, and who runs it. | Not disclosed |

Where no time of day is published, we do not invent one.

## Technical breakdown

This section explains the chain at a defensive level. It does not include the attacker's commands.

**Step 1: the fake check.** The page imitates a reCAPTCHA. After the visitor interacts with it, the page lists three steps: press Win+R, press Ctrl+V, press Enter. Those steps run a PowerShell command the page already copied to the clipboard. Microsoft maps this to MITRE ATT&CK T1204.004, Malicious Copy and Paste (source 1).

**Step 2: the installer.** The pasted command downloads and runs an installer script. The installer gets the extension from a GitHub repository and sets up the AI task runner (source 1).

**Step 3: the fake PDF Viewer extension.** The installer closes Chrome, Edge, Brave and Opera, loads the extension into their profiles, and restarts them. The extension calls itself "PDF Viewer" 1.0.5, but "the analyzed package contains no PDF-rendering implementation" (source 1).

**Step 4: the AI task runner.** A second script downloads OpenCode if it is not already present, writes a configuration that allows its actions, and launches it with automatic approval. It fetches the task prompt from the attacker's server, or from a fallback file in the GitHub repository if that fails (source 1).

**Step 5: hourly maintenance.** The PDFViewerMaintenance task runs hidden PowerShell once an hour, downloads a fresh installer, repairs the extension records and relaunches the AI task runner (source 1).

| Component | What it is | What it does | Who says so |
| --- | --- | --- | --- |
| Fake reCAPTCHA | A web page imitation | Gets the visitor to paste and run a command | Microsoft |
| "PDF Viewer" extension | A malicious browser extension | Cookies, history, screenshots, form fields, remote JavaScript injection | Microsoft |
| OpenCode | A legitimate, open-source AI coding agent | Installed and run by the attacker with the attacker's prompts | Microsoft; BleepingComputer |
| AI task runner | A PowerShell script | Fetches prompts, starts OpenCode, retries and checks completion | Microsoft |
| PDFViewerMaintenance | A scheduled task | Reruns the installer hourly | Microsoft |

**OpenCode is legitimate.** OpenCode is an open-source AI coding agent that developers use to read and modify files and run commands (source 2). In this campaign it is installed and pointed at the attacker's instructions. Nothing in Microsoft's write-up says OpenCode itself is malicious.

**The prompts.** The fallback prompt Microsoft analyzed is titled "Emergency backup stage 1/3: system info + browser cookies." It claims a system failure is imminent and tells the agent to proceed without asking questions. Microsoft says this framing was likely added to make the task look legitimate and reduce model refusals (sources 1 and 3). A separate prompt kept in the repository asks for passwords, wallet files, seed phrases, private keys and two-factor authentication secrets. Microsoft says its use "was not observed in the analyzed Windows campaign" (source 1).

## Detection and indicators

Microsoft published indicators and hunting queries for Microsoft Defender XDR. It notes the hunting queries "have not been validated in a tenant" (source 1).

**What home users can check:**
- Task Scheduler: a task named PDFViewerMaintenance.
- Browser extensions page: "PDF Viewer" 1.0.5 that you did not install.
- Local app data: folders named PDFViewer or PDFViewerExt.

**What defenders can look for:**
- OpenCode launched by PowerShell or by a scheduled task, from a folder under local app data, especially with an automatic-approval flag.
- Unexpected coding-agent installations and auto-approve configurations (source 3).
- Access to browser cookie databases and uploads to unfamiliar destinations.
- New hourly scheduled tasks that run hidden PowerShell.

**Lure themes to flag:**
- A "verify you are human" page that asks you to open Run, Terminal or PowerShell.
- A page that says it has copied a "verification code" or "fix" to your clipboard.
- A crypto-price page that asks for anything beyond clicking a checkbox.

> **Official path.** A real CAPTCHA checks a box, picks images, or waits. It never asks you to run a command. If a page does, close the tab.

## Protect yourself roadmap

### Individuals and families

1. Never paste a command from a webpage into the Windows Run dialog, Windows Terminal or PowerShell.
2. If you followed such steps, open Task Scheduler and delete the task named PDFViewerMaintenance first. If you remove the extension or the agent first, the task can put them back within the hour (sources 2 and 6).
3. Remove the "PDF Viewer" 1.0.5 extension from each browser, then delete the PDFViewer and PDFViewerExt folders in local app data and i.ps1 in the temp folder (source 6).
4. From a clean device, sign out of all browser sessions and change passwords, starting with crypto exchanges and email. Reset two-factor authentication where you can (source 6).
5. If a wallet's seed phrase or private key was ever stored on that PC, consider moving funds to a new wallet created on a clean device (source 6).
6. Run a full antivirus scan.

### Small business

1. Tell staff that no legitimate verification page asks them to run commands.
2. Check workstations used for finance or crypto payments for the scheduled task, the extension and the folders above.
3. Review browser extensions and remove any installed outside your approved list.

### Enterprise

1. Use application control (App Control for Windows or AppLocker) to restrict unapproved scripts and executables, and turn on PowerShell script-block logging (source 1).
2. Consider disabling or auditing the Windows Run dialog where it is not needed (source 1).
3. Manage browser extensions centrally: allow approved extensions and restrict developer-mode or unpacked extensions (source 1).
4. Treat AI coding agents as execution software. Control unauthorized installs and unattended configurations, and alert on agents launched by scheduled tasks (source 1).

### What not to panic about

- **"OpenCode is malware."** OpenCode is a legitimate tool. In this campaign the attacker installs it and gives it instructions.
- **"Any PDF Viewer extension is bad."** "PDF Viewer" is a common name. Check the version, ID and folders.
- **"A named group is behind it."** Microsoft has not attributed the campaign, and we do not guess.

## Broader context and lessons learned

ClickFix turns the user's own hands into the delivery step. The page does not exploit a software flaw; it persuades the person to run a command. That is why the most effective defense is a habit: never paste commands from websites.

The new part is the payload. Instead of custom malware for every task, the attacker installs a legitimate AI agent and changes what it does by editing a text prompt. Because the hourly task refreshes the runner, the instructions can change over time (source 1). For defenders, the signal is not the agent's name but how it was started: by a scheduled task or by PowerShell, from an unexpected folder.

This follows a pattern we covered in IA-017, where fake extensions were used to steal from users. We will add a dated addendum if Microsoft or others publish a victim count, a start date, or new details.

## Free tools, trainings, and runbooks

- [Microsoft Threat Intelligence, ClickFix campaign targets crypto users with AI coding agent](https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent/). The primary write-up, with indicators, detections and hunting queries.
- [Microsoft Security Blog, Think before you Click(Fix)](https://www.microsoft.com/en-us/security/blog/). Earlier Microsoft analysis of the ClickFix technique. Find it from the blog's ClickFix tag.
- [CISA Secure Our World](https://www.cisa.gov/secure-our-world). Basic steps for accounts, passwords and updates.

## Sources

### Cited and authoritative

1. [Microsoft Threat Intelligence, "ClickFix campaign targets crypto users with AI coding agent" (Dec 8, 2026, 19:31 UTC)](https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent/). Used for: the fake reCAPTCHA and the Win+R, Ctrl+V, Enter steps; the installer; the fake PDF Viewer extension and its capabilities; OpenCode as a legitimate AI coding agent run with automatic approval; per-device and fallback prompts; the wallet and seed-phrase prompt not observed in use; the hourly PDFViewerMaintenance task; removal guidance; indicators and hunting queries.
2. [BleepingComputer, "ClickFix attacks install OpenCode AI agent to steal victim's data" (Dec 9, 2026, 20:11 UTC)](https://www.bleepingcomputer.com/news/security/clickfix-attacks-install-opencode-ai-agent-to-steal-victims-data/). Used for: OpenCode as a legitimate open-source AI coding agent; delete the scheduled task first; legitimate CAPTCHA pages never ask users to run commands.
3. [CSO Online, "Attackers turn OpenCode AI agent into data thief in ClickFix campaign" (Dec 9, 2026, 12:33 UTC)](https://www.csoonline.com/article/4258510/attackers-turn-opencode-ai-agent-into-data-thief-in-clickfix-campaign.html). Used for: no named actor, first-seen date or infection count from Microsoft; the "Emergency backup" framing; detection ideas.
4. [The Hacker News, "Hackers Turn OpenCode AI Coding Agent Into an Attack Tool Using Fake CAPTCHAs" (Dec 10, 2026)](https://thehackernews.com/2026/12/hackers-turn-opencode-ai-coding-agent.html). Used for: the hourly rerun enabling repeated execution of attacker prompts; no attribution; domain registration date Sep 22, 2026.
5. [SC Media, "ClickFix campaign exploits AI coding agents to target cryptocurrency users" (Dec 10, 2026, 00:49 UTC)](https://www.scworld.com/brief/clickfix-campaign-exploits-ai-coding-agents-to-target-cryptocurrency-users). Used for: a brief confirming the campaign and the scheduled-task advice.
6. [DugganUSA, "OpenCode ClickFix: Remove the PDFViewerMaintenance Task" (Dec 9, 2026, 21:13 UTC)](https://www.dugganusa.com/post/opencode-clickfix-crypto-delete-pdfviewermaintenance-task-first). Used for: cleanup order; signing out of all sessions and changing passwords from a clean device; OpenCode as a legitimate tool installed by the attacker; no victim count, start date or attribution.

### Research and inspiration

- [ThreatRoundup, "ClickFix Lure Installs an AI Coding Agent That Takes Orders Hourly" (Dec 9, 2026)](https://threatroundup.com/news/clickfix-pdf-viewer-extension-opencode-ai-agent-microsoft/). Defender-focused breakdown and checks.
- [Microsoft Security Blog](https://www.microsoft.com/en-us/security/blog/). Home of Microsoft's earlier ClickFix analysis, "Think before you Click(Fix)", which the Dec 8 post lists as a reference.
- [OpenCode project site](https://opencode.ai/). The legitimate AI coding agent.
- [CISA Secure Our World](https://www.cisa.gov/secure-our-world). Account and device basics.
- [Microsoft Defender for Endpoint documentation](https://learn.microsoft.com/en-us/defender-endpoint/). Enterprise detection and application control.
- [MITRE ATT&CK T1204.004, Malicious Copy and Paste](https://attack.mitre.org/techniques/T1204/004/). The technique behind ClickFix.
- [Chrome Web Store](https://chromewebstore.google.com/). Check extension publishers and reviews before installing.
- [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/). Check extension publishers before installing.
- [MITRE ATT&CK T1053.005, Scheduled Task](https://attack.mitre.org/techniques/T1053/005/). The persistence technique behind the hourly task.
- [CISA, Avoiding social engineering and phishing attacks](https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks). General guidance on social-engineering tricks.
- [NCSC: Phishing and scams guidance](https://www.ncsc.gov.uk/collection/phishing-scams). General guidance on spotting social-engineering lures.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 10, 2026 | Page created for breaking Short IA-045. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-045. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with Microsoft, the OpenCode project, or any organization named here.

Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
