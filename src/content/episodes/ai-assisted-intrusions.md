---
title: "AI-assisted intrusions are here, and they walk through old doors"
date: 2026-11-27
slug: ai-assisted-intrusions
summary: "Three reports from one week: MiCollab zero-days that Accenture assesses were driven partly by AI tooling, Swiss and Italian agencies confirming AI-agent attacks, and a Check Point management-server campaign GreyNoise believes used agentic systems. None of them needed a new technique. Cut exposure, patch internet-facing systems fast, and watch for machine-speed behavior."
youtube: "https://youtu.be/5jTouUn5GS0"
tags:
  - ai-assisted-attacks
  - mitel-micollab
  - check-point
  - artex
  - cisa-kev
  - actively-exploited
  - attack-surface
cve:
  - CVE-2026-133323
  - CVE-2026-133303
  - CVE-2026-133275
  - CVE-2026-133324
  - CVE-2026-133311
  - CVE-2026-16232
episode: "IA-005"
severity: High
status: actively exploited
pillar: AI and security
updated: 2026-12-18
draft: false
corrections:
  - date: 2026-12-18
    change: "Added an Update Dec 18, 2026: Mitel updated MISA-2026-0015 to revision 3.0 on Dec 17, 2026 (time of day not published) and released security updates, MiCollab 10.3 HF1 (10.3.0.105) or later and MiVoice Business SVI R2.1.0.9-6 or later. Mitel confirmed active exploitation of 8 CVEs: CVE-2026-146888, CVE-2026-146879, CVE-2026-146868, CVE-2026-146859, CVE-2026-146857, CVE-2026-155117, CVE-2026-155111 and CVE-2026-155112. The revision 3.0 affected-products table lists MiVoice Business SVI R2.1.0.9-5 and earlier. At 19:46 UTC on Dec 18, 2026, CISA added all 8 to its Known Exploited Vulnerabilities catalog (version 2026.12.18), with a federal due date of Dec 21, 2026. This updates the Dec 3, 2026 and Dec 11, 2026 entries, which recorded that the advisory listed no CVEs and that security updates were still in development. Added two timeline rows, two sources and an appended status line in the TL;DR. Earlier text is unchanged."
    reason: "New information, re-verified against primary sources on Dec 18, 2026"
  - date: 2026-12-11
    change: "Logged Mitel's Dec 10, 2026 revision 2.0 of MISA-2026-0015: the MiCollab hardening script now also supports v10.2 SP1 FP2 and v9.8 SP3 FP2; security updates are still in development; the MiVoice Business SVI affected-version text now reads R2.1.0.9 and earlier, where revision 1.0 read R2.1.0.9-2 and earlier."
    reason: Mitel revised the advisory, verified Dec 11, 2026
  - date: 2026-12-05
    change: "Added the FBI IC3 Public Service Announcement I-120526-PSA (Dec 5, 2026), \"Cyber Actors Use Super Intelligence to Automate Attacks Against US Government and Private Sector.\" The PSA describes SI-enabled campaigns since at least October 2026 against organizations globally across critical-infrastructure sectors, including government and law enforcement; lists 102 IP addresses and ARTEX traces in user agents and file names; and names no victims and gives no attribution."
    reason: New official source, verified Dec 5, 2026
  - date: 2026-12-03
    change: "Added Mitel MISA-2026-0015 (Dec 2, 2026, rev 1.0): active exploitation of MiCollab 10.3 (10.3.0.18) and earlier and MiVoice Business SVI R2.1.0.9-2 and earlier; critical; no CVEs listed; updates still in development; interim hardening in KB000129466 may interrupt service. Noted that the Nov 16, 2026 patch guidance in MISA-2026-0012 is now incomplete. This is an addition, not a claim that 0015 is the same as, or distinct from, the 0012 flaws."
    reason: New official advisory, verified Dec 3, 2026
  - date: 2026-12-01
    change: Added CISA's Nov 30, 2026 alert on agentic offensive frameworks.
    reason: New official source
  - date: 2026-12-01
    change: Page reformatted to the standard notes template; no factual changes.
    reason: Formatting only
  - date: 2026-11-27
    change: Page created
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against primary records. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** In one week, four primary sources described attackers using AI to move faster through systems they could already reach. On Nov 30, 2026, CISA said it has observed and responded to numerous incidents involving agentic offensive frameworks in the United States.
- **Status:** The confirmed entry points were internet-facing systems. Most had a known fix or a password that should not have worked. MiCollab was the exception: a zero-day, per Accenture.
- **Do this now:** Cut exposure, patch internet-facing systems fast, and watch for machine-speed behavior.
- **Mitel update (Dec 3, 2026):** On Dec 2, 2026, Mitel reported active exploitation of MiCollab 10.3 (10.3.0.18) and earlier and MiVoice Business SVI R2.1.0.9-2 and earlier in MISA-2026-0015, rated critical. No CVEs are listed, and Mitel says security updates are still in development. The Nov 16, 2026 patch guidance in MISA-2026-0012 is now incomplete. Interim hardening scripts and configuration guidance are in KB000129466; Mitel says those mitigations may interrupt service. Update Dec 11, 2026: Mitel revised the advisory to rev 2.0 on Dec 10, 2026. The MiCollab hardening script now also supports v10.2 SP1 FP2 and v9.8 SP3 FP2, and security updates are still in development. Update Dec 18, 2026: Mitel revised the advisory to rev 3.0 on Dec 17, 2026, released security updates (MiCollab 10.3 HF1 and MiVoice Business SVI R2.1.0.9-6 or later), and confirmed active exploitation of 8 CVEs. On Dec 18, 2026, CISA added all 8 to its Known Exploited Vulnerabilities catalog, with a due date of Dec 21, 2026. See the Dec 18, 2026 update under What happened.
- **FBI update (Dec 5, 2026):** The FBI's Internet Crime Complaint Center published PSA I-120526-PSA on SI-enabled campaigns that, it says, have used ARTEX and other frameworks since at least October 2026 against organizations globally, including government and law enforcement. The PSA lists 102 IP addresses and ARTEX traces in user agents and file names. It names no victims and does not attribute the activity.
- **The contrast:** People assume AI attacks need AI defenses. What's true is the same basics: less exposure, faster patching, MFA, least privilege, and logs that live somewhere the attacker cannot edit.


