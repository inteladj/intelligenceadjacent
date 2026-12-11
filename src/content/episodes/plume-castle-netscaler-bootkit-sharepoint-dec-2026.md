---
title: "Google: suspected China-linked spies hid malware on Citrix gateways that survives firmware upgrades"
date: 2026-12-11
slug: plume-castle-netscaler-bootkit-sharepoint-dec-2026
summary: "On Dec 10, 2026, Google Threat Intelligence Group and Mandiant described PLUME CASTLE, a suspected China-nexus espionage group that broke into telecom, aerospace and other organizations in North America and Europe in cases they investigated from July 2025 to July 2026. Google says the group planted a bootkit, FLASHHILL, on Citrix NetScaler gateways that survives reboots, configuration resets, application patching and firmware upgrades, so patching or rebooting alone will not evict it. On Windows servers it used SharePoint flaw CVE-2026-56164 as a zero-day in May 2026, before Microsoft's Jul 14 fix, stole ASP.NET secret keys and ran memory-only tools. Google says the first NetScaler break-in came through a suspected vulnerability it does not name, and no victim names or counts are public. Citrix shipped fixes for 12 other NetScaler flaws the same day, and neither company links them to this activity."
youtube: "https://youtu.be/xDC2JYBhiEA"
tags:
  - google
  - mandiant
  - plume-castle
  - citrix
  - netscaler
  - sharepoint
  - iis
  - espionage
  - cisa-kev
cve:
  - CVE-2026-56164
severity: High
status: report published Dec 10, 2026; NetScaler entry point not named
episode: "IA-056"
pillar: Exploited vulnerabilities and patches
updated: 2026-12-11
draft: false
corrections:
  - date: 2026-12-11
    change: Page created for breaking Short IA-056.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against Google's report, Citrix's bulletin and incident response guidance, Microsoft's Security Update Guide entry, CISA's alert and Known Exploited Vulnerabilities catalog, and the outlets that covered it. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** Google Threat Intelligence Group and Mandiant say a suspected China-nexus espionage group, PLUME CASTLE, planted a bootkit called FLASHHILL on Citrix NetScaler gateways. A bootkit hides in the code that starts a device, below the software that security tools watch. Google says it survives "system reboots, configuration resets, application patching, and appliance firmware upgrades" (source 1).
- **Who and where:** the cases Google investigated, from July 2025 to July 2026, hit telecommunications, aerospace and other organizations in North America and Europe. No victim names or counts are public (source 1).
- **Windows side:** the group used SharePoint flaw CVE-2026-56164 as a zero-day in May 2026, two months before Microsoft's Jul 14 fix, stole ASP.NET secret keys, and ran a memory-only toolkit named COLDSTART inside IIS web servers (sources 1, 5).
- **Not confirmed:** how the NetScaler gateways were first broken into. Google says "a suspected NetScaler vulnerability" and does not name one (source 1).
- **Do this now:** if you run NetScaler or on-premises SharePoint, patch SharePoint, run Citrix's updated compromise scan on every NetScaler, and treat a clean result as a data point, not proof. If a gateway is compromised, rebuild it (sources 1, 3, 4, 7).
- **The contrast:** the usual response to an exploited device is "patch it and reboot." Google's finding is that once this group is in, patching and rebooting alone will not remove it.

| Jul 14, 2026 | 0 | 0 |
| --- | --- | --- |
| Microsoft fixed the SharePoint flaw and CISA listed it as exploited | NetScaler flaws Google names as the way in | Victim names or counts made public |

## Am I affected?

**You may be if you run a customer-managed Citrix NetScaler ADC or Gateway, or on-premises Microsoft SharePoint Server.** Google describes two paths into Windows networks: attacking internet-facing SharePoint servers directly, and taking over NetScaler gateways and then reaching the Citrix StoreFront web servers behind them (source 1).

- **NetScaler:** Google does not list affected NetScaler versions, because it does not name the flaw. Its advice applies to any appliance you suspect (sources 1, 3).
- **SharePoint:** Microsoft's record for CVE-2026-56164 covers SharePoint Server Subscription Edition, 2019 and 2016. The fixed builds are 16.0.19725.20434, 16.0.10417.20175 and 16.0.5561.1001 or later (sources 1, 5). The record does not mention SharePoint Online.
- **Everyone else:** if you do not run these products, nothing in this story needs action from you. Google says the motive looks like intelligence gathering, not financial crime, and that data was stolen from "select targets" (source 1).

