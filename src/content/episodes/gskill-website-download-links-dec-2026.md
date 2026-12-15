---
title: "G.SKILL download links led to malware: what is confirmed, and what is not"
date: 2026-12-05
slug: gskill-website-download-links-dec-2026
summary: "BleepingComputer confirmed that download links on G.SKILL's official site led to a lookalike domain serving a Windows backdoor. On Dec 7, 2026, G.SKILL published a security notice confirming unauthorized modifications to those links, and said it removed the affected links on Dec 5, 2026 (UTC+8 date). If you downloaded software from its site on or after Nov 30, 2026, do not run it. If you already did, the company strongly recommends a clean Windows install."
youtube: "https://youtu.be/IPa9_B9lPB0"
tags:
  - g-skill
  - trident-z
  - supply-chain
  - backdoor
  - twake-desktop
  - malicious-installer
cve: []
severity: High
status: investigating
episode: "IA-015"
pillar: Breaches and incidents
updated: 2026-12-15
draft: false
corrections:
  - date: 2026-12-05
    change: Page created as a draft for a breaking Short. The YouTube link is empty until the video is approved and uploaded.
    reason: Initial draft, awaiting script approval
  - date: 2026-12-05
    change: Added the public YouTube URL and set draft to false.
    reason: Breaking Short published
  - date: 2026-12-07
    change: Added a Dec 7, 2026 addendum on G.SKILL's official security notice, which confirms unauthorized modifications to software download links, says the affected links were removed on Dec 5, 2026 (UTC+8 date), and advises users who downloaded from the official site on or after Nov 30, 2026, not to run those files and to do a clean Windows install if they already did. Updated the Status line, the timeline, the checklist, and the sources. The earlier wording that G.SKILL had not published a statement was true when this page was first published and is left as the Dec 5 record.
    reason: Official G.SKILL security notice, verified Dec 7, 2026
  - date: 2026-12-15
    change: "Added a Dec 15, 2026 update on G.SKILL's replacement security notice: the link-modification window is now Nov 30 to Dec 5, 2026 (UTC+8), more products are listed (WigiDash, Phoenix Blade, RIPJAWS KM570, KM780, MX780, SR910 and SV710 software or firmware), and G.SKILL is reviewing whether member-account and RMA data was accessed. Added a timeline row. Earlier text is unchanged."
    reason: "New information, re-verified against primary sources on Dec 15, 2026"
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against the primary reporting and the vendor's own pages. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** BleepingComputer reports that software download links on G.SKILL's official website were changed to point to a lookalike domain, gskill[.]cfd. It says it independently confirmed that the domain serves malware. The sample it analyzed poses as G.SKILL's Trident Z Lighting Control. It installs a real, signed app called Twake Desktop with a tampered file that runs a JavaScript backdoor.
- **Status:** On Dec 7, 2026, G.SKILL published a security notice confirming unauthorized modifications to software download links on its official website, which redirected users to malicious downloads. It says it removed the affected links on Dec 5, 2026 (UTC+8 date; no time of day is given). Its IT team is investigating. The notice does not say how many users were affected, how the links were changed, or when the change began. No attacker has been named. Update Dec 15, 2026: G.SKILL replaced its notice. The link-modification window is now Nov 30 to Dec 5, 2026 (UTC+8), more products are listed, and the company is reviewing whether member-account and RMA data was accessed. See the Dec 15, 2026 update under Broader context and lessons learned.
- **Do this now:** If you downloaded G.SKILL software from its official site on or after Nov 30, 2026, do not run any installer or executable from that period. If you already ran one, G.SKILL strongly recommends a clean Windows install, because the full extent of what ran is unknown. Change passwords for potentially affected accounts from a separate, trusted device while the affected computer is powered off. Search your drive for a folder named `TechMaxliteTechSoft`. If you never downloaded G.SKILL software from the site in that window, this incident does not touch you.
- **The contrast:** people assume a signed app is a safe app, and that a download from the vendor's own page is safe. Here the signature belongs to the borrowed Twake program, not to the tampered file it loads, and the vendor's page is where the bad links were.

| Dec 1, 2026 | About 3 min | Unknown |
| --- | --- | --- |
| Lookalike domain registered | Backdoor check-in interval | Start date, victim count, entry vector |

## Am I affected?

You may be affected if all of these are true:

