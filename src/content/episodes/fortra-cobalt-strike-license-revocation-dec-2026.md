---
title: "Fortra revoked every Cobalt Strike license after what it calls an \"AI-driven cybersecurity event\": what is confirmed, and what is not"
date: 2026-12-08
slug: fortra-cobalt-strike-license-revocation-dec-2026
summary: "Fortra says it revoked all current Cobalt Strike license keys and took the Cobalt Strike download server offline on Nov 30, 2026, at 15:38 UTC, after what it calls an AI-driven cybersecurity event. It says it believes customer information and download packages were not affected, and it is reissuing keys with the new 4.13.1 build. It has not said what AI-driven means, how the event started or what was accessed, and no attacker has been named."
youtube: "https://youtu.be/AAO1RXT1R2A"
tags:
  - fortra
  - cobalt-strike
  - red-team
  - penetration-testing
  - license-keys
  - vendor-incident
cve: []
severity: Medium
status: under investigation
episode: "IA-031"
pillar: Breaches and incidents
updated: 2026-12-10
draft: false
corrections:
  - date: 2026-12-08
    change: Page created for breaking Short IA-031.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against Fortra's own status page and Cobalt Strike blog, and the outlets that reported them. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** Fortra, the company behind the Cobalt Strike red team tool, says it "recently identified an AI-driven cybersecurity event." Its status page says the Cobalt Strike download server was taken offline on Nov 30, 2026, at 15:38 UTC. Its Cobalt Strike blog says it also revoked all current license keys (sources 1 and 2).
- **Status:** The investigation is ongoing with an external incident response firm. Fortra says it believes Cobalt Strike customer information and download packages were not affected, and that there is "no evidence of customer information being compromised." As of Dec 8, 2026, 12:58 UTC, its status page reports "no significant change" (source 1).
- **The fix on offer:** Cobalt Strike 4.13.1 is "functionally the same as 4.13" but rejects any 4.13 license and accepts new 4.13.1 licenses. Fortra's goal is for every customer to have a new key by the end of this week (source 2).
- **What is not public:** what "AI-driven" means, how the event started, when it began, what was accessed, and why every key was revoked. No attacker has been named, and no group has claimed it (sources 3, 4 and 7).
- **Do this now:** If you hold a Cobalt Strike license, wait for the new key from Fortra's own channels and treat license or download emails from anywhere else with suspicion. If you hunt Cobalt Strike as a defender, nothing published changes your detection work.
- **The contrast:** people read "all licenses revoked after a breach" as "attackers now have the tool." Fortra says download packages were not affected, and none of the sources report that the tool or its source code was taken. That is Fortra's belief, and the investigation is not finished.

| Nov 30, 2026, 15:38 UTC | 4.13.1 | 4 services |
| --- | --- | --- |
| Cobalt Strike download server taken offline | New build that rejects 4.13 licenses | Fortra services Fortra says it disabled |

## Am I affected?

You may be affected if any of these are true:

- You hold a Cobalt Strike license, for example as a red team, a penetration testing firm or an internal security team. Your current key was revoked, and you need a 4.13.1 license and build.
- You use Fortra Brand Protection, Suspicious Email Analysis or Cloud Email Protection. Fortra says it temporarily disabled externally facing services for these products, and customers "will be contacted with additional information" (source 1). Partial restoration was reported on Dec 8, 2026 (source 7).
- You have a penetration test or red team engagement booked in the next few weeks. New engagements, new operator machines and rebuilt team servers need the 4.13.1 build and a new key, and the download service is still offline (sources 2, 4 and 6).

If you are running an engagement on 4.13, Fortra says "your installation will keep working until your 4.13 license expires" (source 2).

Most defenders and most organizations are not directly affected. The revocation applies to licensed customers' keys. Fortra has not said anything about unlicensed copies, and we do not guess.

## What happened

The short version: Fortra says it detected anomalous activity, took the Cobalt Strike download server and several externally facing services offline, brought in an outside incident response firm, and later revoked every current Cobalt Strike license key and issued a new build and new keys.

Fortra's first status post is dated Nov 30, 2026, 15:38 UTC. It says Fortra "recently identified an AI-driven cybersecurity event," that it detected "anomalous activity," and that it "took immediate precautionary measures, including temporarily disabling certain externally facing services" for Cobalt Strike, Brand Protection, Suspicious Email Analysis and Cloud Email Protection (source 1). Fortra did not explain the term "AI-driven." Help Net Security notes that Fortra "has not said what part AI played in the incident" (source 4).