## What happened

Google and Mandiant published the report on Dec 10, 2026. It describes months-long intrusions the two teams investigated between July 2025 and July 2026. The activity overlaps with a group Microsoft tracks as Storm-2562 (sources 1, 7).

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Jul 14, 2026 | Time of day not published. Microsoft releases the fix for CVE-2026-56164 and marks it exploited. | Microsoft |
| Jul 14, 2026 | Time of day not published. CISA adds CVE-2026-56164 to its Known Exploited Vulnerabilities (KEV) catalog. | CISA |
| Dec 10, 2026 | Time of day not published. Google publishes the PLUME CASTLE report. | Google |
| Dec 10, 2026 | Time of day not published. Citrix publishes security bulletin CTX697390 for 12 NetScaler flaws. | Citrix |
| Dec 10, 2026 | Time of day not published. Citrix publishes its guidance for a suspected compromised NetScaler. | Citrix |
| Dec 11, 2026, 13:39 | Our check: no NetScaler flaw is named as the way in, and no CISA entry for this group. | Direct fetch |

The dates inside the investigation window are only given as months. Google says the group used the SharePoint flaw in May 2026, after Microsoft's May updates added new protections, and used a suspected, unnamed earlier SharePoint flaw to load COLDSTART in memory in early 2026 (source 1).

**What people assume versus what Google says.**

- **Assumed:** a patched, rebooted gateway is a clean gateway.
- **Google's finding:** "standard patching or rebooting alone will not evict the threat actor once access is established" (source 1).

## Scope and impact

This table keeps what is confirmed apart from what is not known.

| Item | State | Who says so |
| --- | --- | --- |
| Group is a suspected China-nexus cluster | Google's assessment, with "high confidence" that this group did the activity described | Google |
| Sectors and regions | Telecommunications, aerospace and others; North America and Europe | Google |
| Window of the cases investigated | July 2025 to July 2026 | Google |
| Motive | Intelligence gathering, including theft of intellectual property from select targets | Google |
| FLASHHILL survives reboots, resets, patching and firmware upgrades | Confirmed in Google's analysis | Google |
| SharePoint CVE-2026-56164 used as a zero-day in May 2026 | Confirmed; Microsoft fixed it Jul 14, 2026 | Google, Microsoft |
| How NetScaler gateways were first compromised | Not confirmed; "a suspected NetScaler vulnerability" | Google |
| Victim names or counts | Not published | None |
| CISA advisory on this group | None found when we checked | Our search |
| Link between the 12 same-day NetScaler fixes and this activity | None stated by Google or Citrix | Google, Citrix |

## Technical breakdown

**Two paths in.** Google describes direct attacks on external SharePoint servers, and compromise of perimeter NetScaler gateways chained into backend StoreFront IIS servers. Both ended the same way: ASP.NET key theft, quiet movement between Windows servers, and the in-memory COLDSTART framework (source 1).

**The bootkit.** FLASHHILL replaces the NetScaler's boot loader file. On each start it re-plants a web shell, a root shell, changed web server settings and a fake version of the `tar` utility named SMOKEHILL. SMOKEHILL watches for firmware upgrade activity and backs up and restores FLASHHILL, which is how it survives upgrades (source 1).

**The relay.** Google also describes a malicious web server module, WINDHILL, and tunneling scripts that pass the group's traffic through the gateway to StoreFront servers. In some cases the group added two hidden rules to the NetScaler configuration that let requests carrying a particular custom header skip the login and multifactor checks. Because the rules were saved as normal settings, they copied to backup appliances and survived configuration restores (source 1).

**On Windows.** Google says three tools, PEATWIRE, FLOATWIRE and PHASEWIRE, stole the keys ASP.NET uses to trust its own data (the validation and decryption keys). With those keys the group could forge requests that the server accepted and run code in memory, leaving little on disk. COLDSTART has nine core modules and 30 plugins, and Google calls it one of the most expansive memory-only toolkits Mandiant has seen in 2026 (source 1).