- You use Windows. The reported installers are Windows MSI files.
- You downloaded G.SKILL software by clicking a download button on G.SKILL's own site, not from a saved copy or a disc.
- You ran the installer. A ZIP file you downloaded but never opened or ran is not the reported infection path.

The sample BleepingComputer analyzed poses as Trident Z Lighting Control, the utility for Trident Z, Trident Z5, and Ripjaws M5 RGB memory. CyberInsider reports that it checked the page on Dec 4, 2026 and found all four Windows links for that utility (versions 1.00.31, 1.00.35, 1.00.37, and 1.00.38), plus the version 2.01 link for the Ripjaws KM570 RGB keyboard software, pointing at the same domain. BleepingComputer's own analysis covers the lighting installer. The keyboard scope rests on CyberInsider and Cyber Security News, so we treat it as reported, not as BleepingComputer's finding. Treat any other G.SKILL download from the site in the same period with the same caution.

The domain gskill[.]cfd was registered on Dec 1, 2026, so a file that really came from G.SKILL's own server before that date could not have come from it. Whether the links pointed somewhere else earlier has not been reported. G.SKILL's Dec 7, 2026 notice now advises users not to run software downloaded from its official site on or after Nov 30, 2026. That is an official advice window, not a confirmed date for when the links were changed.

You are probably not affected if you never downloaded G.SKILL software from the site, or if you use macOS or Linux, since the reported installers are Windows files. No source reports that the memory modules or keyboards themselves are affected. The reported risk is the Windows installer.

## What happened

On Friday, Dec 4, 2026, a reader told BleepingComputer that software download links on gskill.com pointed to an external domain, gskill[.]cfd. The reader noticed because the uBlock Origin browser extension blocked the domain. The same finding appears in a Reddit thread. The finder reports that the domain was registered through NiceNIC on Dec 1, 2026, that it received a Let's Encrypt certificate the same day, and that it is hosted on a server in Hungary at 91.219.238[.]66. An archived copy of the download page from Nov 23, 2026 shows the files were then hosted on G.SKILL's own domain.

BleepingComputer says it independently confirmed that the links had been modified and that the external domain was distributing malware. It says the links point to ZIP archives that hold an unsigned MSI installer. CyberInsider independently reports that it verified the links the same day, and says one Reddit user noticed a download of about 105 MB where G.SKILL's page listed 7.5 MB.

BleepingComputer contacted G.SKILL and had not received a response when it published. Neowin says it reached out to G.SKILL, and CyberInsider says it found no public statement. On Dec 5, 2026 we checked G.SKILL's home page and download pages and found no incident notice. The Trident Z Lighting Control page we fetched then listed only a 2019 user guide, with none of the four software versions that other outlets saw on Dec 4. A page change is not a statement. It does not show how the links were changed, when, or whether any other downloads were affected.

How the links were changed, when the change began, how many people ran the installers, and what the attackers did afterward are not public. That was still true after the company's Dec 7, 2026 notice, which confirms the link changes and the removal of the affected links, but does not answer those questions.

On Dec 7, 2026, G.SKILL published a security notice. It says it identified unauthorized modifications to software download links on its official website, which redirected users to malicious downloads. It says it removed the affected links on Dec 5, 2026 (UTC+8 date). The notice does not give a time of day, so this page does not convert that date to UTC. The company says its IT team is investigating and will provide further updates.

The same notice advises users who downloaded software from the official G.SKILL website on or after Nov 30, 2026, not to run any installers or executable files from that period, and to change passwords for potentially affected accounts using a separate, trusted device while the affected computer is powered off. For users who already downloaded and ran files from that period, the company strongly recommends a clean installation of Windows, "as the full extent of any additional commands executed or malware deployed on affected devices remains unknown." That Nov 30, 2026 start date is the company's advice window. It is not a confirmed date for when the links were changed.

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Nov 23, 2026 | Time of day not published. An archived page copy shows the files hosted on G.SKILL's own domain. | BleepingComputer (archived copy) |
| Nov 30, 2026 | Time of day not published. The company later advises not to run official-site downloads from this date onward. | G.SKILL security notice (Dec 7, 2026) |
| Dec 1, 2026 | Time of day not published. The lookalike domain gskill[.]cfd is registered through NiceNIC. | Reader report via BleepingComputer; Neowin |
| Dec 4, 2026 | Time of day not published. A reader reports the download links point to gskill[.]cfd. | BleepingComputer |
| Dec 4, 2026 | Time of day not published. BleepingComputer confirms the modified links and malware at the domain. | BleepingComputer |
| Dec 4, 2026, 20:07 | A public DNS blocklist request quotes the Reddit report and asks to block gskill[.]cfd. | hagezi/dns-blocklists issue 12738 |
| Dec 4, 2026 | Time of day not published. CyberInsider reports four Trident Z links and one keyboard link point there. | CyberInsider |
| Dec 4, 2026 | Time of day not published. G.SKILL had not responded to BleepingComputer at publication. | BleepingComputer |
| Dec 5, 2026 | Time of day not published. UTC+8 date, not converted. The company says it removed the affected download links. | G.SKILL security notice |
| Dec 7, 2026 | Time of day not published. G.SKILL publishes a security notice confirming the unauthorized download-link changes. | G.SKILL security notice |
| Dec 15, 2026 | Time of day not published. G.SKILL replaces its Dec 7 notice: window Nov 30 to Dec 5, more products. | G.SKILL security notice (Dec 15, 2026) |

