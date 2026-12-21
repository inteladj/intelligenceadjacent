---
title: "Companies are pointing to AI after cyberattacks. Cyber agencies say it's known attacks, just faster"
date: 2026-12-21
slug: ai-driven-attacks-sec-filings-dec-2026
summary: "In December 2026, Allstate, Athene and RadNet each mentioned AI in SEC filings about cyber incidents, but in three different ways: Allstate says it now believes its attacks were AI-driven, Athene's AI line is its CEO's industry comment, and RadNet reports a rise in AI-driven attempts without tying AI to a specific incident. Cyber agencies in Switzerland, the UK and the US say the AI tools behind this wave run known attack chains against existing weaknesses, just much faster. The defense is closing known holes within hours and rotating anything that may have leaked."
youtube: "https://youtu.be/sCtkFJlQjyc"
tags:
  - ai-security
  - agentic-offensive-frameworks
  - sec-8k
  - allstate
  - athene
  - radnet
  - patch-management
cve:
  - CVE-2026-142748
severity: High
status: company disclosures under investigation; agency guidance published; AI role is each company's own claim
episode: "IA-076"
pillar: AI and security
updated: 2026-12-21
draft: false
corrections:
  - date: 2026-12-21
    change: Page created for long-form IA-076.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against the companies' own SEC filings, government cyber agency reports and alerts, and security researchers' published findings. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** In December 2026, three US public companies mentioned AI in SEC filings about cyber incidents. Allstate says it "now believes" suspicious activity that began Nov 18, 2026 was "artificial intelligence-driven cyberattacks" (source 3). Athene says an attacker likely reached personal information on "a substantial number of individuals" (source 4). RadNet reports "a recent increase in AI-driven attempted cybersecurity intrusions" (source 5).
- **Status:** all three investigations are ongoing. None of the companies has named an attacker or published a count of affected people. No regulator has confirmed the role AI played in any of the three cases.
- **What the agencies say:** Switzerland's National Cyber Security Centre says the tools behind most confirmed AI-agent attacks "execute known attack chains quickly, on a large scale and at minimal cost" (source 1). The UK NCSC says "none of the weaknesses being exploited are new or novel" (source 7). CISA says these frameworks don't change attackers' techniques or the vulnerabilities they target, only the speed and scale (source 6).
- **Do this now:** individuals, watch for breach notices and treat messages that quote your real details with suspicion. Organizations, patch critical internet-facing systems within 24 hours, put multi-factor sign-in everywhere it can go, and rotate secrets on anything that was exposed (sources 1, 6, 8).
- **The contrast:** an "AI hacking wave" sounds like brand-new attacks nobody can stop. The record says the opposite: known doors, opened much faster. That makes speed of patching, not novelty of defense, the deciding factor.

| 82, then 101 | 570 in under 90 minutes | 24 hours |
| --- | --- | --- |
| Incident reports to the Swiss NCSC in November, then in the first two weeks of December (up from about 40 a month) | Servers one AI-agent operator confirmed code execution on, per Wiz | The Swiss NCSC's outer limit for patching critical internet-facing systems |

## Am I affected?

**If you are a customer of Allstate, Athene or a RadNet or DeepHealth provider:** possibly, but nobody has said how many people are affected. Athene "anticipates" unauthorized access to personal information of "a substantial number of individuals" (source 4). RadNet says its investigation has identified potential exposure of patient data in its October and November incidents and is still assessing December (source 5). Allstate says the full scope "is not yet known" and that it will notify affected people and regulators as appropriate (source 3). Watch for a letter or email from the company itself.

**If you run internet-facing systems:** the agencies say you are a target whether or not you are in a specific sector. The Swiss NCSC has confirmed cases in public administration, education, IT services, logistics, energy, finance and insurance, telecommunications and transport, with "no discernible focus on specific industries or groups" (source 1).

**What has to be true for these tools to get in:** in the agencies' accounts, an exposed system with a known, unpatched flaw, a default or leaked credential, a misconfiguration, or a weak API (sources 2, 7). They are not described as using new, unknown techniques.

## What happened