**Patience.** In one case the group went quiet for three weeks after antivirus flagged a tool, then came back with the SharePoint zero-day (source 1).

**The SharePoint flaw.** CVE-2026-56164 is a missing-authentication flaw in SharePoint Server. Microsoft rates it Moderate with a CVSS score of 5.3 and marks it as exploited. Google says Mandiant reported the zero-day to Microsoft (sources 1, 5).

## Detection and indicators

The compromise scan in NetScaler Console is the first check. Citrix's own documentation says its logic "keeps getting updated as more IoC's are discovered," and warns the indicators "might fail to identify actual compromises" (source 4). Google makes the same point: a "No Compromise Detected" result does not guarantee an appliance is clean (source 1).

- **Update and run the scan.** Reports say Citrix updated its scanner and told customers to run it as soon as possible (sources 7, 8). We did not find that sentence on a Citrix page, so treat the wording as reported, not as a Citrix quote we verified.
- **Check these files for tampering,** per Google: `/flash/boot/loader`, `/flash/nsconfig/.sigchk.disabled`, `/netscaler/nsstart.sh`, `/netscaler/nsstartpe.sh` and `/etc/httpd.conf`. Look for unexpected Apache modules such as `mod_auth_main.so` or `authnx_module` (source 1).
- **Audit the configuration.** Review `ns.conf`, archived copies and high-availability sync logs for content-switching or authentication rules that match custom HTTP headers (source 1).
- **On SharePoint and IIS,** look for ViewState verification failures (event code 4009), unexpected files in the ASP.NET temporary directories, and unauthorized certificate enrollments. Google also published indicators of compromise to registered users (sources 1, 8).

```bash
# Example only: list content-switching and authentication rules to review by hand
grep -nE "add (cs|authentication) (policy|Policy)" /nsconfig/ns.conf
```

> Google's report has the full indicator lists, and Citrix's incident response guidance (CTX694799) has the evidence steps. Follow them before you rebuild a device.

## Protect yourself roadmap

### Individuals and families

1. Nothing to do. This story is about company gateways and servers, not home devices.
2. If your employer or a service you use mentions a security update to its remote access, follow its instructions.

### Small business

1. Ask whoever runs your remote access and file sharing whether you use Citrix NetScaler or on-premises SharePoint.
2. If you do, ask three things: are the Microsoft updates from July 2026 installed, has the NetScaler compromise scan been run since Dec 10, and who owns the answer.
3. If you use a managed provider, ask for their result in writing.

### Enterprise

1. **SharePoint:** apply the Microsoft updates that fix CVE-2026-56164 on every farm node, disable anonymous access on external web applications, and turn on AMSI integration in Full mode (sources 1, 5, 6).
2. **NetScaler:** update the compromise scan in NetScaler Console, run it on every appliance, and also inspect the files and rules listed above (sources 1, 4).
3. **If a gateway may be compromised:** preserve evidence first, isolate it, and rebuild instead of cleaning it in place. Per Google and Citrix: destroy and redeploy virtual appliances, factory reset multi-tenant SDX hosts, and contact NetScaler Support for physical MPX devices (sources 1, 3).
4. **Rotate what the device could see:** the local `nsroot` account, key encryption keys, TLS certificates and private keys, and the LDAP, RADIUS and Active Directory credentials behind it. Restore only configuration backups from before the compromise, and stop high-availability sync until each node is checked (source 1).
5. **ASP.NET keys:** hunt for key-stealing tools before you rotate machine keys, or the new keys can be stolen again (sources 1, 6).
6. Do not assume the 12 same-day Citrix fixes are the way in. Install them on their own merits (source 2).

### What not to panic about

- **"Every NetScaler is infected."** Google describes specific intrusions, not a sweep of all devices.
- **"The 12 Citrix flaws fixed on Dec 10 are how they got in."** Neither Google nor Citrix says so. The bulletin does not mention this group or exploitation (sources 1, 2).
- **"Patching is pointless."** Patching SharePoint closes the zero-day path. Google's point is that patching does not remove an intruder who is already inside.
- **"This proves who did it."** Google says "suspected" PRC-nexus and assesses with high confidence that one group did this activity. We do not go beyond Google's wording.