## Scope and impact

This is a scoped incident, not a confirmed data take. The table separates what is confirmed from what is reported once, and from what is unknown.

| Item | State | Who says so |
| --- | --- | --- |
| Download links changed to gskill[.]cfd | Confirmed independently | BleepingComputer; CyberInsider |
| Trident Z Lighting Control, four listed versions | Links pointed at the domain on Dec 4 | CyberInsider; Cyber Security News, citing International Cyber Digest |
| Ripjaws KM570 RGB keyboard software 2.01 | Link pointed at the domain on Dec 4; sandbox testing also flagged an installer for it | CyberInsider; Cyber Security News |
| Mouse and headset drivers | Reported by PCMag only, not independently confirmed here | PCMag, via a syndicated excerpt |
| When the links changed | Unknown. The company gives a removal date of Dec 5, 2026 (UTC+8) and an advice window starting Nov 30, 2026, not a start date for the change. | BleepingComputer; G.SKILL security notice |
| How many people ran the installers | Unknown. The company's notice does not give a number. | BleepingComputer; G.SKILL security notice |
| How the site was compromised | Unknown. The Dec 7 G.SKILL notice does not describe how the links were changed. | BleepingComputer; G.SKILL security notice |
| What else the attackers sent to infected PCs | Unknown | BleepingComputer |
| Who is behind it | Not attributed | No source attributes it |

Two user reports are unconfirmed. One Reddit user reported unfamiliar startup entries, including one named PiCoor.exe, and another reported unauthorized Google account activity after encountering the installer, according to CyberInsider. CyberInsider says the cause of the account activity, and whether the malware stole credentials or session data, remain unconfirmed. We do not link that activity to this malware.

Sandbox reports cited by CyberInsider and Cyber Security News identify a loader family called HijackLoader in samples tied to these downloads. BleepingComputer describes a JavaScript backdoor delivered through Twake Desktop. The two descriptions have not been reconciled, and they may describe different stages. This page uses BleepingComputer's description and does not name a malware family.

## Technical breakdown

The reported chain, per BleepingComputer, has five steps:

1. A download button on G.SKILL's page points to gskill[.]cfd instead of G.SKILL's own server.
2. The download is a ZIP that holds an unsigned MSI. It installs files into a folder named `TechMaxliteTechSoft` and launches the installed software automatically.
3. The installed software includes Twake Desktop, a legitimate cloud file-sync app. Its executable carries a valid signature from Cozy Cloud, and the attackers did not modify it.
4. Instead, they modified the app's `app.asar` archive in its `resources` subfolder. It holds a trojanized `gui/main.js` that `Twake.exe` loads on launch, so the malicious script runs inside a signed program.
5. The script sets the program to start at Windows logon, generates a unique ID for the device, and connects to `privatel11ayer[.]com`. It sends the computer name, the Windows username, the victim ID, and what appear to be campaign identifiers. It then checks for new commands about every three minutes.

The campaign identifier `gskill03` is stored in a text file bundled with the installer. BleepingComputer says it likely lets the operators track infections that came from G.SKILL's site. The backdoor can run JavaScript sent by the operators and download and launch additional malware. What it was used to deliver is not known.

The key point is where the signature sits. The signature covers the Twake executable. It does not cover the tampered archive that the executable loads, or the unsigned MSI that installs both. A check that only asks "is the executable signed?" passes.

