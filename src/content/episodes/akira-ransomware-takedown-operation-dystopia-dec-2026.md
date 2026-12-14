---
title: "Police hit 300+ Akira ransomware servers. What that stopped, and what it didn't"
date: 2026-12-14
slug: akira-ransomware-takedown-operation-dystopia-dec-2026
summary: "On Dec 9, 2026, police and prosecutors in 12 countries, coordinated by Europol and Eurojust, hit the infrastructure of the Akira ransomware group. Officials announced it on Dec 14, 2026: more than 300 servers and domains seized or disrupted, more than 750 servers copied as evidence, one suspect arrested in Romania, and more than 1,650 potential victims warned. The Justice Department says about $3 million in USDT was seized and ties Akira to at least 1,830 confirmed US attacks and about $400 million in ransoms. Officials call it a disruption. Infosecurity Magazine reports Akira's leak site kept listing victims after the action, which is unverified."
youtube: "https://youtu.be/0cgXbD7RxAM"
tags:
  - akira
  - ransomware
  - law-enforcement
  - takedown
  - europol
  - eurojust
cve: []
severity: Medium
status: confirmed law-enforcement disruption of part of the group's infrastructure; the group is reported to still be posting victims
episode: "IA-071"
pillar: Incidents and breaches
updated: 2026-12-14
draft: false
corrections:
  - date: 2026-12-14
    change: Page created for breaking long-form IA-071.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against the Justice Department, Europol and Eurojust releases, CISA's Akira advisory, and independent coverage. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** On Dec 9, 2026, police and prosecutors in 12 countries, coordinated by Europol and Eurojust, hit the infrastructure of the Akira ransomware group. Officials announced it on Dec 14, 2026. They say more than 300 servers and domains were seized or disrupted, more than 750 servers were imaged, and one suspect was arrested in Romania (sources 1, 2, 3).
- **Status:** a disruption, in the officials' own word, not an end. Eurojust says authorities "removed or inhibited part of the infrastructure." Infosecurity Magazine reports that a threat-intelligence account saw Akira's leak site list new US victims on Dec 10 and Dec 12, 2026. Those are the group's own claims and are unverified (sources 3, 10).
- **The money:** the Justice Department says the US seized about $3 million in USDT. Europol and Eurojust say more than 3 million euros in crypto and regular currency was seized. The releases do not say whether these are the same funds (sources 1, 2, 3).
- **Do this now:** if you run VPNs, firewalls or backup servers, apply updates for known exploited bugs on anything facing the internet, require multifactor authentication on VPN and remote access, and keep one backup offline. That is CISA's advice for Akira, and the takedown does not change it (source 6).
- **The contrast:** it is easy to hear "takedown" and assume the threat is over. The officials say they disrupted part of the infrastructure and report one arrest. They do not say Akira has stopped (sources 1, 2, 3, 10).

| 1,650+ | 1,830 | About $400 million |
| --- | --- | --- |
| Potential victims warned, per the Justice Department | Confirmed US attacks Akira is believed responsible for | Ransoms the FBI estimates US victims paid |

## Am I affected?

**You may be, directly, if your organization was an Akira victim or was among the more than 1,650 potential victims warned.** Eurojust says victims were notified by their national authorities and given advice on what to do. Europol says Germany sent the notices (sources 2, 3).

- **You were warned:** treat it as real, and verify it through the agency's published contact before you act on a message. Scammers can impersonate agencies.
- **You work for, study at, or were treated by an organization Akira hit:** the Justice Department lists school districts, hospitals, financial institutions and critical infrastructure among Akira's US targets. Data stolen in those attacks may already be in the group's hands. Check any breach notice you received, and use unique passwords (source 1).
- **You run a business that uses a VPN, firewall or backup server:** these are the doors CISA says Akira uses most. The takedown does not close them (source 6).
- **You do not fit any of these:** there is nothing to do because of the takedown itself.

## What happened