Over three weeks, three filings and a set of agency reports told two different stories. The filings describe incidents in the companies' own words, and each uses "AI" differently. The agencies describe the tools behind the wave and say they run known attack chains faster. Wiz and ThreatDown's research on the NemesIIS flaw shows what "faster" means in practice.

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Nov 18, 2026 | Time of day not published. Allstate says periods of suspicious activity begin in its systems. | Allstate 8-K |
| Nov 24, 2026 | Time of day not published. Swiss NCSC confirms its first cases of attacks using AI agents. | Swiss NCSC |
| Nov 30, 2026 | Time of day not published. CISA publishes its alert on agentic offensive frameworks. | CISA |
| Dec 8, 2026 | Time of day not published. Microsoft patches the NemesIIS flaw, CVE-2026-142748. | Wiz |
| Dec 8, 2026, 23:22 | First NemesIIS exploit requests appear in the wild (Wiz gives an approximate time). | Wiz |
| Dec 9, 2026, 07:51 | Mass NemesIIS exploitation begins (Wiz gives an approximate time). | Wiz |
| Dec 9, 2026 | Time of day not published. Athene detects unauthorized activity and takes some systems offline. | Athene 8-K |
| Dec 9, 2026 | Time of day not published. One operator's AI agents reach 570 servers in under 90 minutes. | Wiz |
| Dec 10, 2026 | Time of day not published. ThreatDown times 57 seconds from first connection to ransomware. | ThreatDown |
| Dec 11, 2026 | Time of day not published. RadNet 8-K reports rising AI-driven attempts and three incidents. | RadNet 8-K |
| Dec 14, 2026 | Time of day not published. Athene 8-K expects a "substantial number of individuals" affected. | Athene 8-K |
| Dec 15, 2026 | Time of day not published. Missouri declares a state of emergency citing AI-driven incidents. | Missouri governor |
| Dec 15, 2026 | Time of day not published. CISA adds a SIGMA detection rule to its alert. | CISA |
| Dec 15, 2026, 22:01 | Allstate files an 8-K saying it now believes the activity was AI-driven cyberattacks. | SEC EDGAR |
| Dec 16, 2026 | Time of day not published. Swiss NCSC publishes its AI threat report and report counts. | Swiss NCSC |

### What each filing actually says about AI

Read side by side, the three filings use "AI" in three different ways:

- **Allstate (Dec 15, 2026):** the company's own belief about its own incident. It identified "periods of suspicious activity in its technology environment, which the Company now believes were artificial intelligence-driven cyberattacks." It took applications offline and suspended access to some systems, which disrupted customer service, agent support and new business sales (source 3).
- **Athene (Dec 14, 2026):** an industry-wide comment, not a finding about this attack. The filing describes unauthorized activity detected Dec 9, 2026. The AI language is a quote from its chief executive: "Agentic artificial intelligence is changing the cybersecurity landscape for every financial institution," and attacks "can now move with unprecedented speed and scale" (source 4).
- **RadNet (Dec 11, 2026):** a trend claim. RadNet says it is "experiencing a recent increase in AI-driven attempted cybersecurity intrusions," then describes three incidents at its DeepHealth subsidiary in October, November and December 2026. The filing does not say which of the three, if any, involved AI. The October incident "exploited a vulnerability in older versions of eRAD software" (source 5).

All three were filed under Item 8.01, "Other Events." The SEC's 2023 rules require material cybersecurity incidents to be disclosed under Item 1.05, and SEC staff have encouraged companies to use a different item, such as 8.01, for incidents that are not material or not yet assessed (sources 13, 14). Allstate says it does not believe the incident has had, or is reasonably likely to have, a material impact (source 3). Athene says it "has not come to a conclusion" that the incident is reasonably likely to be material (source 4).

## Scope and impact

| Company | Filing date | What it says happened | What it says about AI | Data | Count |
| --- | --- | --- | --- | --- | --- |
| Allstate | Dec 15, 2026 | Suspicious activity from Nov 18; apps offline; service, agent support and sales disrupted | "now believes" the attacks were AI-driven | Not stated | Not yet known |
| Athene | Dec 14, 2026 | Unauthorized activity detected Dec 9; systems offline; no loss of funds found | CEO's industry comment only | Personal information expected | "A substantial number of individuals" |
| RadNet | Dec 11, 2026 | Three DeepHealth incidents (Oct, Nov, Dec); December interrupted some services | "increase in AI-driven attempted" intrusions | Potential patient data exposure | Not stated |