| Indicator | Type | Source note |
| --- | --- | --- |
| gskill[.]cfd | Domain serving the installers, registered Dec 1, 2026 | BleepingComputer |
| 91.219.238[.]66 | IP address hosting it, in Hungary | BleepingComputer |
| privatel11ayer[.]com | Command-and-control domain | BleepingComputer |
| TechMaxliteTechSoft | Install folder name | BleepingComputer |
| gskill03 | Campaign ID in a bundled text file | BleepingComputer |
| bf878c05d10404c1f778c4e72771f7dd3d5488e008ad1c1ad80fd6e21f556d29 | SHA-256 of the modified `app.asar` | VirusTotal link in the BleepingComputer article |
| 9ee40187db95128483518fb102b432e15ee9383c404342733c666a8d11d3d281 | SHA-256 of the trojanized `gui/main.js` | VirusTotal link in the BleepingComputer article |

A note on the hashes: they come from the two VirusTotal links in BleepingComputer's article. Our tools could not read those link targets directly. The values match what DigiAlps and ThreatTicker each copied from those links. Check them against the article before you block or alert on them.

We are not publishing exploit details, and none are needed to defend against this.

## Detection and indicators

Start with the install folder, the startup entries, and network logs. Absence of these is not proof of a clean PC, because the attackers could have added other tools.

- **Folder.** Search every drive for a folder named `TechMaxliteTechSoft`.
- **Startup.** Open Task Manager, go to the Startup apps tab, and look for Twake or Twake Desktop that you did not install on purpose. One Reddit user also reported an entry named PiCoor.exe, which is unconfirmed.
- **Network.** Search DNS, proxy, and firewall logs for `gskill[.]cfd`, `privatel11ayer[.]com`, and `91.219.238[.]66`. A lookup of the command-and-control domain suggests the malware ran and tried to check in.
- **Download history.** Search browser history and your Downloads folder for a ZIP from `gskill[.]cfd`, and for an MSI of about 105 MB where G.SKILL lists a few megabytes.
- **Hashes.** Search endpoint tools for the two SHA-256 values in the table above.

> **A real G.SKILL utility on the PC proves nothing.** CyberInsider cites a Reddit user who reports that the modified package also installed the real lighting utility, so the software can look normal.

A command to search for the folder, written by us and not published by BleepingComputer (it can take a while on a large drive):

```console
Get-ChildItem -Path C:\ -Directory -Recurse -Filter TechMaxliteTechSoft -ErrorAction SilentlyContinue
```

Published indicators, defanged:

```text
domain  gskill[.]cfd
ip      91.219.238[.]66
domain  privatel11ayer[.]com
sha256  bf878c05d10404c1f778c4e72771f7dd3d5488e008ad1c1ad80fd6e21f556d29  app.asar
sha256  9ee40187db95128483518fb102b432e15ee9383c404342733c666a8d11d3d281  gui/main.js
```

## Protect yourself roadmap

### Individuals and families

1. If you downloaded software from the official G.SKILL website on or after Nov 30, 2026, do not run any installer or executable from that period. The company says it removed the affected links on Dec 5, 2026 (UTC+8 date). It has not said the site is fully clear, and its IT team is still investigating, so check that a download link stays on gskill.com before you click.
2. If you already ran a download from that period, or if you installed G.SKILL lighting or keyboard software from its site in that window, search for the `TechMaxliteTechSoft` folder and check your startup apps.
3. If you find the folder or a suspicious startup entry, or if you already ran a file from that period, treat the PC as compromised. Disconnect it from the network. Change passwords for potentially affected accounts using a separate, trusted device while the affected computer is powered off, starting with email, banking, and anything that holds money, and revoke unfamiliar sessions.
4. If you downloaded and ran files from that period, G.SKILL strongly recommends a clean Windows install, because the full extent of what ran is unknown. BleepingComputer had already called a clean install the ideal fix for a compromised PC.
5. If you have not found anything, run a full security scan anyway. A clean scan does not clear a PC that ran an installer from that period.

### Small business

1. Ask staff and check your machines for G.SKILL RGB lighting or keyboard software. It is common on gaming and workstation builds.
2. Block `gskill[.]cfd`, `privatel11ayer[.]com`, and `91.219.238[.]66` at your DNS or firewall.
3. Isolate any machine with the folder or the hashes, change the passwords used on it from a clean device, and rebuild it.
4. Tell staff to get vendor software only from the vendor's own domain, and to ask IT before running an installer that is much larger than the page says.