The status page then went quiet on detail for a week. Its next substantive update, on Dec 7, 2026, at 19:35 UTC, points to the "Cobalt Strike 4.13.1 and License Reissuance" article, which says Fortra revoked all current license keys. After that, the page posts hourly notes saying there is "no significant change in service status" (source 1).

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Nov 29, 2026 | Time of day not published. The Cloud Email Protection web app is reported down for about two hours. | CyberSIXT, from Fortra status pages |
| Nov 30, 2026, 15:38 | The Cobalt Strike download server is taken offline; Fortra posts that it identified an AI-driven cybersecurity event. | Fortra status page |
| Dec 4, 2026, 21:32 | Suspicious Email Analysis and Brand Protection are reported taken offline. | CyberSIXT, from Fortra status pages |
| Dec 5, 2026, 19:41 | Cloud Email Protection is reported down again, until Dec 6, 2026, 18:00. | CyberSIXT, from Fortra status pages |
| Dec 7, 2026, 19:35 | Fortra's status page points to the 4.13.1 and License Reissuance article. | Fortra status page |
| Dec 7, 2026 | Time of day not published. The article says all current license keys were revoked and 4.13.1 is coming. | Fortra, Cobalt Strike blog |
| Dec 8, 2026 | Time of day not published. BleepingComputer, Help Net Security and The Hacker News report the revocation. | BleepingComputer; Help Net Security; The Hacker News |
| Dec 8, 2026, 12:58 | Status page: "no significant change"; the next update is promised by 14:00 UTC. | Fortra status page |
| Dec 8, 2026, 21:03 | Status page: the downloads server is being brought back online; new license keys are being distributed. | Fortra status page |
| Dec 8, 2026, 21:55 | Status page: "Cobalt Strike download server is back online"; new license keys are being distributed to all customers. | Fortra status page |
| Dec 9, 2026 | Time of day not published. Dark Reading quotes a Fortra spokesperson: a cyberattack with an AI assisted component. | Dark Reading (Fortra spokesperson) |

Where no time of day is published, we do not invent one. The Nov 29, Dec 4 and Dec 5 rows come from one secondary source reading Fortra's other status pages (source 7), so treat them as reported, not confirmed by us.

## Scope and impact

This table keeps what is confirmed apart from what is not.

| Item | State | Who says so |
| --- | --- | --- |
| Cobalt Strike download server taken offline Nov 30, 2026, 15:38 UTC | Confirmed by the company | Fortra status page |
| All current Cobalt Strike license keys revoked | Confirmed by the company | Fortra, Cobalt Strike blog |
| Externally facing services for Cobalt Strike, Brand Protection, Suspicious Email Analysis and Cloud Email Protection temporarily disabled | Confirmed by the company | Fortra status page |
| An external incident response firm is investigating | Confirmed by the company | Fortra status page |
| Customer information not affected; no evidence of customer information being compromised | Company's own belief, investigation ongoing | Fortra status page; Cobalt Strike blog |
| Download packages not affected | Company's own belief, investigation ongoing | Fortra, Cobalt Strike blog |
| 4.13.1 rejects any 4.13 license; 4.13 engagements run until the license expires | Confirmed by the company | Fortra, Cobalt Strike blog |
| New keys to all customers by the end of this week | The company's goal, not a result | Fortra, Cobalt Strike blog |
| What "AI-driven" means | Not disclosed | None |
| How the event started, when it began, what was accessed | Not disclosed | None |
| Whether license material was exposed | Not disclosed | None |
| Whether source code or builds were taken | Not stated by Fortra; not reported by any source | None |
| Who is responsible | Not disclosed; no claim of responsibility found | None |

## Technical breakdown

Fortra has published no technical detail: no entry point, no malware, no indicators and no description of what "AI-driven" involved. We do not guess any of them, and we do not attribute the event to anyone.

What Cobalt Strike is: Fortra describes it as software for adversary simulations and red team operations, with Beacon as its post-exploitation payload (source 11). Help Net Security adds that it is sold only to vetted customers, and that Beacon is an implant that takes instructions from a team server (source 4). MITRE ATT&CK describes it as a commercial remote access tool that "bills itself as adversary simulation software" (source 10).