Outside these filings, public bodies are acting on the same trend. Missouri's governor signed Executive Order 26-23 on Dec 15, 2026, citing "recent artificial intelligence (AI)-driven cybersecurity incidents" nationwide, while saying state government systems "have not experienced any recent data breaches" (source 10). Virginia's governor mobilized a National Guard cyber team the same day, citing recent nationwide cyberattacks (source 11). In Switzerland, the NCSC says reports from critical infrastructure operators went from about 40 a month to 82 in November and 101 in the first two weeks of December. Its own analysis found evidence of more than 1,000 incidents involving AI agents, and it notified 17 affected Swiss companies (source 1).

## Technical breakdown

### What an agentic offensive framework is

The UK NCSC describes an agentic offensive framework (AOF) as software that lets an AI model work a set of off-the-shelf security tools. A typical framework will (source 7):

1. use a large language model to plan a sequence of attack steps
2. run the tools against a target
3. read the results and decide what to do next

Many began as tools for authorized penetration testing and red teaming. The Swiss NCSC says the number of these agents reachable on the internet "has almost doubled since October 2026" (source 2). CISA, the UK NCSC and the Swiss NCSC all name ARTEX as a common example (sources 2, 6, 7).

### What is new, and what isn't

| | Agencies say | Source |
| --- | --- | --- |
| Techniques | Unchanged: "do not change the tactics, techniques, and procedures" or "the vulnerabilities they target" | CISA (6) |
| Weaknesses | "None of the weaknesses being exploited are new or novel" | UK NCSC (7) |
| Speed | Discovery to exploitation in minutes; known chains run "quickly, on a large scale and at minimal cost" | UK NCSC (7), Swiss NCSC (1) |
| Coverage | Exhaustive: tries every endpoint, parameter and credential it finds | UK NCSC (7) |
| Stealth | Low today: noisy, many alerts | UK NCSC (7), Swiss NCSC (1) |

The UK NCSC lists the weaknesses being hit: credentials committed to code repositories, misconfigured infrastructure as code, default credentials or no authentication, and API weaknesses. After a foothold, the agents exploit over-privileged credentials and flat networks (source 7).

### What "faster" looked like with NemesIIS

NemesIIS (CVE-2026-142748) is a pre-authentication remote code execution flaw in classic ASP.NET on IIS, covered in IA-036 and IA-052. Wiz's timeline, in UTC (source 8):

- Dec 8: disclosure and Microsoft's patch.
- About 23:22 on Dec 8: first exploit requests in the wild.
- About 07:51 on Dec 9: mass exploitation; one hosted fleet alone saw about 125,000 exploit requests from about 620 sources that day.

Wiz also read one operator's exposed files, including the AI agents' prompt history. On Dec 9, 2026, the agents tested 6,392 IIS URLs, found 584 vulnerable and verified code execution on 570 hosts in under 90 minutes. About three hours after the first order, the operator told the agents to scan every US IP range (source 8).

Separately, ThreatDown recorded an intrusion through the same flaw that went from the first inbound connection to the first ransomware detection in 57 seconds on Dec 10, 2026. ThreatDown does not say AI was used in that case (source 9).

### Why patching is only step one

Wiz found that on thousands of compromised servers, attackers took the ASP.NET machine keys. Those keys let an attacker forge data the server trusts and get code execution again through a path the NemesIIS patch does not close. Wiz says rotation, not only patching, is required for any exploited server (source 8). The same logic applies to any automated intrusion that reads configuration files: passwords, connection strings and API keys taken before the patch still work after it.

## Detection and indicators

The agencies describe today's frameworks as noisy. That helps defenders only if someone acts on the alerts quickly (sources 1, 7).

**Signs CISA and the UK NCSC point to** (general patterns, not indicators for any of the three companies):

- High-volume bursts of scanning or login attempts against internet-facing services
- Security tools being disabled
- Outbound traffic from a server that doesn't match its normal behavior
- Rapid attempts across every endpoint, parameter and credential an attacker finds
- On IIS servers hit by NemesIIS, the IIS worker process launching the Visual Basic compiler, per ThreatDown's write-up (source 9)