### Enterprise

1. Hunt for the folder, the two hashes, and connections to the three network indicators across the fleet. Search DNS history back to Dec 1, 2026, and treat any hit as a possible infection.
2. Preserve the MSI, the ZIP, and the modified `app.asar` for analysis before you reimage an affected host.
3. Review how users get vendor utilities. Consider an allowlist for installers and a rule that flags an unsigned MSI that drops a signed executable from another vendor.
4. If a host ran the installer, rotate the credentials and session tokens used on it, and review sign-ins from that account.

### What not to panic about

- If you never downloaded G.SKILL software from the official site on or after Nov 30, 2026, this incident does not touch you.
- No source reports that G.SKILL memory or keyboards are infected. The reported risk is the Windows installer.
- Twake Desktop is a real app. This incident reuses its signed executable. It does not show that Twake itself is unsafe. If you use Twake on purpose, the reported malicious copy lives in a folder named `TechMaxliteTechSoft`.
- The ZIP alone is not the infection. Delete a downloaded archive you have not run, and do not open it.

## Broader context and lessons learned

This is a supply-chain style attack on a download page rather than on a product. The attackers did not need to break G.SKILL's software. They needed to change where a button points. The same trick works on any vendor page that links to files hosted elsewhere.

The signed-executable detail is the lesson for defenders. A valid signature tells you who built one file, not what that file loads. Here the loaded archive was tampered with, and the installer around it was unsigned.

Three habits catch this kind of link swap. Read the domain in the download address. Compare the file size with what the page lists. Treat an installer that is far larger than expected as a reason to stop. A reader caught this one only because a browser extension blocked the domain.

Cyber Security News notes a separate case in which Q-Dir and DesktopOK installers reached users through official download channels. We have not verified that report, and we do not tie it to this incident.

This page now includes a Dec 7, 2026 addendum on G.SKILL's official security notice. We will add another update if the company gives a victim count, says how the links were changed, or names an attacker.