Europol says joint actions on Dec 9, 2026 targeted Akira, which it links to thousands of ransomware attacks across Europe, North America and Asia. It calls this the first broadly coordinated action against the group. Europol lists participating authorities in Finland, France, Germany, Italy, Japan, the Netherlands, Poland, Romania, Sweden, Switzerland, the United Kingdom and the United States. Its detailed participant list, the Justice Department's list and Group-IB's release also include Singapore. Eurojust and CyberScoop say 12 countries, and Group-IB says 13 (sources 2, 3, 8, 9).

The investigation ran about three years. Eurojust says it began coordinating the case on a Swedish initiative and set up a joint investigation team that it calls one of the largest in its history. The Justice Department says the US part began with a ransomware attack on an Idaho-based company and grew as investigators found similar intrusions (sources 1, 3).

On action day, the releases agree on the main results: one suspect arrested in Romania, more than 300 servers and domains seized or disrupted, more than 750 servers imaged, and more than 600 notices to hosting providers about other suspected servers. Europol adds that logs, cryptocurrency wallets and communications linked to Akira were recovered as evidence (sources 1, 2, 3).

Officials also describe the group. The Justice Department cites unsealed court documents that describe a Russia-based group led by former Conti ransomware leaders, and lists brands used in earlier ransom notes: Conti, Karakurt, Royal, TommyLeaks and SchoolBoys. Europol is more careful. It says Akira shares operational traits and members with Conti, Karakurt and Schoolboys, is likely based in Russia, and has a few suspects at its core. It says key actors have been identified. No source names any member of Akira as charged in this action (sources 1, 2).

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Not published | Akira activity begins in spring 2023: March per Europol and CISA, April per the Justice Department. | Europol, CISA, DOJ |
| Apr 18, 2024 | Time of day not published. CISA, the FBI and partners publish the first Akira advisory, AA24-109A. | CISA |
| Nov 13, 2025 | Time of day not published. CISA updates the advisory with new tactics, including Nutanix AHV encryption. | CISA |
| Not published | From November 2025, officials warn victims; 1,650+ are warned in all, 1,000+ of them in the US. | DOJ, Europol |
| Dec 9, 2026 | Time of day not published. Coordinated action day: an arrest in Romania, servers seized, disrupted and imaged. | Europol, Eurojust, DOJ |
| Dec 10, 2026 | Time of day not published. A threat-intelligence account reports a US victim listed on Akira's leak site. | Infosecurity Magazine |
| Dec 12, 2026 | Time of day not published. The same account reports two more US victims listed. Unverified claims. | Infosecurity Magazine |
| Dec 14, 2026 | Time of day not published. Europol publishes its release on the operation. | Europol |
| Dec 14, 2026, 15:10 | Eurojust announces the action on X. | Eurojust |
| Dec 14, 2026, 16:28 | The Justice Department's Criminal Division announces the operation on X. | DOJ Criminal Division |

**What people assume versus what the record says.**

- **Assumed:** when police take down a ransomware gang, the gang is gone.
- **The record:** officials describe a disruption of part of the infrastructure and one arrest. They say key actors have been identified, but they report no arrest of the group's core. Infosecurity Magazine reports new leak-site listings after the action (sources 1, 2, 3, 10).

## Scope and impact

This table keeps what each source says apart, because the figures measure different things.