- **Mitel MiCollab.** Accenture APEX Labs assesses, with high confidence, that five MiCollab flaws were exploited before Mitel's Nov 16, 2026 patch. At one victim the actor went from first request to a domain controller login in 32 minutes. Accenture also assesses that AI-assisted tooling drove parts of the intrusion.
- **Switzerland and Italy.** The Swiss NCSC confirmed its first AI-agent attacks, and says every case it knows of ended in a successful compromise. CSIRT Italia named four agent frameworks seen in real campaigns.
- **ARTEX.** Microsoft says many threat actors have abused the ARTEX framework, and names six, state-sponsored and financially motivated, that it has seen integrating it into their tooling.
- **Check Point.** GreyNoise found a campaign against at least 22 organizations through 24 Check Point Security Management Servers, using a flaw patched in July 2026. GreyNoise believes the actor used LLMs and agentic systems.
- **CISA.** On Nov 30, 2026, CISA said it has observed and responded to numerous incidents involving agentic offensive frameworks, including ARTEX, Cairn, PentAGI, HexStrike, and Cyber Strike AI, across federal civilian agencies, state, local, tribal, and territorial governments, and critical infrastructure organizations.

The pattern is the point. None of these sources describes a new attack technique. CISA says the same: AOFs do not change the tactics, techniques, and procedures attackers use, or the vulnerabilities they target. They change speed and scale.

| 32 minutes | 24 servers | About 2x |
| --- | --- | --- |
| From first request to a domain controller login at one MiCollab victim, per Accenture | Check Point management data on the GT13 relay box, per GreyNoise | Growth in internet-reachable AI attack agents since October 2026, per the Swiss NCSC |

## Am I affected?

- **You run Mitel MiCollab 10.3.0.18 or earlier with AWV reachable from the internet.** Assume you need to investigate, not just patch.
- **You run Mitel MiCollab 10.3 (10.3.0.18) and earlier, or MiVoice Business SVI R2.1.0.9-2 and earlier.** On Dec 2, 2026, Mitel reported active exploitation of those versions in MISA-2026-0015, especially for systems reachable from untrusted networks. Treat this as urgent even if you already applied the Nov 16, 2026 MISA-2026-0012 patch. That earlier guidance is now incomplete.
- **You run Check Point Security Management or Multi-Domain Management** reachable from the internet without IP restrictions, and you have not installed the Jul 22, 2026 Jumbo hotfix. Treat this as urgent.
- **You have any internet-facing management console, VPN, webmail or collaboration server** with default or reused passwords. This is the general target class the Swiss NCSC describes.
- **You are an individual.** You are not the direct target of these campaigns. Your employer's exposed systems are, along with the accounts that sign in to them.

## What happened

All times UTC. Dates are when the source says the event happened, not when it was reported.

> **Update (Dec 1, 2026):** On Nov 30, 2026, CISA published an alert, "Defending Against Malicious Use of Agentic Offensive Frameworks." CISA says it has observed cyber threat actors using agentic offensive frameworks (AOFs) such as ARTEX, Cairn, PentAGI, HexStrike, and Cyber Strike AI. As of November 2026, CISA has observed and responded to numerous incidents involving AOFs in the United States across Federal Civilian Executive Branch agencies; state, local, tribal, and territorial governments; and critical infrastructure organizations. CISA says AOFs do not change the tactics, techniques, and procedures attackers use, or the vulnerabilities they target. They increase the speed and scale of intrusions, including how many organizations are targeted and how many attack paths are tried. CISA does not name victims or attribute the activity. ([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks))