## Broader context and lessons learned

Edge devices, such as gateways and firewalls, sit between the internet and the network, and many cannot run the endpoint security tools used on laptops and servers. A bootkit takes that further by living in the code that starts the device, so it comes back after the steps most teams treat as a reset. Google's advice to rebuild is a reminder that "patched" and "clean" are different states.

The Windows half repeats a technique from earlier episodes. Stealing ASP.NET machine keys was part of our coverage of NemesIIS in [IA-035](https://intelligenceadjacent.com/episodes/nemesiis-iis-cve-2026-142748-dec-2026/) and [IA-036](https://intelligenceadjacent.com/episodes/nemesiis-exploited-iis-aspnet-dec-2026/), and Microsoft's out-of-band IIS fix in [IA-052](https://intelligenceadjacent.com/episodes/iis-emergency-patch-exploited-dec-2026/). We do not link PLUME CASTLE to those stories. Google does not, and the shared piece is a technique, not an actor.

We will add a dated update if CISA publishes an advisory on this group, the NetScaler entry point is named, victim counts are published, or Google changes its report.

## Free tools, trainings, and runbooks

- [NetScaler Console compromise scan](https://docs.netscaler.com/us/en/netscaler-console-service/security-advisory-dashboard/ioc.html). Runs Citrix's indicator checks across managed appliances.
- [Citrix guidance for a suspected compromised NetScaler (CTX694799)](https://support.citrix.com/external/article/CTX694799). Evidence steps and rebuild guidance.
- [Microsoft's CVE-2026-56164 entry](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-56164). Fixed build numbers and the AMSI mitigation.
- [CISA's SharePoint hardening alert](https://www.cisa.gov/news-events/alerts/2026/07/14/cisa-urges-sharepoint-hardening-after-new-exploitations). Advice on machine keys, AMSI and exposure.
- [Configure AMSI integration with SharePoint Server](https://learn.microsoft.com/en-us/sharepoint/security-for-sharepoint-server/configure-amsi-integration). Microsoft's setup steps.

## Sources

### Cited and authoritative

1. [Google Cloud Blog, "From Edge Appliances to Fileless Windows Residency: PLUME CASTLE Deploys FLASHHILL Bootkit and COLDSTART Memory-Only Framework" (Dec 10, 2026)](https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework). Used for: the group, the dates, the targets, FLASHHILL, COLDSTART, key theft, the suspected NetScaler vulnerability, the quote, and the remediation steps.
2. [Citrix, security bulletin CTX697390 (initial publication Dec 10, 2026)](https://support.citrix.com/external/article/CTX697390). Used for: the 12 NetScaler flaws fixed the same day, CVE-2026-141110 to CVE-2026-141121, and that the bulletin does not mention this group or exploitation.
3. [Citrix, "Steps to Take if NetScaler ADC is Suspected to be Compromised" (CTX694799)](https://support.citrix.com/external/article/CTX694799). Used for: Citrix's own evidence, isolation and rebuild guidance.
4. [NetScaler docs, "Indicators of Compromise detection in NetScaler Console" (last published Dec 10, 2026)](https://docs.netscaler.com/us/en/netscaler-console-service/security-advisory-dashboard/ioc.html). Used for: what the compromise scan does, that its logic is updated, and Citrix's caveat that it can miss compromises.
5. [Microsoft Security Response Center, CVE-2026-56164 (released Jul 14, 2026)](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-56164). Used for: the fix date, "Exploited: Yes," Moderate severity with CVSS 5.3, and the fixed build numbers.
6. [CISA, "CISA Urges SharePoint Hardening After New Exploitations" (alert of Jul 14, 2026, last revised Aug 26, 2026)](https://www.cisa.gov/news-events/alerts/2026/07/14/cisa-urges-sharepoint-hardening-after-new-exploitations). Used for: the Jul 14, 2026 KEV listing of CVE-2026-56164 and the machine-key and AMSI hardening advice.
7. [The Hacker News, "SharePoint 0-Day Exploited 2 Months Pre-Patch, NetScaler Hit With Firmware-Resistant Bootkit" (Dec 11, 2026)](https://thehackernews.com/2026/12/sharepoint-0-day-exploited-2-months-pre.html). Used for: the report that Citrix updated its scanner and urged customers to run it, and the Storm-2562 overlap.
8. [Security Affairs, "SharePoint Zero-Day Exploited Two Months Before Patch as Hackers Compromise NetScaler Firewalls" (Dec 11, 2026)](https://securityaffairs.com/205275/apt/sharepoint-zero-day-exploited-two-months-before-patch-as-hackers-compromise-netscaler-firewalls.html). Used for: independent confirmation of the scanner update and that Google released indicators to registered users.
9. [Infosecurity Magazine, "China-Linked Hackers Exploit SharePoint Bug Two Months Before Patch" (Dec 11, 2026)](https://www.infosecurity-magazine.com/news/china-hackers-exploit-microsoft/). Used for: independent coverage of the May zero-day and the July 2025 to July 2026 window.
10. [CVE.org, CVE-2026-56164](https://www.cve.org/CVERecord?id=CVE-2026-56164). Used for: the CVE identifier record.

### Research and inspiration

- [TweetThreatNews on X (Dec 11, 2026)](https://x.com/TweetThreatNews/status/2131307037434724815). Practitioner coverage; our tools could not read it at research time, so nothing is quoted from it.
- [pol_md5sum on X (Dec 11, 2026)](https://x.com/pol_md5sum/status/2131353911294558303). Same.
- [Cybersecurity News, FLASHHILL coverage](https://cybersecuritynews.com/hackers-infect-citrix-netscaler-devices/). Summary of file paths and relay indicators.
- [PlayCISO, PLUME CASTLE write-up](https://playciso.com/blog/plume-castle-sharepoint-cve-2026-56164-netscaler-flashhill). Lists what Google did not disclose. Its KEV statement conflicts with CISA's alert (source 6), which we follow.
- [HOL, FLASHHILL and CVE-2026-56164](https://hol.org/blog/plume-castle-flashhill-netscaler-bootkit). Cross-check on the KEV date.
- [Kyberkit, PLUME CASTLE summary](https://kyberkit.com/en/articles/plume-castle-flashhill-bootkit-netscaler-coldstart-sharepoint). Summary table cross-check.
- [InfoSec Today repost of The Hacker News item](https://www.infosectoday.io/sharepoint-0-day-exploited-2-months-pre-patch-netscaler-hit-with-firmware-resistant-bootkit/). Shows the scanner wording in circulation.
- [SecurityWeek, CISA urges patching of exploited SharePoint flaws (Jul 15, 2026)](https://www.securityweek.com/cisa-urges-immediate-patching-of-exploited-sharepoint-vulnerabilities/). July context for the fix.
- [KEV entry mirror for CVE-2026-56164](https://cve.circl.lu/known-exploited-vulnerabilities-catalog/b9502bf2-2c02-4bd0-9d73-939c033e08de). Cross-check of the Jul 14 listing.
- [Abstract Security, NetScaler detection and hunting guide (Oct 3, 2026)](https://www.abstract.security/blog/netscaler-under-exploitation-a-consolidated-detection-and-hunting-guide). Earlier NetScaler exploitation, different flaws.
- [Microsoft, ASP.NET data protection overview](https://learn.microsoft.com/en-us/aspnet/core/security/data-protection/introduction). Background on ASP.NET keys.
- [Microsoft, Configure AMSI integration with SharePoint Server](https://learn.microsoft.com/en-us/sharepoint/security-for-sharepoint-server/configure-amsi-integration). Mitigation named by Microsoft.
- [Intelligence Adjacent, IA-035](https://intelligenceadjacent.com/episodes/nemesiis-iis-cve-2026-142748-dec-2026/). Earlier IIS and ASP.NET key coverage.
- [Intelligence Adjacent, IA-036](https://intelligenceadjacent.com/episodes/nemesiis-exploited-iis-aspnet-dec-2026/). Same.
- [Intelligence Adjacent, IA-052](https://intelligenceadjacent.com/episodes/iis-emergency-patch-exploited-dec-2026/). Same.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 11, 2026 | Page created for breaking Short IA-056. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-056. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with Google, Citrix, Microsoft or any organization named here. Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