| Item | State | Who says so |
| --- | --- | --- |
| Countries | 12 (Europol, Eurojust, CyberScoop). Singapore also appears in participant lists. Group-IB says 13 | Europol, Eurojust, Group-IB |
| Servers and domains seized or disrupted | More than 300 | DOJ, Europol, Eurojust |
| Servers imaged (copied) | More than 750 | DOJ, Europol, Eurojust |
| Notices to hosting providers | More than 600 | DOJ, Europol |
| Arrests | One suspect, in Romania, suspected of providing bulletproof hosting. Not named | DOJ, Europol, Eurojust |
| Money seized | About $3 million in USDT (US seizure, DOJ). More than 3 million euros in crypto and fiat (Europol, Eurojust). Not stated to be the same funds | DOJ, Europol, Eurojust |
| Victims warned | More than 1,650 worldwide since November 2025, more than 1,000 in the US. The FBI says dozens of US victims avoided encryption | DOJ, Europol |
| US attacks | At least 1,830 confirmed. Targets include school districts, hospitals, financial institutions and critical infrastructure | DOJ |
| US ransom paid | Roughly $400 million, an FBI estimate as of December 2026 | DOJ |
| Worldwide extortion | About 355 million euros in total, about 224 million euros since September 2025. More than 12,000 victim businesses identified | Europol |
| Reporting rate | Fewer than 20 percent of victims report attacks to police | Europol, Eurojust |
| Akira still active | Infosecurity Magazine reports new leak-site listings on Dec 10 and Dec 12, 2026, citing a threat-intelligence account. Unverified | Infosecurity Magazine |
| Decryptor, deleted stolen data | Not mentioned in any release | None |

## Technical breakdown

Two things are described in the sources: the infrastructure police hit, and how Akira gets into networks.

**The infrastructure.** Europol says Akira's infrastructure was rented through a public-facing front, that cryptocurrency tracing helped uncover it, and that evidence suggests the person arrested in Romania likely built it. It describes infrastructure spanning hundreds of servers in 25 countries. Bitdefender, which worked with the investigators, defines a bulletproof hosting provider as one that rents out servers to criminals and ignores complaints and takedown requests, so the services running on them stay online (sources 2, 7).

**What police did to it.** Servers were seized, disrupted or imaged. Imaging is copying a server's contents, which gives investigators logs, wallets and communications as evidence. The Justice Department also says it sent more than 600 notices to internet providers about other servers suspected of being used by Akira, in violation of the providers' terms of service (sources 1, 2).

**How Akira attacks, per CISA's advisory (revised Nov 13, 2025).**

| Stage | What CISA, the FBI and partners report |
| --- | --- |
| Initial access | VPN services without multifactor authentication, stolen or brute-forced VPN credentials, and known bugs such as CVE-2024-40766 (SonicWall) and CVE-2023-27532 and CVE-2024-40711 (Veeam). Also spearphishing, password spraying and exposed remote services |
| Persistence and discovery | New domain accounts, in some cases an administrator account named itadm. Credential-dumping and network-scanning tools |
| Defense evasion | Disabling or removing security software, and abusing remote access tools |
| Exfiltration | File-transfer tools such as WinSCP and Rclone. In some incidents data left in just over two hours after first access |
| Impact | Double extortion: encrypt files and threaten to publish stolen data, with a Tor negotiation site. Windows, Linux and VMware ESXi systems, and Nutanix AHV virtual machines in a June 2025 incident |

Group-IB adds that Akira has broken in through unpatched edge devices such as Cisco and SonicWall firewalls, and that its ransom note asked victims whether they had cyber insurance (sources 6, 8).

**No attack instructions here.** This page does not say how to run or evade any of these tools.

## Detection and indicators

CISA lists these published indicators and behaviors. Check for them, and treat any match as an incident:

- **File extensions** added to encrypted files: .akira, .powerranges, and with the newer variant .akiranew or .aki.
- **Ransom note names:** fn.txt or akira_readme.txt, in the drive root and in user home folders.
- **Unexpected accounts:** new domain or administrator accounts nobody remembers creating, including one named itadm.
- **Remote access tools** nobody approved, such as AnyDesk, LogMeIn or Cloudflare Tunnel, and security software that stopped or was removed.
- **Large outbound transfers** to file-sharing or cloud storage services from servers that do not normally send data out.
- **Deleted shadow copies** on Windows servers.

> If you find signs of Akira, isolate the affected systems, keep logs, and report to the FBI at ic3.gov and to CISA. Europol and Eurojust ask victims to report incidents, and they say fewer than 20 percent do.