**Lure themes to flag** (not confirmed campaigns; expected based on the Swiss NCSC's public warning about stolen personal data):

- A message that quotes your real policy, claim or patient details and asks you to "verify" something
- A breach "notice" with a link to claim credit monitoring that you didn't expect
- A call claiming to be from your insurer's fraud team asking you to read back a code

> **Official path.** CISA's alert includes a SIGMA detection rule in its detection rules repository (source 6). For a breach notice, type the company's address yourself or call the number on your card or policy. Do not use a link or number from the message.

## Protect yourself roadmap

### Individuals and families

1. Watch for an official notice by mail or email from the company itself if you are an Allstate, Athene or RadNet-affiliated customer (sources 3, 4, 5).
2. If a notice says your personal details were taken, consider a credit freeze or fraud alert (source 15).
3. Expect phishing that uses your real details. The Swiss NCSC warns that personal data "generally cannot be changed," unlike passwords (source 1).
4. Turn on multi-factor sign-in, ideally passkeys, wherever you can (sources 1, 2).

### Small business

1. Patch critical internet-facing systems immediately, or within 24 hours at the latest. If you can't, restrict access or take the system offline (source 1).
2. Put multi-factor authentication on email, remote access and admin pages (sources 1, 6).
3. Turn off systems and accounts nobody uses. The UK NCSC says compromised services are sometimes ones an organization forgot about (source 7).
4. Arrange an incident response provider in advance. The Swiss NCSC says these firms are reaching the limits of their capacity (source 1).

### Enterprise

1. Inventory everything exposed to the internet, and put what you can behind authentication: an identity-aware proxy, VPN-only access or mutual TLS (source 7).
2. Adopt a "patch first, fix later" stance for critical internet-facing flaws, using automation where you can (source 1).
3. Hunt for high-volume bursts and disabled security tools, and load CISA's SIGMA rule (source 6).
4. After any exposure, rotate machine keys, credentials, connection strings and API keys, not only the software (source 8).
5. Rehearse incident response for automated attacks, with named owners who are pre-approved to take systems offline (sources 1, 6).

### What not to panic about

- These tools are not described as having new attack techniques. The agencies say they use known methods against existing weaknesses (sources 6, 7).
- They are noisy today, which gives monitored environments a real chance to catch them (sources 1, 7).
- The Swiss NCSC says none of the attacks it knows of caused outages beyond precautionary shutdowns (source 1).
- A company saying "AI" in a filing does not, by itself, tell you your data was taken. Wait for the company's notice.

## Broader context and lessons learned

The Allstate, Athene and RadNet filings are the companies' own accounts. The AI part of each is a claim. Allstate offers a belief, Athene offers an industry comment, and RadNet describes a trend. Treating all three as "AI attacked them" flattens real differences, and none of them shows how the AI was involved.

The agency accounts are more consistent, and more useful. CISA, the UK NCSC and the Swiss NCSC all describe the same shift: no new doors, just far less time between an exposure and its exploitation. That matches IA-005's thesis from Nov 2026 that AI-assisted intrusions "walk through old doors," now with three more weeks of evidence. It also connects to IA-036 and IA-052 (NemesIIS), IA-040 (attacks on state unemployment systems) and IA-072 (MetLife).

The Swiss NCSC adds a structural point. It counts an average of 132 new CVEs a day in 2025 and 325 a day in 2026, while AI agents find unpatched systems faster (source 1). Patch windows measured in weeks were built for a slower world.

Lessons, in short:

- Read the exact words in a disclosure before repeating a headline.
- Speed of patching now matters more than novelty of defense.
- Plan for what leaked, not only for the hole it leaked through.

## Free tools, trainings, and runbooks

- [CISA, Defending Against Malicious Use of Agentic Offensive Frameworks](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks): the actions list and a link to the SIGMA rule.
- [UK NCSC, Familiar weaknesses, exploited faster](https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks): five questions to test your exposure.
- [Swiss NCSC press release and report](https://www.bacs.admin.ch/en/newnsb/e49tO-t4z6Nk): recommendations for companies, small businesses and the public.
- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog): a free list of flaws attackers are already using, for prioritizing patches.
- [FTC, Credit Freezes and Fraud Alerts](https://consumer.ftc.gov/articles/what-know-about-credit-freezes-fraud-alerts): how to freeze your credit for free.

## Sources

### Cited and authoritative

1. [Swiss National Cyber Security Centre, "AI agents are changing the cyberthreat situation: NCSC urges companies to act swiftly" (Dec 16, 2026)](https://www.bacs.admin.ch/en/newnsb/e49tO-t4z6Nk). Used for: the "known attack chains" quote, report counts, sectors, data-leak and phishing warning, CVE growth, noisy agents, incident response capacity, the 24-hour patch advice, 1,000+ incidents and 17 notified companies, and attribution limits.
2. [Swiss NCSC, "Cyberattacks involving AI agents: First confirmed cases in Switzerland" (Nov 24, 2026)](https://www.bacs.admin.ch/en/26-ki-agenten-1-en). Used for: first confirmed cases, how the frameworks work, the near-doubling of internet-accessible agents since October 2026, and MFA advice.
3. [The Allstate Corporation, Form 8-K, Item 8.01 (Dec 15, 2026)](https://www.sec.gov/Archives/edgar/data/899051/000089905126000166/all-20261215.htm). Used for: the Nov 18 start, the "now believes" AI wording, service disruption, unknown scope and the materiality statement.
4. [Athene Holding Ltd., Form 8-K, Item 8.01 (Dec 14, 2026)](https://www.sec.gov/Archives/edgar/data/1527469/000152746926000095/ahl-20261214.htm). Used for: Dec 9 detection, systems offline, no loss of funds found, "a substantial number of individuals", the CEO quote and the materiality statement.
5. [RadNet, Inc., Form 8-K, Item 8.01 (Dec 11, 2026)](https://www.sec.gov/Archives/edgar/data/790526/000168316826009451/radnet_8k.htm). Used for: the AI-driven attempts wording, the three DeepHealth incidents, the eRAD flaw and potential patient data exposure.
6. [CISA, "Defending Against Malicious Use of Agentic Offensive Frameworks" (Nov 30, 2026; revised Dec 15, 2026)](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks). Used for: the unchanged-TTPs finding, recommended actions, detection signs and the SIGMA rule.
7. [UK National Cyber Security Centre, "Familiar weaknesses, exploited faster: defending against agentic cyber attacks" (Nov 2026)](https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks). Used for: how frameworks work, "none of the weaknesses being exploited are new or novel", the weakness list, noise, forgotten systems and putting services behind authentication.
8. [Wiz Research, "NemesIIS Aftermath: What Attackers Ran on 6,000 IIS Servers, Seen Without an Agent" (Dec 15, 2026)](https://www.wiz.io/blog/nemesiis-aftermath-agentless-post-exploitation). Used for: the NemesIIS UTC timeline, the 6,392/584/570 figures, the scan-all-ranges order, machine-key theft and rotation.
9. [ThreatDown, "From NemesIIS exploit to Weaxor ransomware in 57 seconds" (Dec 14, 2026)](https://www.threatdown.com/blog/from-nemesiis-exploit-to-weaxor-ransomware-in-57-seconds/). Used for: the 57-second chain, the "zero margin" quote and the IIS compiler detection sign.
10. [Office of the Missouri Governor, Executive Order 26-23 release (Dec 15, 2026)](https://governor.mo.gov/press-releases/archive/governor-kehoe-signs-executive-order-declaring-state-emergency-further). Used for: the state of emergency and the no-recent-breaches statement.
11. [Office of the Virginia Governor, Commonwealth Readiness Complex release (Dec 15, 2026)](https://www.governor.virginia.gov/newsroom/news-releases/2026/december-releases/name-1131160-en.html). Used for: the National Guard cyber team mobilization.
12. [TechCrunch, "Allstate finally admits massive tech outage was caused by AI-driven cyberattacks" (Dec 15, 2026)](https://techcrunch.com/2026/12/15/allstate-finally-admits-massive-tech-outage-was-caused-by-ai-driven-cyberattacks/). Used for: independent account of the Allstate filing and outage timing.
13. [SEC, "SEC Adopts Rules on Cybersecurity Risk Management, Strategy, Governance, and Incident Disclosure by Public Companies" (Jul 26, 2023)](https://www.sec.gov/news/press-release/2023-139). Used for: the material incident disclosure rule.
14. [SEC Division of Corporation Finance, "Disclosure of Cybersecurity Incidents Determined To Be Material and Other Cybersecurity Incidents" (May 21, 2024)](https://www.sec.gov/newsroom/speeches-statements/gerding-cybersecurity-incidents-05212024). Used for: Item 1.05 versus Item 8.01.
15. [FTC Consumer Advice, "Credit Freezes and Fraud Alerts"](https://consumer.ftc.gov/articles/what-know-about-credit-freezes-fraud-alerts). Used for: credit freeze and fraud alert steps.

### Research and inspiration

- [Google Cloud Threat Intelligence, "ARTEX and Friends: Enter Agentic Offensive Frameworks"](https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks)
- [Microsoft Security Blog, "ARTEX abuse expands as cybercriminals target financial sector" (Nov 6, 2026)](https://www.microsoft.com/en-us/security/blog/2026/11/06/artex-abuse-expands-as-cybercriminals-target-financial-sector/)
- [Microsoft Security Blog, "Defending against ARTEX with Microsoft Perception" (Nov 29, 2026)](https://www.microsoft.com/en-us/security/blog/2026/11/29/defending-against-artex-with-microsoft-perception/)
- [Sophos, "Access granted: Backstage at an ARTEX financial campaign"](https://www.sophos.com/en-us/blog/backstage-at-an-artex-financial-campaign)
- [Sophos, "ARTEX: what Sophos MDR is seeing"](https://www.sophos.com/en-us/blog/artex-what-sophos-mdr-is-seeing-and-what-we-re-doing-about-it)
- [The Record, "Healthcare imaging giant RadNet reports multiple AI-backed cyber intrusions" (Dec 15, 2026)](https://therecord.media/radnet-radiology-company-reports-cyberattacks)
- [SecurityWeek, "Medical imaging giant RadNet discloses multiple cybersecurity incidents"](https://www.securityweek.com/medical-imaging-giant-radnet-discloses-multiple-cybersecurity-incidents/)
- [Bloomberg, "Athene Cyberattack Hit 'Substantial Number' of Individuals" (Dec 14, 2026)](https://www.bloomberg.com/news/articles/2026-12-14/athene-says-cyberattack-hit-substantial-number-of-individuals)
- [Reuters, "Apollo's Athene reveals data breach as AI-fuelled hacks surge" (Dec 14, 2026)](https://www.reuters.com/technology/apollos-athene-reveals-data-breach-ai-fuelled-hacks-surge-2026-12-14/)
- [CSO Online, "Hackers turn NemesIIS exploit into ransomware attack in 57 seconds"](https://www.csoonline.com/article/4261231/hackers-turn-nemesiis-exploit-into-ransomware-attack-in-57-seconds.html)
- [Infosecurity Magazine, "NCSC Shares Guidance to Tackle Agentic Threat From ARTEX-Like Tools"](https://www.infosecurity-magazine.com/news/ncsc-tips-tackle-agentic-threat/)
- [IA-005: AI-assisted intrusions are here, and they walk through old doors](/episodes/ai-assisted-intrusions/)
- [IA-036: NemesIIS exploited](/episodes/nemesiis-exploited-iis-aspnet-dec-2026/)
- [IA-052: Microsoft's extra IIS fix](/episodes/iis-emergency-patch-exploited-dec-2026/)
- [IA-040: Attacks on state unemployment systems](/episodes/state-unemployment-systems-attacks-dec-2026/)
- [IA-072: MetLife benefits portals](/episodes/metlife-group-benefits-portals-exposed-dec-2026/)

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 21, 2026 | Page created | Initial publication |

## About this page

This page is the companion to Intelligence Adjacent episode IA-076. It is the source of truth for the video: if the two ever differ, this page wins, and changes are logged above as dated updates. Narration is AI-generated, and research is reviewed by a human. Intelligence Adjacent is an independent channel and is not affiliated with Allstate, Athene, RadNet, Wiz, ThreatDown or any organization named here.