Why criminals show up in this story: older, cracked and leaked copies have been abused for years. Microsoft's Digital Crimes Unit, Fortra and Health-ISAC took joint legal and technical action against cracked, legacy copies in 2023 (source 9). Fortra says unauthorized copies seen in the wild have fallen by 80% since, that it has seized and sinkholed more than 200 malicious domains, and that in Operation MORPHEUS in July 2024, 593 of 690 flagged IP addresses were taken down (source 8).

What the record supports, in the order the company gives it:

| Step | What the company says | What it does not say |
| --- | --- | --- |
| 1. Detection | It identified an AI-driven cybersecurity event and detected anomalous activity | When it began, how, or what "AI-driven" means |
| 2. Containment | It took the download server offline and temporarily disabled four externally facing services | Which systems the activity touched |
| 3. Response | It engaged an external incident response firm | The firm's name or any findings |
| 4. License action | It revoked all current Cobalt Strike license keys | Why every key had to go, or whether license material was exposed |
| 5. Recovery | It is releasing 4.13.1 and reissuing keys, with a goal of the end of this week | When downloads return |

Why revocation matters, as our analysis and not Fortra's account. For red teams and penetration testers, a license key is what lets the tool run. Any new engagement, operator machine or rebuilt team server needs both the new build and a new key (source 6), and the download service is offline (source 4). Firms with tests booked this month depend on the reissue schedule more than on the revocation itself. For defenders, the tool is one they already hunt. Fortra has not said whether the revocation affects unlicensed copies already in circulation, so nothing here suggests the threat picture changes.

## Detection and indicators

No indicators of compromise have been published: no IP addresses, domains, file hashes or malware names. There is nothing technical to search your logs for from this event.

**What to watch** (defensive steps; none of these come from Fortra, which has published no indicators):

- If you are a customer, expect the new license from Fortra Customer Operations. Treat emails about license reissue, downloads or "urgent" account steps with suspicion unless they come through your usual Fortra channel.
- Do not take Cobalt Strike builds or keys from any source other than Fortra's own service while its download server is offline.
- Keep your existing detection for Cobalt Strike activity. Nothing published says it needs to change.
- Watch Fortra's status page and the Cobalt Strike blog for an update on root cause, scope, or what was accessed.

> **Official path.** The status page is Fortra's own record (source 1). Use contact details from Fortra's website or your existing account, not from an email or text.

## Protect yourself roadmap

### Individuals and families

1. This is a tool for security professionals, so you probably have no action to take.
2. If you read news about it, be wary of messages that use it as bait, such as "your license" or "your account" emails. Type a company's address yourself instead of clicking a link.
3. Use unique passwords and multi-factor authentication on your accounts anyway. It limits the damage from any breach.

### Small business

1. If you hire a penetration testing firm, ask whether the engagement depends on Cobalt Strike and whether the reissue schedule affects your dates.
2. If you use Fortra email or brand protection products, watch for Fortra's customer notices and confirm anything unusual through your account contact.
3. Warn staff about phishing that uses vendor-incident news.

### Enterprise

1. If you have a Cobalt Strike license, confirm through Fortra's known channels when your 4.13.1 key will arrive, and plan around downloads being unavailable.
2. Keep a record of who holds keys and builds, and where. Do not install builds from unofficial sources.
3. Review your vendor incident process: who gets notified, how you verify a real vendor notice, and what you do when a security vendor's own services go down. Use this event as a tabletop prompt.
4. If you rely on Fortra Brand Protection, Suspicious Email Analysis or Cloud Email Protection, check what is back online and what is not, and note any gaps in coverage.
5. Watch for a root-cause update and for any statement on what was accessed.

### What not to panic about

- **"Cobalt Strike was stolen."** Fortra says download packages were not affected. No source reports that the tool or its source code was taken.
- **"The AI hacked Fortra."** "AI-driven" is Fortra's wording. Fortra has not said what it means, and Help Net Security notes it has not said what part AI played.
- **"Customer data was exposed."** Fortra says there is no evidence of that. Its belief is based on an investigation that is still ongoing.
- **"Every Cobalt Strike copy just stopped working."** Fortra says running 4.13 engagements keep working until their license expires. The revocation is about licensed customers' keys.

## Broader context and lessons learned

A security vendor's own incident is a supply-chain question for its customers. A license key is a small thing, but revoking all of them at once is a big step for customers who depend on one vendor-run system. Fortra has not said whether license material was exposed, so we do not claim that is why it acted.

The gap between disclosure and detail is also worth noticing. Fortra's first post was Nov 30, 2026. The license notice arrived a week later. In between, other Fortra services reportedly went offline in stages (source 7), and the company then reported "no significant change" every hour. That is a common pattern while an investigation is open, and it means public detail may come late.