> **Update (Dec 3, 2026):** On Dec 2, 2026, Mitel published MISA-2026-0015, revision 1.0, "MiCollab and MiVB SVI Critical Security Update." Mitel says it has become aware that vulnerabilities affecting MiCollab and MiVoice Business Solution Virtual Instance (MiVB SVI) are being actively exploited. The affected versions are MiCollab 10.3 (10.3.0.18) and earlier, and MiVB SVI R2.1.0.9-2 and earlier. Mitel rates the overall severity as critical. The advisory lists no CVEs. Mitel says security updates are in development, and until they are released, customers should apply the hardening configuration guidance and scripts in Knowledge Base article KB000129466. Mitel says those mitigations are service impacting and should be weighed against risk. The Nov 16, 2026 patch guidance in MISA-2026-0012 is now incomplete. This page does not treat 0015 as the same flaws as 0012, or as confirmed new ones; Mitel has not said either way. No attribution is given. ([Mitel, MISA-2026-0015](https://www.mitel.com/support/security-advisories/mitel-product-security-advisory-misa-2026-0015))

> **Update (Dec 5, 2026):** On Dec 5, 2026, the FBI's Internet Crime Complaint Center published Public Service Announcement I-120526-PSA, "Cyber Actors Use Super Intelligence to Automate Attacks Against US Government and Private Sector." The FBI says it is updating tactics, techniques, and procedures and indicators of compromise associated with recent Super Intelligence (SI)-enabled cyber attacks against public and private sector entities. The FBI says threat actors have "weaponized SI to conduct agentic attacks," using ARTEX and other SI frameworks, "to streamline multiple phases of cyber intrusions, from reconnaissance through data exfiltration." The PSA says it should be read with the FBI's Nov 13, 2026 product, "Threat Overview of ARTEX Autonomous Penetration Testing Framework." The FBI describes ARTEX as one example of a broader shift toward SI-driven, largely automated cyberattacks. It says that, since at least October 2026, malicious cyber actors have conducted SI-enabled campaigns targeting organizations globally across multiple critical infrastructure sectors, including government and law enforcement. The PSA lists 102 IP addresses, which the FBI says should be treated as historically observed infrastructure and vetted before blocking, because addresses can be reassigned. It also describes ARTEX traces that may include the word "artex" in user agents (for example, "artex-auth-pentest") and file names, and probing or testing activity against ADFS, Azure AD and Azure AD B2C, Exchange/EWS, and Oracle HCM, plus Playwright scripts for login workflows and password spraying. The FBI names no victims and does not attribute the activity. This page does not treat the PSA as confirmation of any specific organization, or as a link to other incidents described here. ([FBI IC3, I-120526-PSA](https://www.ic3.gov/PSA/2026/PSA261205))

> **Update (Dec 11, 2026):** On Dec 10, 2026, Mitel revised MISA-2026-0015 to revision 2.0. The revision note says "Solution updated with additional compatibility for MiCollab hardening script." The advisory now says the MiCollab hardening script is supported on v10.2 SP1 FP2 and v9.8 SP3 FP2, in addition to the v10.3 guidance it described in revision 1.0. Mitel still says security updates "are in development and will be released through Mitel Security Advisories as soon as they are available," and that the mitigations are service impacting. The advisory still lists no CVEs, and this page still does not attribute the activity to anyone.
>
> One wording change is not explained in the revision note. The MiVoice Business SVI row of the affected-products table now reads "R2.1.0.9 and earlier," where revision 1.0 read "R2.1.0.9-2 and earlier." We do not know whether Mitel changed the scope or only the wording, and the sections below keep the revision 1.0 wording as the record for that line. Checked at 16:08 UTC on Dec 11, 2026. ([Mitel, MISA-2026-0015](https://www.mitel.com/support/security-advisories/mitel-product-security-advisory-misa-2026-0015))

> **Update (Dec 18, 2026):** On Dec 17, 2026 (time of day not published), Mitel updated MISA-2026-0015 to revision 3.0. The revision note says: "Added vulnerability descriptions, severity ratings, and CVSS v3.1 base scores; updated affected products and solution information; and revised recommended actions." Mitel now says: "Mitel has released security updates, which address the vulnerabilities disclosed in this advisory, including those confirmed as actively exploited." The solutions listed are MiCollab 10.3 HF1 (10.3.0.105) or later and MiVoice Business Solution Virtual Instance (MiVB SVI) R2.1.0.9-6 or later. Mitel adds that MiCollab 10.3 HF1 "includes remediation for vulnerabilities previously addressed and disclosed in MISA-2026-0012."
>
> Mitel writes: "Mitel has confirmed active exploitation of CVE-2026-146888, CVE-2026-146879, CVE-2026-146868, CVE-2026-146859, CVE-2026-146857, CVE-2026-155117, CVE-2026-155111 and CVE-2026-155112." It adds that the remaining vulnerabilities "were identified through internal security testing or reported by security researchers; Mitel has not confirmed active exploitation of these." The advisory describes 15 CVEs in total, with severities ranging from medium to critical; the overall severity is still rated critical. It describes CVE-2026-146868 as a critical arbitrary file upload vulnerability in the MiCollab Client Service component of MiCollab and MiVB SVI, which could allow an authenticated attacker to upload a specially crafted file and "execute arbitrary code within the context of the web server." The revision 3.0 affected-products table lists MiCollab 10.3 (10.3.0.18) and earlier, and MiVB SVI "R2.1.0.9-5 and earlier." Mitel still points to hardening measures in KB000129466, says the additional hardening provided with HF1 "is service impacting to MiCollab functionality," and says it "continues security testing and analysis of MiCollab." The advisory gives no attribution. ([Mitel, MISA-2026-0015](https://www.mitel.com/support/security-advisories/mitel-product-security-advisory-misa-2026-0015))
>
> On Dec 18, 2026, CISA added all eight of those CVEs to its Known Exploited Vulnerabilities catalog. CISA's catalog feed is version 2026.12.18, released at 19:46 UTC on Dec 18, 2026. Each of the eight entries shows a date added of Dec 18, 2026, and a due date of Dec 21, 2026. The required action for each says to apply mitigations in accordance with vendor instructions, and each entry links Mitel's advisory. ([CISA Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog))
>
> The Dec 3, 2026 and Dec 11, 2026 updates above, and the TL;DR and roadmap lines on this page, say the advisory listed no CVEs and that security updates were still in development. Those lines describe revision 1.0 and revision 2.0 as published on those dates, and we have left them as written. Revision 3.0 now lists CVEs and released fixes. Checked at 22:35 UTC on Dec 18, 2026.

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Jul 22, 2026 | Check Point ships a Jumbo hotfix for CVE-2026-16232 and notes in-the-wild use against "a handful of customers". CISA adds it to KEV the same day. | Check Point, CISA |
| Jul 2026 | ARTEX is published as open source on GitHub. | Microsoft |
| Oct 2, 2026 | GT13 actor compromises an HFS server it later uses as a relay box. | GreyNoise |
| Oct 17 to Nov 2, 2026 | Confirmed GT13 attack activity against Check Point management servers. | GreyNoise |
| Oct 26, 2026, 02:17 UTC | Bulk certificate task sent to 24 compromised management servers. Outputs show it failed. | GreyNoise |
| Nov 7 to 17, 2026 | MiCollab actor's server talks to two commercial AI APIs for a combined 155 hours. | Accenture |
| Nov 9, 2026 | A second organization's MiCollab server opens a persistent HTTPS channel to the actor's server. | Accenture |
| Nov 15, 2026, before 23:00 UTC | Web shell activity on a MiCollab victim, before any patch exists. | Accenture |
| Nov 16, 2026 | Mitel publishes MISA-2026-0012 and a patch. | Mitel |
| Nov 23, 2026 | GreyNoise publishes the GT13 report. CSIRT Italia publishes bulletin BL01/261123. | GreyNoise, ACN |
| Nov 24, 2026 | The Swiss NCSC confirms first AI-agent attacks. Mitel revises its advisory to 2.0. | NCSC, Mitel |
| Nov 25, 2026 | Microsoft publishes its ARTEX defender guide. CISA adds all five MiCollab CVEs to KEV at 19:48 UTC. | Microsoft, CISA |
| Nov 28, 2026 | KEV due date for four MiCollab CVEs. CVE-2026-133311 is due Dec 9, 2026. | CISA |
| Dec 2, 2026 | MISA-2026-0015: active exploitation of MiCollab 10.3.0.18 and earlier and MiVB SVI R2.1.0.9-2 and earlier; no patch yet. | Mitel |
| Nov 30, 2026 | CISA publishes "Defending Against Malicious Use of Agentic Offensive Frameworks." CISA says it has observed and responded to numerous incidents involving AOFs, including ARTEX, Cairn, PentAGI, HexStrike, and Cyber Strike AI, across federal civilian agencies, state, local, tribal, and territorial governments, and critical infrastructure organizations in the United States. | CISA |
| Dec 5, 2026 | The FBI's Internet Crime Complaint Center publishes PSA I-120526-PSA, "Cyber Actors Use Super Intelligence to Automate Attacks Against US Government and Private Sector." The FBI says threat actors have used ARTEX and other Super Intelligence frameworks in SI-enabled campaigns since at least October 2026 against organizations globally across critical-infrastructure sectors, including government and law enforcement. The PSA lists 102 IP addresses and ARTEX traces in user agents and file names. It names no victims and does not attribute the activity. | FBI (IC3) |
| Dec 10, 2026 | Time of day not published. Mitel revises MISA-2026-0015 to revision 2.0: MiCollab hardening script now also supported on v10.2 SP1 FP2 and v9.8 SP3 FP2; patches still in development. | Mitel |
| Dec 17, 2026 | Time of day not published. Mitel updates MISA-2026-0015 to revision 3.0, releases security updates (MiCollab 10.3 HF1 and MiVB SVI R2.1.0.9-6 or later), and confirms active exploitation of 8 CVEs. | Mitel |
| Dec 18, 2026, 19:46 UTC | CISA adds all 8 CVEs to its Known Exploited Vulnerabilities catalog (version 2026.12.18), with a due date of Dec 21, 2026. | CISA |

## Scope and impact

What each source actually says about scale:

- **Accenture** describes one confirmed MiCollab victim in detail and a second server with a persistent channel to the same actor. Accenture judges this to be part of a broader campaign and expects wider exploitation now that the advisory is public.
- **GreyNoise** counts at least 22 organizations with assets in 17 countries and territories. They span financial services, energy, government, transportation, mining, engineering and manufacturing. GreyNoise expects the campaign is ongoing.
- **The Swiss NCSC** reports attacks across at least two sectors, including critical infrastructure operators. It does not name the sectors.
- **CSIRT Italia** describes "mass compromise campaigns" in Italy. It does not give a count.
- **Microsoft** says many threat actors have abused ARTEX, and names six: Storm-0940, Storm-3358, Onyx Sleet, Pearl Sleet, Crystal Typhoon and Salt Typhoon.
- **CISA** says that, as of November 2026, it has observed and responded to numerous incidents involving AOFs in the United States across federal civilian agencies, state, local, tribal, and territorial governments, and critical infrastructure organizations. CISA does not name the organizations, give a count, or attribute the activity.
- **The FBI** says that, since at least October 2026, SI-enabled campaigns have targeted organizations globally across multiple critical infrastructure sectors, including government and law enforcement. The Dec 5, 2026 PSA lists 102 IP addresses and describes ARTEX traces in user agents and file names. The FBI names no organizations, gives no victim count, and does not attribute the activity.

What nobody has confirmed: any victim names, the actor behind the MiCollab or GT13 activity, or any link between those two campaigns and ARTEX.

## Technical breakdown

### The MiCollab chain

Mitel's advisory covers five flaws in the Audio, Web and Video Conferencing (AWV) component. Mitel notes that chaining them "can significantly amplify their impact."

| CVE | Type (Mitel / CWE) | CVSS 3.1 | KEV due |
| --- | --- | --- | --- |
| CVE-2026-133323 | Blind command injection / CWE-78 | 10.0 | Nov 28, 2026 |
| CVE-2026-133303 | XML injection / CWE-91 | 9.0 | Nov 28, 2026 |
| CVE-2026-133275 | Arbitrary file upload / CWE-434 | 5.3 | Nov 28, 2026 |
| CVE-2026-133324 | Authentication bypass / CWE-636 | 5.3 | Nov 28, 2026 |
| CVE-2026-133311 | Unauthorized access / CWE-1390 | 5.9 | Dec 9, 2026 |

Accenture's victim timeline, measured from the first observed request:

| Elapsed | What Accenture saw |
| --- | --- |
| T+1 min | Authentication bypass |
| T+12 min | First web shell command |
| T+30 min | Root on the server; system logs reset |
| T+32 min | MiCollab's stored LDAP connector credentials used against a domain controller |
| T+36 min | Web shell requests filtered out of local logs |
| T+2 h | Multiple domain controllers in just over two minutes; directory export |
| T+20 to 23 h | Backup server and line-of-business database dumped |

The exploitation passed through an internet-facing reverse proxy. Accenture warns that organizations should not assume a proxy protects AWV.

**Why Accenture assesses AI was involved.** There are three timing signals, all from sampled network data:

1. The actor's server resumed traffic to two commercial AI APIs in the same second as the authentication-bypass request, after more than eight hours of silence.
2. For about 2.5 hours, web shell commands kept flowing at the victim with no sampled operator traffic reaching the actor's server.
3. About 10% of the AI API traffic fell in hours with no operator traffic.

Accenture is explicit that it cannot say how the AI services were used.

### ARTEX and its peers

Microsoft describes ARTEX as a multi-agent framework:

- **The planner.** A planner agent reads a knowledge graph of discovered assets and issues short "intents".
- **The workers.** Worker agents carry those intents out with a real shell and standard tools such as nmap and netcat, then write their results back to the graph.
- **The models.** It can run on almost any language model and fail over to another when a key or quota runs out.

Microsoft is blunt that ARTEX "does not introduce new attack techniques" and, by default, does not obfuscate anything.

CSIRT Italia saw four frameworks in real campaigns: ARTEX, CyberStrikeAI, DeepSeek Harness (Red Team) and PentAGI. Its write-up of DeepSeek Harness describes a built-in system prompt that frames attacks as a scored team exercise to get past model guardrails. It also describes a coordinator agent that hands work to five specialist agents.

On Nov 30, 2026, CISA named five frameworks it has seen used in incidents: ARTEX, Cairn, PentAGI, HexStrike, and Cyber Strike AI. CISA describes AOFs as large language model-driven offensive frameworks that use agents to automate stages of offensive activity.

### Check Point GT13

CVE-2026-16232 is an authentication bypass in the SmartConsole login using an application token. Check Point rates it CVSS 9.3. Check Point says exploitation needs the Management Server reachable from the internet without Trusted Client restrictions.

GreyNoise reports what GT13 did through a Chisel tunnel:

- ran more than 100 management tasks
- copied the firewall database and the internal certificate authority
- minted a new certificate
- unloaded security policies

GreyNoise also saw password spraying with lists themed to the victim, and probes against older Citrix, Ivanti, Exchange, vCenter and Netlogon bugs. Check Point told reporters that both the vulnerability and the Metasploit-derived exploitation method were already public.

## Detection and indicators

These are defanged indicators from the primary sources. Block or hunt them per the source's guidance.

MiCollab actor infrastructure (Accenture; hunt from the dates given in the report):

```
204.76.203[.]204     actor server, hunt from 2026-11-06
204.76.203[.]216     second actor server, hunt from 2026-11-12
204-76-203-204.sslip[.]io
TLS SHA-256: df2184dda5ca97d0c8589640ac1eb9392dfab8cc990f51949099ce757f47397f
```

Check Point July advisory IPs (Check Point):

```
151.241.99[.]207  151.241.99[.]233  158.62.198[.]182
192.142.10[.]99   139.28.37[.]250   194.213.18[.]137
```

ARTEX default user agents (Microsoft; actors change these, so they support a finding rather than prove one):

```
artex-enrich/*
norma/*
```

The FBI's Dec 5, 2026 PSA lists 102 IP addresses and additional ARTEX traces. The FBI says those addresses should be treated as historically observed infrastructure and vetted before blocking, because cloud or virtualized addresses can later be reassigned. This page does not reproduce the full IP list; use the [PSA](https://www.ic3.gov/PSA/2026/PSA261205). One user-agent example in the PSA is `artex-auth-pentest`. The FBI says the word "artex" may also appear in file names, sometimes with sequential numerical markers. The PSA also describes probing or testing against ADFS, Azure AD and Azure AD B2C, Exchange/EWS, and Oracle HCM, Playwright scripts for login workflows, and password-spraying operations.

Behavioral signals that the primary sources point to:

- **Machine-speed bursts.** Many varied requests in a short window, with retries of the same technique, then an immediate jump to the next stage (Microsoft). CISA also says to monitor for high-volume bursts of activity, and for disabled security tools, consistent with AOF-enabled compromise.
- **Web server processes spawning shells.** Watch for new script files in upload directories, and short-lived web shells with incrementing names (Microsoft).
- **Outbound traffic from servers to places they never talk to.** That covers AI platforms, tunnels, webhook services and out-of-band testing domains (CSIRT Italia, Accenture). CISA also says to examine outgoing traffic that deviates from a system's normal operations, because AOFs may connect to external services while exploiting vulnerabilities or exfiltrating data.
- **A service account behaving like a person in a hurry.** MiCollab's LDAP connector authenticated to many domain controllers and requested bursts of RC4 Kerberos tickets (Accenture).
- **Logs that shrink.** Compare local logs with proxy, WAF and gateway logs (Accenture). CISA says to collect and offload security and operational logs to a separate SIEM that defenders monitor and protect from tampering.

## Protect yourself roadmap

### Individuals and families

- Turn on MFA or a passkey for your work email and VPN if your employer offers it. The Swiss NCSC lists this as a core defense. CISA recommends phishing-resistant MFA and dropping legacy authentication methods.
- Expect convincing follow-on phishing after any breach notice from your employer or a vendor. Verify through a channel you already know.
- If you run a home lab or self-hosted service, take its admin pages off the open internet.

### Small business

- **Find what is exposed.** List every admin page, VPN, phone system and file server reachable from the internet. CISA's free Cyber Hygiene scanning helps eligible US organizations. CISA also says to limit internet-facing assets, and to use compensating controls where the exposure cannot be removed.
- **Patch the exposed list first.** The Swiss NCSC's bar is critical internet-facing fixes within 24 hours. CISA says to apply updates promptly, prioritize the highest-risk vulnerabilities, and, if you cannot patch immediately, remove the asset or add compensating controls.
- **Kill default and reused passwords** on anything exposed. Agents try those first.
- **If you run MiCollab or MiVoice Business SVI:** The Nov 16, 2026 patch guidance in MISA-2026-0012 is now incomplete. On Dec 2, 2026, Mitel published MISA-2026-0015 (rev 1.0), a critical advisory that reports active exploitation of MiCollab 10.3 (10.3.0.18) and earlier and MiVoice Business SVI R2.1.0.9-2 and earlier. That advisory lists no CVEs, and Mitel says security updates are still in development. Until then, Mitel points to interim hardening scripts and configuration guidance in KB000129466, and says those mitigations may interrupt service. Ask your Mitel partner for the KB article if you cannot open it, and for a compromise check, not just a version check. This page does not treat 0015 as the same flaws as 0012, or as confirmed new ones.

### Enterprise

- **MiCollab and MiVoice Business SVI:**
  - image servers before making changes
  - hunt upstream logs from Nov 6, 2026
  - reset the LDAP connector account and any Kerberoastable service accounts
  - review that account on every domain controller
  - do not stop at the Nov 16, 2026 MISA-2026-0012 patch; that guidance is now incomplete
  - follow MISA-2026-0015 (Dec 2, 2026, rev 1.0; now rev 2.0, Dec 10, 2026) for MiCollab 10.3 (10.3.0.18) and earlier and MiVB SVI R2.1.0.9-2 and earlier
  - apply the interim hardening scripts and configuration guidance in KB000129466 only after you have weighed Mitel's warning that the mitigations may interrupt service; ask a Mitel partner for the article if you cannot open it
  - watch for Mitel's promised product updates; they were still in development as of the Dec 2, 2026 advisory
- **Check Point:**
  - install the Jul 22, 2026 Jumbo hotfix
  - restrict Trusted Clients and Management access to trusted IPs
  - review management task history for unexpected scripts, CA exports, certificate creation or policy unloads
  - if the server was exposed, treat its internal CA and stored credentials as compromised
- **Everywhere:**
  - baseline how fast your admin and service identities normally act
  - alert on bursts
  - send logs off-host. CISA says to centralize security and operational logs in a separate SIEM that you monitor and protect from tampering
  - adopt phishing-resistant MFA and eliminate legacy authentication methods (CISA)
  - apply least privilege, including for public-facing appliances and service principals (CISA)
  - segment networks so a compromise is harder to spread (CISA)
  - write and rehearse incident response playbooks for AOF-enabled incidents, including public-facing exploitation, identity compromise, API authorization abuse, and exposure of secrets or credentials (CISA)
  - designate authorized owners to carry out preapproved, tested containment steps (CISA)
  - practice forensic collection so you can preserve evidence quickly, including support bundles, disk images, files, and memory captures (CISA)
  - consider deception (decoys, tarpits, honeytokens), which Microsoft says reduced attack traffic reaching real assets in its testing

### What not to panic about

AI agents are not magic. In GreyNoise's report the actor failed to download its own implant, and its bulk certificate task failed on all 24 servers. Speed is what changed. The doors these attackers used still close the same way.

## Broader context and lessons learned

### Patched is not the same as clean

Mitel shipped a fix on Nov 16, 2026, under MISA-2026-0012. Accenture's evidence puts a web shell on a victim before that. Patching closes the door, but it does not tell you who already came in. For MiCollab and for Check Point, the job after patching is to look. As of Dec 2, 2026, Mitel's newer advisory, MISA-2026-0015, says security updates are still in development, so the Nov 16 patch is not the end of the job. This page does not treat that later advisory as the same flaws, or as confirmed new ones.

### The labels are assessments

The AI part of each story comes with a different level of certainty:

- **Accenture assesses** AI tooling drove parts of the MiCollab intrusion, based on timing.
- **GreyNoise believes** agentic systems were involved, alongside hands-on-keyboard work.
- **The Swiss NCSC** says it confirmed AI-agent use in the cases it knows of.
- **Microsoft** names six actors it has seen integrating ARTEX.
- **CISA** says it has observed and responded to numerous incidents involving AOFs, and names five frameworks: ARTEX, Cairn, PentAGI, HexStrike, and Cyber Strike AI. It does not name victims or attribute the activity.
- **The FBI** describes SI-enabled campaigns that have used ARTEX and other frameworks since at least October 2026. It does not name victims or attribute the activity.

None of these sources ties the MiCollab or Check Point activity to ARTEX or to each other. The FBI PSA also does not name victims or tie this activity to the other incidents on this page.

### Defenders get the same speed

Microsoft and CSIRT Italia both frame these tools as dual-use. They are the same class of tool penetration testers run. Running one against your own perimeter before someone else does is now a reasonable line item.

## Free tools, trainings, and runbooks

- [FBI IC3, PSA I-120526-PSA](https://www.ic3.gov/PSA/2026/PSA261205): Dec 5, 2026 update on SI-enabled attacks, with indicators and recommended defenses. The PSA says to read it with the FBI's [Nov 13, 2026 ARTEX threat overview](https://www.ic3.gov/CSA/2026/261113.pdf).
- [CISA, Defending Against Malicious Use of Agentic Offensive Frameworks](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks): Nov 30, 2026 alert on AOFs, with recommended actions for reducing exposure, improving detection, and rehearsing incident response
- [CISA Cyber Hygiene Services](https://www.cisa.gov/cyber-hygiene-services): free external vulnerability scanning for eligible US organizations
- [UK NCSC 10 Steps to Cyber Security](https://www.ncsc.gov.uk/collection/10-steps)
- [Microsoft: automatic attack disruption](https://learn.microsoft.com/en-us/defender-xdr/automatic-attack-disruption)
- [MITRE ATT&CK](https://attack.mitre.org/)
- [SigmaHQ detection rules](https://github.com/SigmaHQ/sigma)
- [Accenture APEX Labs MiCollab indicators](https://accenture.github.io/cyber-intelligence/micollab-exploitation/) (full IOC list)
- [Mitel, MISA-2026-0015](https://www.mitel.com/support/security-advisories/mitel-product-security-advisory-misa-2026-0015): Dec 2, 2026 advisory (rev 1.0; revised Dec 10, 2026, to rev 2.0). The companion hardening article is KB000129466, "MiCollab Security Update, MISA-2026-0015," which may require a Mitel partner login.

## Sources

### Cited and authoritative

- [Mitel, MISA-2026-0012](https://www.mitel.com/support/security-advisories/mitel-product-security-advisory-misa-2026-0012), Nov 16, 2026, rev 2.0 Nov 24, 2026. Used for: the five AWV flaws, the patch date, and the note that chaining them can amplify their impact.
- [Mitel, MISA-2026-0015](https://www.mitel.com/support/security-advisories/mitel-product-security-advisory-misa-2026-0015), Dec 2, 2026, rev 1.0; rev 2.0 Dec 10, 2026, checked 16:08 UTC on Dec 11, 2026. Used for: the report of active exploitation affecting MiCollab 10.3 (10.3.0.18) and earlier and MiVoice Business SVI R2.1.0.9-2 and earlier; the critical severity rating; the absence of listed CVEs; the statement that security updates are in development; the pointer to interim hardening scripts and configuration guidance in KB000129466; and the warning that those mitigations are service impacting; and, from revision 2.0, the added hardening script support for MiCollab v10.2 SP1 FP2 and v9.8 SP3 FP2 and the MiVB SVI "R2.1.0.9 and earlier" wording.
- [Accenture APEX Labs, When patch day comes too late](https://accenture.github.io/cyber-intelligence/micollab-exploitation/), Nov 2026. Used for: pre-patch exploitation, the 32-minute timeline, the AI-tooling assessment, and MiCollab indicators.
- [CISA, Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-133323), version 2026.11.25. Used for: the five MiCollab KEV listings and due dates.
- [CISA, Defending Against Malicious Use of Agentic Offensive Frameworks](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), Nov 30, 2026. Used for: CISA's observation of numerous AOF incidents across federal civilian agencies, state, local, tribal, and territorial governments, and critical infrastructure organizations; the five named frameworks; CISA's statement that AOFs do not change attacker tactics or targeted vulnerabilities; and the recommended exposure, detection, and incident-response actions.
- [FBI Internet Crime Complaint Center, PSA I-120526-PSA, Cyber Actors Use Super Intelligence to Automate Attacks Against US Government and Private Sector](https://www.ic3.gov/PSA/2026/PSA261205), Dec 5, 2026. Used for: the FBI's description of SI-enabled campaigns since at least October 2026 against organizations globally across critical-infrastructure sectors, including government and law enforcement; the statement that threat actors have used ARTEX and other SI frameworks from reconnaissance through data exfiltration; the pointer to the Nov 13, 2026 ARTEX threat overview; the 102 listed IP addresses and the caveat that they are historically observed and should be vetted before blocking; ARTEX traces in user agents and file names; observed probing of ADFS, Azure AD and Azure AD B2C, Exchange/EWS, and Oracle HCM, along with Playwright login testing and password spraying; recommended defenses; and the absence of named victims or attribution.
- [Mitel, MISA-2026-0015, revision 3.0](https://www.mitel.com/support/security-advisories/mitel-product-security-advisory-misa-2026-0015), Dec 17, 2026 (time of day not published), checked 22:35 UTC on Dec 18, 2026. Used for: the Update Dec 18, 2026: the revision 3.0 date and note; the statement "Mitel has released security updates, which address the vulnerabilities disclosed in this advisory, including those confirmed as actively exploited"; the solutions MiCollab 10.3 HF1 (10.3.0.105) or later and MiVB SVI R2.1.0.9-6 or later; the note that HF1 includes remediation for the MISA-2026-0012 vulnerabilities; the confirmed active exploitation of CVE-2026-146888, CVE-2026-146879, CVE-2026-146868, CVE-2026-146859, CVE-2026-146857, CVE-2026-155117, CVE-2026-155111 and CVE-2026-155112; the description of CVE-2026-146868; the 15 listed CVEs; and the MiVB SVI affected versions "R2.1.0.9-5 and earlier."
- [CISA, Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog), catalog version 2026.12.18, released Dec 18, 2026, 19:46 UTC. Used for: the Update Dec 18, 2026: the addition of those 8 Mitel CVEs on Dec 18, 2026, with a due date of Dec 21, 2026, checked in CISA's catalog data feed.
- CVE Program: [CVE-2026-133323](https://www.cve.org/CVERecord?id=CVE-2026-133323), [CVE-2026-133303](https://www.cve.org/CVERecord?id=CVE-2026-133303), [CVE-2026-133275](https://www.cve.org/CVERecord?id=CVE-2026-133275), [CVE-2026-133324](https://www.cve.org/CVERecord?id=CVE-2026-133324), [CVE-2026-133311](https://www.cve.org/CVERecord?id=CVE-2026-133311), [CVE-2026-16232](https://www.cve.org/CVERecord?id=CVE-2026-16232). Used for: official CVE identifiers and weakness classes.
- [Swiss NCSC, Cyberattacks involving AI agents: First confirmed cases in Switzerland](https://www.bacs.admin.ch/en/26-ki-agenten-1-en), Nov 24, 2026. Used for: first confirmed AI-agent attacks, compromise outcomes, and the growth figure for internet-reachable agents.
- [ACN / CSIRT Italia, BL01/261123/CSIRT-ITA](https://www.acn.gov.it/portale/w/impiego-di-agenti-di-ia-in-campagne-di-compromissione-automatizzate), Nov 23, 2026 (Italian; summaries here are our translation). Used for: the four agent frameworks seen in real campaigns.
- [Microsoft Threat Intelligence, What defenders need to know about ARTEX](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/), Nov 25, 2026. Used for: ARTEX architecture, the six named actors, and defender guidance.
- [GreyNoise, An Active Intrusion Campaign Against Check Point Security Management Servers](https://www.greynoise.io/blog/check-point-security-management-servers-intrusion-campaign), Nov 23, 2026. Used for: the GT13 campaign, the 22-organization count, and GreyNoise's assessment that agentic systems were involved.
- [Check Point, July 2026 Security Update](https://blog.checkpoint.com/security/security-advisory-action-required-active-exploitation-of-check-point-smartconsole-authentication-bypass-cve-2026-16232/), Jul 22, 2026. Used for: CVE-2026-16232, the Jumbo hotfix, and in-the-wild use against a handful of customers.

### Research and inspiration

- [SecurityWeek](https://www.securityweek.com/mitel-micollab-zero-days-exploited-in-suspected-ai-assisted-attacks/), [The Layman Security](https://thelaymansecurity.com/mitel-micollab-exploited-cve-2026-133323/), [KyberKit](https://kyberkit.com/en/articles/mitel-micollab-awv-exploited-flaws-misa-2026-0012) on MiCollab
- [The Record](https://therecord.media/microsoft-china-salt-typhoon-using-artex-ai-tool) and Microsoft's earlier ARTEX posts ([Oct 21](https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/), [Nov 5](https://www.microsoft.com/en-us/security/blog/2026/11/05/threat-actors-use-agentic-ai-tooling-to-find-and-abuse-exposed-secrets/), [Nov 6](https://www.microsoft.com/en-us/security/blog/2026/11/06/artex-abuse-expands-as-cybercriminals-target-financial-sector/))
- [BleepingComputer](https://www.bleepingcomputer.com/news/security/italy-and-switzerland-warn-of-autonomous-ai-driven-cyberattacks/), [Red Tiger Security](https://www.redtigersecurity.com/advisory/italy-switzerland-ai-agent-attacks), [Five Nines](https://www.thefivenines.com/security/italy-and-switzerland-warn-of-autonomous-ai-hacking-agents) on the agency notices
- [BleepingComputer](https://www.bleepingcomputer.com/news/security/hackers-compromise-check-point-servers-in-22-organizations/), [The Hacker News](https://thehackernews.com/2026/11/hackers-compromise-24-check-point.html), [Cybersecurity Dive](https://www.cybersecuritydive.com/news/ai-enabled-campaign-targets-check-point-security-management-servers/875622/), [Rescana](https://www.rescana.com/post/checkpoint-smartconsole-cve-2026-16232-gt13-management-server-intrusions-patch-and-hunt-now) on GT13

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 18, 2026 | Added an Update Dec 18, 2026: Mitel updated MISA-2026-0015 to revision 3.0 on Dec 17, 2026 (time of day not published) and released security updates, MiCollab 10.3 HF1 (10.3.0.105) or later and MiVoice Business SVI R2.1.0.9-6 or later. Mitel confirmed active exploitation of 8 CVEs: CVE-2026-146888, CVE-2026-146879, CVE-2026-146868, CVE-2026-146859, CVE-2026-146857, CVE-2026-155117, CVE-2026-155111 and CVE-2026-155112. The revision 3.0 affected-products table lists MiVoice Business SVI R2.1.0.9-5 and earlier. At 19:46 UTC on Dec 18, 2026, CISA added all 8 to its Known Exploited Vulnerabilities catalog (version 2026.12.18), with a federal due date of Dec 21, 2026. This updates the Dec 3, 2026 and Dec 11, 2026 entries, which recorded that the advisory listed no CVEs and that security updates were still in development. Added two timeline rows, two sources and an appended status line in the TL;DR. Earlier text is unchanged. | New information, re-verified against primary sources on Dec 18, 2026 |
| Dec 5, 2026 | Added the FBI IC3 Public Service Announcement I-120526-PSA (Dec 5, 2026), "Cyber Actors Use Super Intelligence to Automate Attacks Against US Government and Private Sector." The PSA describes SI-enabled campaigns since at least October 2026 against organizations globally across critical-infrastructure sectors, including government and law enforcement; lists 102 IP addresses and ARTEX traces in user agents and file names; and names no victims and gives no attribution. | New official source, verified Dec 5, 2026 |
| Dec 11, 2026 | Logged Mitel's Dec 10, 2026 revision 2.0 of MISA-2026-0015: the MiCollab hardening script now also supports v10.2 SP1 FP2 and v9.8 SP3 FP2; security updates are still in development; the MiVoice Business SVI affected-version text now reads R2.1.0.9 and earlier, where revision 1.0 read R2.1.0.9-2 and earlier. | Mitel revised the advisory, verified Dec 11, 2026 |
| Dec 3, 2026 | Added Mitel MISA-2026-0015 (Dec 2, 2026, rev 1.0): active exploitation of MiCollab 10.3 (10.3.0.18) and earlier and MiVoice Business SVI R2.1.0.9-2 and earlier; critical; no CVEs listed; updates still in development; interim hardening in KB000129466 may interrupt service. Noted that the Nov 16, 2026 patch guidance in MISA-2026-0012 is now incomplete. This is an addition, not a claim that 0015 is the same as, or distinct from, the 0012 flaws. | New official advisory, verified Dec 3, 2026 |
| Dec 1, 2026 | Added CISA's Nov 30, 2026 alert on agentic offensive frameworks. | New official source |
| Dec 1, 2026 | Page reformatted to the standard notes template; no factual changes. | Formatting only |
| Nov 27, 2026 | Page created | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-005. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

Times on this page are UTC only. Last updated Dec 18, 2026, to add Mitel's Dec 17, 2026 revision 3.0 of MISA-2026-0015, with released security updates and 8 CVEs confirmed actively exploited, and CISA's addition of those 8 CVEs to its Known Exploited Vulnerabilities catalog at 19:46 UTC on Dec 18, 2026 (checked Dec 18, 2026, 22:35 UTC). Last updated Dec 11, 2026, to add Mitel's Dec 10, 2026 revision 2.0 of MISA-2026-0015 (checked Dec 11, 2026, 16:08 UTC). Dec 5, 2026: added the FBI IC3 PSA I-120526-PSA. Facts were checked against primary sources on Nov 26, 2026, the CISA alert was checked on Dec 1, 2026, MISA-2026-0015 was checked on Dec 3, 2026, and the FBI PSA was checked on Dec 5, 2026. If a source changes, we update this page and log it above.

Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