> **Update Dec 15, 2026 (G.SKILL replaces its Dec 7 notice):** G.SKILL posted an updated security notice dated Dec 15, 2026 (a UTC+8 date; no time of day), which says it "replaces the notice posted on December 7, 2026" and will be updated as the investigation continues ([G.SKILL security notice](https://www.gskill.com/community/1502239313/1796637082/G.SKILL-Issues-Security-Notice-Regarding-Website-Software-Downloads)).
>
> - **A bounded window.** G.SKILL now says: "Between November 30, 2026, and December 5, 2026 (UTC+8), some download links pointed to malicious files hosted on a fraudulent lookalike domain, gskill.cfd." It removed software download functions on Dec 5, 2026 (UTC+8), and downloads stay suspended. It says these dates come from its investigation to date and may be revised.
> - **More products named.** Besides Trident Z Lighting Control (versions 1.00.31 through 1.00.38), the notice lists WigiDash software (v1.0.8755.30239 through v1.2.9760.30359), the Phoenix Blade toolbox and driver (v1.0, r1709 and r2321), RIPJAWS KM570 and KM780 keyboard software (versions 0.90 and 2.00 through 2.04), RIPJAWS MX780 mouse software (0.78, 1.01 and 1.03), RIPJAWS KM570 MX keyboard firmware (v21), RIPJAWS SR910 software (0.1.0.19) and RIPJAWS SV710 software (0.1.0.18). It adds "any other software or driver downloaded from gskill.com during this period."
> - **Company data under review.** G.SKILL says it is investigating whether information on its own systems, "including gskill.com member account information and product return (RMA) requests, was accessed." It says: "We have not confirmed any such access to date." If it finds personal information was affected, it says it will notify people and authorities as required by law.
> - **Still open.** G.SKILL says it is "still confirming how the links were changed and whether any other part of our systems was affected." The notice repeats the signs to check for: an installer of about 105 MB (the genuine Trident Z Lighting Control download is about 7.5 MB), a download history showing gskill.cfd, and startup entries named "Twake Desktop" or "PiCoor.exe." It warns that a clean antivirus scan may not mean a computer is safe, and that anyone who ran the file should reinstall Windows after securing their accounts from a clean device.
>
> The Dec 7, 2026 addendum above describes the earlier notice. We name no attacker and do not guess at one.

## Free tools, trainings, and runbooks

- [Microsoft Sysinternals Autoruns](https://learn.microsoft.com/en-us/sysinternals/downloads/autoruns) lists everything that starts at logon, including entries Task Manager does not show.
- [Create Windows 11 installation media](https://www.microsoft.com/en-us/software-download/windows11) for a clean install.
- [VirusTotal](https://www.virustotal.com/) to look up a file hash.
- [Windows Security help from Microsoft](https://support.microsoft.com/en-us/windows/stay-protected-with-windows-security-2ae0363d-0ada-c064-8b56-6a39afb6a963) for scans, including an offline scan.
- [CISA #StopRansomware Guide](https://www.cisa.gov/resources-tools/resources/stopransomware-guide) for an organization's incident-response checklist, which also fits a backdoor on a workstation.

## Sources

### Cited and authoritative

1. [BleepingComputer, "G.SKILL website hacked to distribute malware in software downloads" (Dec 4, 2026)](https://www.bleepingcomputer.com/news/security/gskill-website-hacked-to-distribute-malware-in-software-downloads/). Used for: the independent confirmation, the lookalike domain, the unsigned MSI, the Twake Desktop mechanism, the command-and-control domain, the `gskill03` campaign ID, the three-minute check-in, the unknown scope, the lack of a G.SKILL response, and the response advice. Also the source of the two VirusTotal hashes.
2. [CyberInsider, "G.Skill's official download pages link to malware-laced Windows installers" (Dec 4, 2026)](https://cyberinsider.com/g-skills-download-pages-malware-windows-installers/). Used for: the four Trident Z versions and the Ripjaws KM570 link, the 105 MB versus 7.5 MB size gap, the Reddit user reports, the unconfirmed account-activity report, and the sandbox reports of HijackLoader.
3. [Neowin, "G.Skill software download site hacked, distributes backdoor malware" (Dec 4, 2026)](https://www.neowin.net/news/gskill-software-download-site-hacked-distributes-backdoor-malware/). Used for: a second outlet's account of the reader report, the Dec 1 registration and certificate, and that G.SKILL had not responded.
4. [Cyber Security News, "G.SKILL's Official Website Hacked to Deliver Windows Malware Via Software Downloads" (Dec 5, 2026)](https://cybersecuritynews.com/g-skills-official-website-hacked/). Used for: International Cyber Digest's check of all four Trident Z links, the HijackLoader caveat that the findings do not show every installer carried the same payload, and the statement that Dec 4 checks show where links pointed that day, not when they changed.
5. [G.SKILL, Trident Z / Trident Z5 / Ripjaws M5 RGB Family lighting control download page](https://www.gskill.com/download/1502180912/1551690847/Trident-Z--Trident-Z5--Ripjaws-M5-RGB-Family). Used for: the vendor page's own state when we fetched it on Dec 5, 2026, and the absence of an incident notice on G.SKILL's pages.
6. [Reddit, r/pcmasterrace, "Heads up: Downloads from GSkill.com appear to be compromised" (Dec 4, 2026)](https://www.reddit.com/r/pcmasterrace/comments/1ycxe6x/heads_up_downloads_from_gskillcom_appear_to_be/). Used for: the original user report, the Dec 1 registration and same-day certificate, the Hungary hosting, and the uBlock Origin detail.
7. [hagezi/dns-blocklists, issue 12738, "gskill.cfd"](https://github.com/hagezi/dns-blocklists/issues/12738). Used for: a public record, with a UTC timestamp of Dec 4, 2026, 20:07, that the report was circulating, and the quoted Reddit text.
8. [G.SKILL, "G.SKILL Issues Security Notice Regarding Website Software Downloads" (Dec 7, 2026)](https://www.gskill.com/community/1502239313/1796637082/G.SKILL-Issues-Security-Notice-Regarding-Website-Software-Downloads). Used for: the company's confirmation of unauthorized modifications to software download links on its official website, which redirected users to malicious downloads; the statement that it removed the affected links on Dec 5, 2026 (UTC+8 date); that its IT team is investigating; the advice that users who downloaded software from the official site on or after Nov 30, 2026, should not run installers or executables from that period; that passwords for potentially affected accounts should be changed from a separate, trusted device while the affected computer is powered off; and the strong recommendation of a clean Windows install if those files were already run, because the full extent of what ran is unknown. The notice does not state how many users were affected.

### Research and inspiration

- [DigiAlps, "G.SKILL Website Hacked: What to Check and Do Now"](https://digialps.com/gskill-website-hacked-malware-lighting-software/). Independent copy of the two VirusTotal hashes, and a Dec 5 check that found no G.SKILL statement.
- [ThreatTicker, "G.SKILL download site hijacked to push a JavaScript backdoor"](https://threatticker.com/news/g-skill-download-site-hijacked-to-push-a-javascript-backdoor-to-anyone-fetching). Second independent copy of the hashes.
- [InfraStack, G.SKILL website hacked entry](https://infrastack.ai/live/CMP-202612-xqz4f2). Aggregator that lists Triage sandbox hashes for the MSI files. Not used for any claim here.
- [HOL, "Hackers rewrote the download links on G.SKILL's own website"](https://hol.org/blog/gskill-website-downloads-malware). Notes a second server name from a community report. Unconfirmed, so not listed as an indicator.
- [Threadlinqs, TL-2026-7542](https://intel.threadlinqs.com/threat/TL-2026-7542). Detection rule ideas and a summary of the BleepingComputer account.
- [IT Business Digest, "Trident Z Lighting Control software: is the download safe?"](https://itbusinessdigest.com/gskill-trident-z-lighting-control-malware/). Version and release-date list of the four listed downloads.
- [CyberSixt, "G.SKILL website hack swaps RGB software downloads for malware"](https://cybersixt.com/originals/gskill-website-hack-malware). Summary of the CyberInsider verification.
- [NEXSIGHT CYBER WIRE, G.SKILL download tampering (Japanese)](https://cyber.nexsight.co/articles/2026/12/05/gskill-official-downloads-hijacked-windows-backdoor-2026-12-05/). A Dec 5 check of the links, and the urlscan observation of the roughly 110 MB ZIP.
- [Help Desk Geek, "Attackers alter G.SKILL download links to distribute a Windows backdoor"](https://helpdeskgeek.com/gskill-download-links-windows-backdoor/). Plain-language checks and the PCMag mouse and headset report.
- [CIO Monitor, "G.SKILL Website Hacked to Distribute Twake Backdoor"](https://ciomonitor.com/articles/g-skill-site-hacked-download-links-pushed-signed-twake-backdoor). Plain-language summary of the Twake mechanism.
- [Beloud, PCMag excerpt, "G.Skill's Site Appears to Have Been Hijacked to Serve Malware"](https://www.beloud.com/news/150862248). Excerpt of PCMag's report on mouse and headset drivers. The PCMag article itself was not read.
- [IPCRIME, "G.SKILL software download links delivered malicious Windows installers"](https://www.ipcrime.com/2026/12/04/gskill-download-page-malicious-windows-installers-december-4/). Summary of the BleepingComputer verification.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 5, 2026 | Page created as a draft for breaking Short episode IA-015. The YouTube link is empty. | Initial draft, awaiting script approval and a video URL |
| Dec 7, 2026 | Added an addendum on G.SKILL's Dec 7, 2026 security notice, which confirms unauthorized modifications to software download links, says the affected links were removed on Dec 5, 2026 (UTC+8 date), and advises users who downloaded from the official site on or after Nov 30, 2026, not to run those files and to do a clean Windows install if they already did. Updated the Status line, the timeline, the checklist, and the sources. The earlier wording that G.SKILL had not published a statement was true when this page was first published and is left as the Dec 5 record. | Official G.SKILL security notice, verified Dec 7, 2026 |
| Dec 15, 2026 | Added a Dec 15, 2026 update on G.SKILL's replacement security notice: the link-modification window is now Nov 30 to Dec 5, 2026 (UTC+8), more products are listed (WigiDash, Phoenix Blade, RIPJAWS KM570, KM780, MX780, SR910 and SV710 software or firmware), and G.SKILL is reviewing whether member-account and RMA data was accessed. Added a timeline row. Earlier text is unchanged. | New information, re-verified against primary sources on Dec 15, 2026 |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-015. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

Times on this page are UTC only. Update Dec 15, 2026: added a dated update on G.SKILL's replacement security notice and one timeline row, checked against the notice on Dec 15, 2026. Last updated Dec 7, 2026, to record G.SKILL's official security notice, including the Dec 5, 2026 (UTC+8 date) link removal and the Nov 30, 2026 advice window. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