"AI-driven" is a label, not a finding. Until Fortra says what it covers, treat it as the company's description. We credit it to Fortra everywhere and do not read more into it.

Cobalt Strike's history adds a second layer. Because criminals have long abused cracked copies, Fortra, Microsoft and law enforcement have spent years trying to shrink that supply (sources 8 and 9). An incident at the vendor draws attention for that reason, but no source connects this event to any criminal use of the tool.

We will add an addendum here if Fortra publishes a root cause, says what was accessed, restores downloads, or if a group claims responsibility.

> **Update Dec 9, 2026:** Fortra's status page posted an update at 21:55 UTC on Dec 8, 2026: "Cobalt Strike download server is back online. We are in the process of distributing new license keys to all Cobalt Strike customers. Once customers receive their new license key, download Cobalt Strike 4.13.1 and discontinue use of the old version." An earlier update at 21:03 UTC on Dec 8, 2026 said the downloads server was "in the process of being brought back online." The incident is still marked "Investigating," and the status page still does not give a root cause or say what was accessed. The earlier lines on this page that say the download service is still offline describe the status before 21:55 UTC on Dec 8, 2026. ([Fortra status page](https://status.fortra.com/incidents/563daeea-043f-4ecb-9a16-f1dd19c77974))

> **Update Dec 9, 2026 (Dark Reading):** In an article published at 21:14 UTC on Dec 9, 2026, Dark Reading reports: "Today, a Fortra spokesperson tells Dark Reading that 'the event was a cyberattack that Fortra identified as having an AI assisted component.'" Dark Reading adds that "The company maintains that, at this time, there is no evidence of customer information being compromised. The company also asserts that Cobalt Strike download packages were not affected." It says "As of now, the Cobalt Strike download server is back online," and that "Fortra also tells Dark Reading additional security controls were added in version 4.13.1." It adds: "Fortra expects new licenses to be distributed to all customers by the end of the week." Dark Reading also says "Fortra has not said at this time exactly where the AI component came into play." Fortra did not give a time of day for the statement. ([Dark Reading](https://www.darkreading.com/cyberattacks-data-breaches/fortra-confirms-cobalt-strike-disruption-cyberattack))

## Free tools, trainings, and runbooks

- [Fortra status page](https://status.fortra.com/). Fortra's own record for the Cobalt Strike, Brand Protection, and email product incidents.
- [Fortra, Cobalt Strike product page](https://www.fortra.com/products/cobalt-strike). The vendor's own description of the tool.
- [MITRE ATT&CK, Cobalt Strike (S0154)](https://attack.mitre.org/software/S0154/). Techniques the tool is documented to use, for defenders building detections.
- [CISA, Recognize and report phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing). How to spot and confirm a suspicious message.
- [NIST SP 800-61 Rev. 2, Computer Security Incident Handling Guide](https://csrc.nist.gov/pubs/sp/800/61/r2/final). How organizations prepare for, contain and recover from incidents.
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework). A structure for identifying, protecting, detecting, responding and recovering, including supply-chain risk.
- [CISA, Cross-Sector Cybersecurity Performance Goals](https://www.cisa.gov/cross-sector-cybersecurity-performance-goals). Baseline practices for reducing common risks.
- [CISA, Tabletop Exercise Packages](https://www.cisa.gov/resources-tools/services/cisa-tabletop-exercise-packages). Ready-made exercises for a vendor-incident scenario.
- [FTC, ReportFraud](https://reportfraud.ftc.gov). Where to report a scam message that uses this news.
- [CISA, Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog). Check whether any vulnerability is later tied to this event.

## Sources

### Cited and authoritative

1. [Fortra status page, "Important Update Regarding Fortra Cobalt Strike" (opened Nov 30, 2026, 15:38 UTC; updates through Dec 8, 2026, 12:58 UTC)](https://status.fortra.com/incidents/563daeea-043f-4ecb-9a16-f1dd19c77974). Used for: the primary statement: the Cobalt Strike download server taken offline Nov 30, 2026 at 15:38 UTC; "Fortra recently identified an AI-driven cybersecurity event"; "no evidence of customer information being compromised"; the four disabled services (Cobalt Strike, Brand Protection, Suspicious Email Analysis, Cloud Email Protection); an external incident response firm; the Dec 7, 2026, 19:35 UTC pointer to the 4.13.1 article; the hourly "no significant change" updates through Dec 8, 2026.
2. [Cobalt Strike, "Cobalt Strike 4.13.1 and License Reissuance" (Fortra, published Dec 7, 2026)](https://www.cobaltstrike.com/blog/cobalt-strike-4131-and-license-reissuance). Used for: "we took our download server offline and revoked all current license keys"; belief that customer information and download packages were not affected; 4.13.1 "functionally the same as 4.13" but rejecting any 4.13 license; new licenses to all customers with a goal of the end of the week; 4.13 engagements keep working until the license expires; download service not yet restored. Note: returns 403 to curl; read through a fetch tool.
3. [BleepingComputer, "Fortra revokes all Cobalt Strike license keys after cyberattack" (Sergiu Gatlan, Dec 8, 2026, 02:36 AM ET)](https://www.bleepingcomputer.com/news/security/fortra-revokes-all-cobalt-strike-license-keys-after-cyberattack/). Used for: independent trade-press reporting; Fortra's quote; the questions a Fortra spokesperson had not answered (when detected, how attackers used AI, how they got in, whether data was stolen).
4. [Help Net Security, "Cobalt Strike licenses revoked by Fortra after security incident" (Zeljka Zorz, Dec 8, 2026)](https://www.helpnetsecurity.com/2026/12/08/cobalt-strike-license-revoked-security-incident/). Used for: "It has not said what part AI played in the incident"; what Cobalt Strike is (commercial adversary simulation framework, Beacon, team server, sold to vetted customers); cracked and leaked copies used by ransomware gangs and state-sponsored groups; the download service still offline.
5. [The Hacker News, "Fortra Revokes All Current Cobalt Strike License Keys After Reported AI-Driven Cyberattack" (Ravie Lakshmanan, Dec 8, 2026)](https://thehackernews.com/2026/12/fortra-revokes-all-current-cobalt.html). Used for: a third outlet confirming the revocation, the four affected services and the 4.13.1 steps. Its GreyNoise and AI-framework context is not used.
6. [ShiftDelete.net, "Fortra Revokes All Cobalt Strike License Keys After AI-Driven Attack" (Dec 8, 2026, 12:52 UTC)](https://shiftdelete.net/en/fortra-cobalt-strike-license-keys-revoked-cyberattack). Used for: the list of what Fortra has not said (what "AI-driven" means, how attackers got in, when it began, whether data left, whether license material was exposed) and the practical effect on red teams (new engagements need a 4.13.1 installer and key).
7. [CyberSIXT, "Fortra cyber incident: Cobalt Strike licence keys revoked" (Dec 8, 2026, 10:02 UTC)](https://cybersixt.com/originals/fortra-cobalt-strike-incident). Used for: the timeline of the other Fortra services as read from Fortra's status pages (Cloud Email Protection, Suspicious Email Analysis and Brand Protection outages Nov 29 to Dec 6, 2026; partial restoration Dec 8, 2026) and "No group has claimed the attack." Returns 403 to curl; read through a search excerpt.
8. [Fortra, "Update: Stopping Cybercriminals from Abusing Cobalt Strike" (Cobalt Strike blog, 2025)](https://www.cobaltstrike.com/blog/update-stopping-cybercriminals-from-abusing-cobalt-strike). Used for: Fortra's own account of unauthorized copies (down 80% in two years, more than 200 domains seized and sinkholed), and Operation MORPHEUS (690 IP addresses flagged in 27 countries, 593 taken down). Returns 403 to curl; read through a search excerpt.
9. [Microsoft On the Issues, "Stopping cybercriminals from abusing security tools" (Apr 6, 2023)](https://blogs.microsoft.com/on-the-issues/2023/04/06/stopping-cybercriminals-from-abusing-security-tools/). Used for: "cracked" legacy copies of Cobalt Strike abused by criminals to distribute ransomware, Fortra's vetting practices, and the 2023 court-ordered disruption with Fortra and Health-ISAC.
10. [MITRE ATT&CK, Cobalt Strike (S0154)](https://attack.mitre.org/software/S0154/). Used for: a neutral description of the tool as a commercial remote access tool that "bills itself as adversary simulation software."
11. [Fortra, Cobalt Strike product page](https://www.fortra.com/products/cobalt-strike). Used for: Fortra's own description (software for adversary simulations and red team operations; Beacon post-exploitation payload).

12. [Fortra status page, "Important Update Regarding Fortra Cobalt Strike" (opened Nov 30, 2026, 15:38 UTC; updates through Dec 8, 2026, 21:55 UTC; read Dec 9, 2026)](https://status.fortra.com/incidents/563daeea-043f-4ecb-9a16-f1dd19c77974). Used for: the Dec 9, 2026 addendum: the Dec 8, 2026, 21:55 UTC update that the Cobalt Strike download server is back online and that new license keys are being distributed to all Cobalt Strike customers, and the 21:03 UTC update that the downloads server was being brought back online.
13. [Dark Reading, "Fortra Confirms Cobalt Strike Disruption Was a Cyberattack" (Alexander Culafi, published 21:14 UTC, Dec 9, 2026)](https://www.darkreading.com/cyberattacks-data-breaches/fortra-confirms-cobalt-strike-disruption-cyberattack). Used for: the Dec 9, 2026 Dark Reading addendum: a Fortra spokesperson saying "the event was a cyberattack that Fortra identified as having an AI assisted component"; no evidence of customer information being compromised; download packages not affected; the download server back online; additional security controls in 4.13.1; new licenses expected to be distributed to all customers by the end of the week; Fortra has not said where the AI component came into play.

### Research and inspiration

- [The Five Nines, "Fortra revokes all Cobalt Strike license keys after AI-driven event" (Dec 8, 2026)](https://www.thefivenines.com/security/fortra-revokes-all-cobalt-strike-license-keys-after-ai-driven-event). Aggregator summary; notes the BleepingComputer questions went unanswered.
- [InfraStack incident page CMP-202612-6nlp2l](https://infrastack.ai/live/CMP-202612-6nlp2l). Automated summary with customer guidance; says it was not checked against the vendor's text, so not cited.
- [PulsAPI, Fortra status tracker (Dec 8, 2026, 11:34 UTC)](https://www.pulsapi.com/services/fortra). Mirrors the three open Fortra status incidents.
- [SecurityWeek, "Cobalt Strike Abuse Dropped 80% in Two Years" (Eduard Kovacs, Mar 10, 2025)](https://www.securityweek.com/cobalt-strike-abuse-dropped-80-in-two-years/). Press coverage of Fortra's takedown update.
- [Cybersecurity Dive, "Cobalt Strike takedown effort cuts cracked versions by 80%"](https://www.cybersecuritydive.com/news/cobalt-strike-takedown-effort-cuts-cracked-versions-by-80/741906/). Blocked to curl; seen in a search excerpt.
- [Cybernews, "Europol targets criminals abusing Cobalt Strike tool" (Jul 4, 2024)](https://cybernews.com/security/europol-targets-criminals-abusing-cobalt-strike-tool/). Operation MORPHEUS summary; unlicensed copies tied to Ryuk, Trickbot and Conti investigations.
- [Europol, "Europol coordinates global action against criminal abuse of Cobalt Strike"](https://www.europol.europa.eu/media-press/newsroom/news/europol-coordinates-global-action-against-criminal-abuse-of-cobalt-strike). The official Operation MORPHEUS release (page renders with JavaScript).
- [Microsoft Digital Crimes Unit, "Cracked Cobalt Strike" notice of pleadings](https://www.microsoft.com/en-us/corporate-responsibility/customer-security-trust/digital-crimes-unit/notice-of-pleadings/cracked_cobalt_strike/). Court filings for the 2023 action.
- [CISA, Recognize and report phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing). Phishing guidance for customers expecting license emails.
- [Fortra status page home](https://status.fortra.com/). Shows the separate Brand Protection and Cloud Email Protection and Suspicious Email Analysis incidents.
- [NIST SP 800-61 Rev. 2, Computer Security Incident Handling Guide](https://csrc.nist.gov/pubs/sp/800/61/r2/final). Incident handling background for vendor-incident planning.
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework). Supply-chain and vendor risk framing.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 8, 2026 | Page created for breaking Short episode IA-031. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-031. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

Times on this page are UTC only. Update Dec 9, 2026: added a dated addendum that Fortra's status page says the Cobalt Strike download server is back online as of 21:55 UTC on Dec 8, 2026, and that new license keys are being distributed to all Cobalt Strike customers, checked against the Fortra status page on Dec 9, 2026. Update Dec 9, 2026 (Dark Reading): added a dated addendum that a Fortra spokesperson told Dark Reading the event was a cyberattack with an AI assisted component, with no evidence of customer information being compromised, the download server back online and new licenses expected by the end of the week, checked against the Dark Reading article (published 21:14 UTC, Dec 9, 2026). Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