## Protect yourself roadmap

### Individuals and families

1. If your employer, school or health provider tells you it was hit, read the notice, and use a unique password on every account.
2. Treat unexpected messages about this takedown, or a "police warning", as suspect until you verify them through the agency's published website or phone number.
3. Follow the steps in any breach notice you receive, such as the credit monitoring it offers. Nothing in the releases says personal data from this operation was exposed.

### Small business

1. **Turn on multifactor authentication** for your VPN, remote access and email (source 6).
2. **Install updates on routers, firewalls and VPN devices.** Akira's usual way in is unpatched edge devices and stolen logins (sources 6, 8).
3. **Keep one backup offline,** and test restoring from it.
4. **If you receive a law-enforcement warning,** confirm it through the agency's published contact, then act the same day. The FBI says dozens of US victims avoided encryption because they were warned (source 1).

### Enterprise

1. **Patch known exploited vulnerabilities first,** starting with internet-facing systems, and use phishing-resistant MFA, especially on VPNs (source 6).
2. **Audit accounts.** Look for new domain or administrator accounts, limit admin privileges, and use time-limited access (source 6).
3. **Protect the hypervisor and backups.** Akira has encrypted VMware ESXi and Nutanix AHV virtual machines. Keep backups encrypted, immutable and covering the whole environment (source 6).
4. **Watch for data leaving.** CISA reports exfiltration in just over two hours in some cases, so alert on large transfers and remote-access tools (source 6).
5. **Report.** Reporting helps investigators, and Europol and Eurojust say most victims do not (sources 2, 3).

### What not to panic about

- **"The takedown means my files are safe now."** Nothing in the releases says stolen data was deleted or that victims can decrypt files. The takedown does not undo past attacks.
- **"Akira is finished."** Officials call it a disruption. Infosecurity Magazine reports new leak-site listings after the action.
- **"Everyone got a warning."** More than 1,650 were warned out of more than 12,000 identified victim businesses (sources 1, 2, 10).
- **"The $3 million is everything they had."** US victims alone are estimated to have paid about $400 million (source 1).

## Broader context and lessons learned

Akira is one of several brands officials link together. The Justice Department says the organization previously used the Conti, Karakurt, Royal, TommyLeaks and SchoolBoys names in ransom notes, and Europol links Conti, Karakurt and Schoolboys to a Russian-speaking group it calls Wizard Spider. CISA has published advisories on Karakurt, Royal (now BlackSuit) and Conti before. The pattern is a group that changes names and keeps people (sources 1, 2, 12, 13, 14).

The structure matters. Europol says Akira does not lease its ransomware to affiliates the way many groups do. Members are hired, vetted and given roles, and revenue is pooled for infrastructure and recruiting. That makes the hosting and money trail more valuable to police, and it also means the arrested hosting provider served other criminal groups, which Bitdefender says widens the effect of the arrest (sources 2, 7).

Two kinds of action stand out. One is disruption of servers and money. The other is warning victims before encryption. The FBI says dozens of US victims avoided encryption entirely because of warnings. The releases do not say how investigators knew whom to warn, or what happened to the rest of the 1,000 or more US victims who were notified (source 1).

Open questions: who the arrested suspect is, whether Akira's leak site and negotiation pages are down or being rebuilt, whether others will be charged, whether the $3 million in USDT and the 3 million euros are the same funds, and whether any decryptor or deleted-data announcement follows. We will add a dated update if officials answer these.

## Free tools, trainings, and runbooks

- [CISA #StopRansomware Guide](https://www.cisa.gov/resources-tools/resources/stopransomware-guide). A checklist for preventing and responding to ransomware.
- [CISA: I've Been Hit By Ransomware](https://www.cisa.gov/stopransomware/ive-been-hit-ransomware). First steps and reporting paths if you are a victim.
- [FBI Internet Crime Complaint Center](https://www.ic3.gov/). Where US victims report ransomware.
- [No More Ransom](https://www.nomoreransom.org/). Europol-backed decryption help for some ransomware families. No Akira decryptor has been announced.
- [MITRE ATT&CK: Akira](https://attack.mitre.org/software/S1129/). A technique map for defenders.

## Sources

### Cited and authoritative

1. [U.S. Department of Justice, "U.S. and Foreign Partners Disrupt One of the World's Largest Ransomware Networks" (Dec 14, 2026)](https://www.justice.gov/opa/pr/us-and-foreign-partners-disrupt-one-worlds-largest-ransomware-networks). Used for: the US figures (at least 1,830 confirmed attacks, about $400 million), the action list, the 1,650-victim warning effort, the court-document description of the group and its brand list, and the FBI and Justice Department quotes.
2. [Europol, "Ransomware group 'Akira' targeted in global operation" (Dec 14, 2026)](https://www.europol.europa.eu/media-press/newsroom/news/ransomware-group-akira-targeted-in-global-operation). Used for: the Dec 9 action day, the 12 countries, the private partners, the group's structure, the 355 million euro and 12,000-victim figures, the bulletproof-hosting arrest and the evidence recovered.
3. [Eurojust, "Targeted action against Akira: a global ransomware threat" (Dec 14, 2026)](https://www.eurojust.europa.eu/news/targeted-action-against-akira-global-ransomware-threat). Used for: "removed or inhibited part of the infrastructure", the joint investigation team, the three-year coordination, and the call for victims to report.
4. [U.S. Department of Justice Criminal Division, post on X (Dec 14, 2026, 16:28 UTC)](https://x.com/DOJCrimDiv/status/2132513007016055034). Used for: the time the Justice Department announced the operation and the Assistant Attorney General's quote.
5. [Eurojust, post on X (Dec 14, 2026, 15:10 UTC)](https://x.com/Eurojust/status/2132493378331795746). Used for: the time Eurojust announced the operation and its "12 countries" wording.
6. [CISA and partners, "#StopRansomware: Akira Ransomware" (AA24-109A, revised Nov 13, 2025)](https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-109a). Used for: how Akira gets in, the exfiltration timing, the file and note indicators, and the mitigations.
7. [Bitdefender, "Bitdefender Supports Europol Takedown of Akira Ransomware Infrastructure" (Dec 14, 2026)](https://www.bitdefender.com/en-us/blog/businessinsights/bitdefender-supports-europol-takedown-of-akira-ransomware-infrastructure). Used for: the private partner's role since 2023 and the plain definition of bulletproof hosting.
8. [Group-IB, "Group-IB threat intelligence supports Europol and Eurojust coordinated action against Akira ransomware in 13 countries" (Dec 14, 2026)](https://www.group-ib.com/media-center/press-releases/europol-eurojust-akira-ransomware-takedown/). Used for: the name "Operation Dystopia", the 13-country count, and the group's history and edge-device methods.
9. [CyberScoop, "Akira ransomware gang's infrastructure seized in 12-country crackdown" (Dec 14, 2026)](https://cyberscoop.com/akira-ransomware-gangs-infrastructure-seized-in-12-country-crackdown/). Used for: independent confirmation of the 12-country, 300-server and Romania-arrest figures, and the private partners.
10. [Infosecurity Magazine, "Global Law Enforcement Operation Targets Akira Ransomware Gang" (Dec 14, 2026)](https://www.infosecurity-magazine.com/news/law-enforcement-operation-akira/). Used for: the report that Akira's leak site listed new victims on Dec 10 and Dec 12, 2026, and Bitdefender's work since 2023.
11. [The Record from Recorded Future News, "International law enforcement maneuver takes down Akira ransomware gang" (Dec 14, 2026)](https://therecord.media/akira-ransomware-takedown). Used for: independent reporting on the operation and the Justice Department and FBI quotes.

### Research and inspiration

12. [CISA, "#StopRansomware: BlackSuit (Royal) Ransomware" (AA23-061A)](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-061a). CISA's advisory on a brand the Justice Department links to Akira.
13. [CISA, "Karakurt Data Extortion Group" (AA22-152A)](https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-152a). CISA's advisory on a second linked brand.
14. [CISA, "Conti Ransomware" alert (Sep 22, 2021)](https://www.cisa.gov/news-events/alerts/2021/09/22/conti-ransomware). The earlier Conti guidance.
15. [MITRE ATT&CK, "Akira, Software S1129"](https://attack.mitre.org/software/S1129/). Technique map.
16. [MITRE ATT&CK, "Akira, GOLD SAHARA, PUNK SPIDER, Howling Scorpius, Group G1024"](https://attack.mitre.org/groups/G1024/). Group aliases.
17. [Halcyon, "Akira Ransomware Attacks in Under an Hour" (April 2026)](https://www.halcyon.ai/ransomware-research-reports/akira-ransomware-attacks-in-under-an-hour). Third-party research on how fast Akira intrusions can run.
18. [CyberScoop, "Akira ransomware group can achieve initial access to data encryption in less than an hour"](https://cyberscoop.com/akira-ransomware-initial-access-to-encryption-in-hours/). Coverage of the Halcyon report.
19. [Infosecurity Magazine, "Researchers Observe Sub-One-Hour Ransomware Attacks"](https://www.infosecurity-magazine.com/news/researchers-subonehour-ransomware/). More coverage of the Halcyon report.
20. [BleepingComputer, "Akira ransomware exploiting critical SonicWall SSLVPN bug again"](https://www.bleepingcomputer.com/news/security/akira-ransomware-exploiting-critical-sonicwall-sslvpn-bug-again/). Coverage of the SonicWall entry point.
21. [Australian Cyber Security Centre, "Ongoing active exploitation of SonicWall SSL VPNs in Australia (CVE-2024-40766)"](https://www.cyber.gov.au/alert/ongoing-active-exploitation-of-sonicwall-ssl-vpns-in-australia). A government alert on the same bug.
22. [Darktrace, "Akira SonicWall Campaign Uncovered"](https://www.darktrace.com/blog/inside-akiras-sonicwall-campaign-darktraces-detection-and-response). Vendor analysis of a SonicWall campaign.
23. [Kudelski Security, "A Likely Zero-Day Vulnerability in SonicWall SSL-VPN Exploited by Akira Ransomware Group"](https://kudelskisecurity.com/research/a-likely-zero-day-vulnerability-in-sonicwall-ssl-vpn-exploited-by-akira-ransomware-group). Vendor research on a SonicWall intrusion path.
24. [CISA, "#StopRansomware Guide"](https://www.cisa.gov/resources-tools/resources/stopransomware-guide). The response and prevention checklist.
25. [CISA, "I've Been Hit By Ransomware!"](https://www.cisa.gov/stopransomware/ive-been-hit-ransomware). Victim first steps.
26. [FBI IC3, "#StopRansomware: Akira Ransomware" advisory PDF (Nov 13, 2025)](https://www.ic3.gov/CSA/2025/251113.pdf). The FBI's copy of the advisory.
27. [SecHOT, "Law enforcement disrupts Akira infrastructure, but gang remains active" (Dec 14, 2026)](https://www.sechot.net/story/58c2693e-f020-4ead-9549-b85fd144e207). An automated roundup, used only as a lead on the leak site status.
28. [BleepingComputer on Infosec Exchange (Dec 14, 2026)](https://infosec.exchange/@BleepingComputer/117785637332597697). A post on the operation. Lead only; we could not fetch the full article.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 14, 2026 | Page created for breaking long-form IA-071. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-071. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with Europol, Eurojust, the Justice Department, the FBI, CISA, Bitdefender, Group-IB or any organization named here. Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is exploit guidance.
