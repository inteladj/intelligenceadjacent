---
title: "A letter says the FBI jobs portal hack claimed by ShinyHunters exposed more than 100,000 people, including security clearance files"
date: 2026-12-10
slug: fbi-hack-clearance-files-dec-2026
summary: "A Dec 9, 2026 letter from Rep. Jamie Raskin, the top Democrat on the House Judiciary Committee, to FBI Director Kash Patel says the FBI told Congress that the September hack of its recruiting portal, claimed by ShinyHunters, compromised personal information on at least 100,000 people, including security clearance investigation materials on White House personnel, federal judges and congressional staff, and that the total will likely be significantly higher. The letter also says Patel told staff not to put anything in writing about a separate investigation into the NCIC crime database breach. The FBI later said in posts on X that it told Congress before the required deadline and did not hide anything."
youtube: "https://youtu.be/xxovslpaKLI"
tags:
  - fbi
  - data-breach
  - shinyhunters
  - security-clearance
  - peoplesoft
  - ncic
  - government
cve:
  - CVE-2026-35273
severity: High
status: under investigation
episode: "IA-050"
pillar: Breaches and incidents
updated: 2026-12-10
draft: false
corrections:
  - date: 2026-12-10
    change: Page created for breaking Short IA-050.
    reason: Initial publication
  - date: 2026-12-10
    change: Added the FBI's response to the letter from its posts on X, and updated the Status line.
    reason: The FBI responded to the letter later on Dec 10, 2026
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against the letter itself, the committee's press release, and the outlets that reported it. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** a letter dated Dec 9, 2026 from Rep. Jamie Raskin, the top Democrat on the House Judiciary Committee, to FBI Director Kash Patel says that, in a report to Congress, the FBI stated the September hack of its recruiting portal compromised personal information on "at least 100,000 people" (source 2).
- **Who is in it:** the letter says the data includes personnel records of FBI agents and other federal, state and local law enforcement officers, plus "security clearance investigation materials" on White House personnel, federal judges and congressional staff. It says the total "will likely be significantly higher" (source 2).
- **Who claimed it:** the extortion group ShinyHunters claimed the hack of the FBIJobs.gov portal in September (sources 2, 8 and 9).
- **A second allegation:** the letter says the committee "has learned" that Patel told FBI personnel "not to put anything in writing" about the investigation into a separate November breach of the NCIC crime database. The letter does not cite documents for this (source 6).
- **Status:** the FBI has responded. Early on Dec 10, 2026, it did not immediately respond to requests for comment from Reuters, The Record or MS NOW (sources 3, 5 and 6). Later that day, the FBI's Rapid Response account on X said the bureau told Congress about incidents like this "BEFORE the mandated timeline" and "did not hide ANYTHING" (source 13). A second post said the director personally spoke to a bipartisan group of Gang of Eight members and that "The FBI did not 'cover up' anything" (source 14). The FBI has not published its own count of people affected.
- **Do this now:** if you applied to the FBI, work or worked there, or had a background check through it, consider a free credit freeze, and treat any message that uses your personal details to pressure you as a red flag.
- **The contrast:** in September the group claimed data on "almost ALL" of the FBI's workforce of roughly 35,000 people (source 3). The figure the FBI gave Congress, per the letter, is larger and reaches well beyond FBI staff.

| 100,000+ | 3 | 2 |
| --- | --- | --- |
| People affected, per the FBI's report to Congress as described in the letter | Branches of government whose staff had clearance files exposed, per the letter | Separate FBI breaches the letter asks the director to explain |

## Am I affected?

You may be affected if any of these apply to you, based on the letter and earlier reporting:

- You applied for an FBI job through FBIJobs.gov.
- You are a current or former FBI employee.
- You are a federal, state or local law enforcement officer whose personnel records the FBI held (source 2).
- You had a security clearance investigation done by the FBI, for example as White House staff, a federal judge or a congressional staffer (source 2).

The FBI has not published a notification page, a count of its own, or a list of affected groups. The committee's press release says the FBI told Congress it would take months to learn the full extent and notify people (source 1). The letter says that when the FBI briefed Congress, "tens of thousands of affected individuals had yet to receive any notification" (source 2). If you have not heard from the FBI, that does not tell you either way.

## What happened

The short version: on Sep 22, 2026, ShinyHunters said it had broken into the FBI's jobs portal and stolen data on employees and applicants. The FBI said it was investigating. On Dec 10, 2026, the committee's Democrats published a letter saying the FBI has now told Congress the hack reached at least 100,000 people, including clearance files.

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Jun 10, 2026 | Time of day not published. Oracle issues a security alert and patch for a PeopleSoft PeopleTools flaw. | Oracle |
| Sep 21, 2026 | Time of day not published. The break-in takes place, according to NBC News. | NBC News |
| Sep 22, 2026 | Time of day not published. ShinyHunters claims the FBIJobs.gov hack and 2 TB to 3 TB of data. | BleepingComputer |
| Sep 22, 2026 | Time of day not published. The FBI designates the matter a cybersecurity incident. | Justice Department notice, via NBC News |
| Sep 23, 2026 | Time of day not published. The FBI says it is investigating the group's claims about the portal. | FBI statement, via AP |
| Nov 21, 2026 | Time of day not published. Press reports say the FBI is investigating a breach of NCIC. | Raskin letter, citing CNN, Fox News and AP |
| Dec 9, 2026 | Time of day not published. Raskin dates his letter to Patel asking him to testify by year's end. | Raskin letter |
| Dec 10, 2026, 10:00 | MS NOW reports the letter, which it says it obtained. | MS NOW |
| Dec 10, 2026, 10:45 | Reuters reports the letter; the FBI did not immediately return a message seeking comment. | Reuters |
| Dec 10, 2026, 17:28 | The FBI's Rapid Response account on X says it told Congress before the mandated timeline. | FBI Rapid Response on X |
| Dec 10, 2026, 20:05 | A second FBI post says the director briefed Gang of Eight members and denies a cover-up. | FBI Rapid Response on X |
| Not published | The FBI's own count, list of data types, and notification timeline. | Not disclosed |

Where no time of day is published, we do not invent one.

The letter's account of the entry point: the hackers exploited a critical flaw in software used by the website, made by Oracle, which had issued a warning and a patch in June. The letter says federal cybersecurity officials ordered agencies to patch within three days, the FBI and its contractor took the affected systems offline, and then, a month later, put them back online running a different version that did not include the fix. It says the gap stayed open "more than two months" and closed only after the FBI found it had been hacked (source 2). The FBI has not published its own account. An FBI official told MS NOW that the breach came from a vulnerability in software maintained by a third-party vendor (source 6).

## What was taken, and what it means

This table separates what the letter says the FBI told Congress from the group's claims and from what reporters verified.

| Item | State | Who says so |
| --- | --- | --- |
| People affected | At least 100,000; total "will likely be significantly higher" | FBI report to Congress, as described in the letter |
| Clearance files | "Security clearance investigation materials" on White House personnel, federal judges and congressional staff | FBI report to Congress, as described in the letter |
| Law enforcement records | Personnel records of FBI agents and other federal, state and local officers | FBI report to Congress, as described in the letter |
| Data on the affected system | Social Security numbers, dates of birth, phone numbers, addresses, emergency contacts | Justice Department notice to lawmakers, via NBC News |
| Medical records | A small sample of medical and psychiatric records partially authenticated | Reuters |
| Volume | 2 TB to 3 TB, covering nearly all current and former employees and applicants | ShinyHunters' claim, unverified |
| Other FBI systems | Background screening, medical and other internal services | ShinyHunters' claim; Reuters could not corroborate all of it |
| Notification | Tens of thousands not yet notified when the FBI briefed Congress | Raskin letter |
| FBI response | Says it told Congress before the mandated timeline, hid nothing, and denies a cover-up | FBI Rapid Response on X |
| FBI count of people affected | Not published by the FBI | Not disclosed |

What it means, plainly: background-check files exist to find anything that could be used to pressure someone. The letter's concern is that this kind of record, on officials in all three branches of government, is now in criminal hands (source 2). The FBI's posts dispute the cover-up allegation and say it told Congress early. They do not address the letter's figures on people affected or clearance files, and the FBI has not said what it is doing for the people involved.

### The FBI's response

In a post on X at 17:28 UTC on Dec 10, 2026, the FBI's official Rapid Response account wrote: "Mr. Raskin may be misinformed but the FBI is statutorily required to inform Congress of incidents like this - and we did so BEFORE the mandated timeline. This FBI did not hide ANYTHING." A spokesperson referred The Record to that post (sources 13 and 5).

In a second post at 20:05 UTC, the same account wrote that the director "personally spoke to a bipartisan group of members from the Gang of Eight regarding the incident" and offered more phone briefings, and that Gang of Eight staff from both parties were also briefed. It added that this was "in addition to notifying Congress BEFORE the statutorily required deadline" and that "The FBI did not 'cover up' anything. Nonsense" (source 14). CBS News reported the same denial (source 15).

The FBI's posts speak to how it informed Congress. They do not directly address the letter's claim that staff were told not to put anything in writing about the NCIC investigation. An FBI source told NewsNation that the bureau "preemptively told Congress that these attacks were happening" (Research and inspiration).

## Technical breakdown

The letter does not name a CVE. Its footnote points to the June 2026 listing of a flaw in Oracle PeopleSoft PeopleTools, and the matching record is CVE-2026-35273, a flaw that Oracle rates 9.8 out of 10 and says can be exploited remotely without a login (sources 2, 10 and 12). Earlier reporting said the group claimed a PeopleSoft zero-day, and one outlet said it was unclear whether that was a new flaw or this one. The FBI has not named the flaw in public.

| Question | What is known | What is not |
| --- | --- | --- |
| Entry point | A flaw in Oracle software used by FBIJobs.gov, per the letter; vendor software, per an FBI official | Whether it was CVE-2026-35273 or a new flaw, in the FBI's own words |
| Patch status | Systems restored a month after going offline on a version without Oracle's fix, per the letter | Why that version was deployed |
| Scope | At least 100,000 people, per the FBI's report as described | The final number |
| NCIC | The FBI is investigating a November breach | How attackers got in, and whether records were taken, altered or deleted |
| Who did it | ShinyHunters claimed the portal hack | No public FBI attribution for NCIC |

Analysts at Vectra, citing Mandiant, wrote that some organizations relied on a firewall rule instead of Oracle's patch, and that attackers found a way around that rule. Patched systems were protected. That is outside analysis, not an FBI finding (Research and inspiration).

## Detection and indicators

The FBI has not published indicators for this incident. For people whose data may be in it, the practical risks are scams and pressure:

- An email, text or call that says it is from the FBI about the breach and asks you to "verify" details or pay for protection.
- A message that quotes your background-check details, finances or family to pressure you into doing something.
- New credit accounts or tax filings in your name that you did not open.

> **Official path.** If you hold a clearance or work in government, report any contact that tries to pressure you to your agency's security office. Report scams and extortion attempts at [ic3.gov](https://www.ic3.gov/) and [ReportFraud.ftc.gov](https://reportfraud.ftc.gov/). Do not reply to the sender, and do not pay.

For organizations that run Oracle PeopleSoft PeopleTools 8.61 or 8.62, the defensive check is simple: confirm Oracle's June 2026 patch for CVE-2026-35273 is installed on every internet-facing system, including rebuilt or restored ones (source 10).

## Protect yourself roadmap

### Individuals and families

1. If you applied to the FBI, work or worked there, or had an FBI background check, place a free credit freeze with each of the three credit bureaus. It does not affect your score (see Free tools).
2. Check your credit reports for accounts you do not recognize.
3. Treat any message that uses your personal details to pressure or frighten you as a red flag, and report it.
4. Be wary of messages claiming to be FBI breach notices. Check any notice through a contact you already have, not one in the message.

### Small business

1. If your staff include former FBI employees, applicants or cleared people, remind them that targeted phishing using personal details is likely after a breach like this.
2. If you run Oracle PeopleSoft, make sure the June 2026 patch is applied, not just a firewall workaround (source 10).

### Enterprise

1. Make sure restored or rebuilt systems are checked against the current patch level before they go back online. The letter describes a system that returned without the fix (source 2).
2. Preserve logs and share written findings across the response team during an incident.
3. Hold sensitive HR and background files away from internet-facing applications where you can.

### What not to panic about

- **"Every FBI agent's file is public."** The full-workforce figure is the group's claim. The FBI's count, per the letter, is at least 100,000 people, and the FBI has not published details.
- **"The FBI confirmed all of this."** The figures come from the letter's description of what the FBI told Congress. The FBI's response says it informed Congress early and denies a cover-up. It does not confirm or dispute the figures.
- **"The NCIC breach and the jobs portal hack are the same attack."** The letter treats them as two separate breaches, two months apart.

## Broader context and lessons learned

This is the latest in a run of breaches at US federal agencies this fall. Our earlier episode on the [federal breach wave](https://intelligenceadjacent.com/episodes/federal-breach-wave/) covers several of them.

The lesson is about patches and restores, not exotic hacking. According to the letter, a fix existed in June, the system was taken offline, and it came back without the fix. That is a process failure any large organization can repeat.

The second lesson is about disclosure. People whose data is involved cannot protect themselves well until they are told. The letter says tens of thousands had not been notified when the FBI briefed Congress (source 2).

The letter also makes political arguments about FBI staffing. We report the security facts it contains and do not assess those arguments. The FBI has since responded, and its response is described above. We will add a dated addendum if the FBI publishes its own count or if Patel testifies.

## Free tools, trainings, and runbooks

- [USA.gov: How to place or lift a security freeze on your credit report](https://www.usa.gov/credit-freeze). Links to all three credit bureaus.
- [AnnualCreditReport.com](https://www.annualcreditreport.com/). Free credit reports from the three bureaus.
- [FTC: IdentityTheft.gov](https://www.identitytheft.gov/). Steps to take if your personal information is misused.
- [FTC: ReportFraud.ftc.gov](https://reportfraud.ftc.gov/). Where to report a scam in the US.
- [FBI: Internet Crime Complaint Center (IC3)](https://www.ic3.gov/). Where to report extortion and online fraud.
- [Oracle: Security Alert CVE-2026-35273](https://www.oracle.com/security-alerts/alert-cve-2026-35273.html). The patch and affected versions.

## Sources

### Cited and authoritative

1. [House Judiciary Committee Democrats, "Ranking Member Raskin Demands FBI Director Patel Testify Before Year's End on Two FBI Cybersecurity Breaches" (Dec 10, 2026)](https://democrats-judiciary.house.gov/media-center/press-releases/ranking-member-raskin-demands-fbi-director-patel-testify-before-year-s-end-on-two-fbi-cybersecurity-breaches). Used for: the demand to testify; the FBI's disclosure to Congress of at least 100,000 people and clearance files; months to learn the extent and notify people; the NCIC allegation; NCIC's more than 18 million records.
2. [Rep. Jamie Raskin, letter to FBI Director Kash Patel (Dec 9, 2026, PDF)](https://democrats-judiciary.house.gov/sites/evo-subsites/democrats-judiciary.house.gov/files/evo-media-document/2026-12-09-raskin-to-patel-fbi-re-cyber-breaches.pdf). Used for: all direct quotes; the FBI's report to Congress as described; ShinyHunters' claim; the Oracle patch, offline period and restore without the fix; notification gap; the NCIC allegation.
3. [Reuters, via USA Today, "ShinyHunters' FBI hack hit more than 100,000 people, including judges, lawmaker says" (Dec 10, 2026, 10:45 UTC)](https://www.usatoday.com/story/news/crime/2026/12/10/shinyhunters-fbi-hack-hit-judges-white-house-staff/93171648007/). Used for: wire confirmation; the letter drew on what the FBI told Congress; no immediate FBI comment; the earlier "almost ALL" claim on a roughly 35,000-person workforce; the partially authenticated medical records sample.
4. [AP, "Hack of FBI jobs portal compromised personal information on more than 100,000 people, lawmaker says" (Dec 10, 2026)](https://apnews.com/article/fbi-patel-raskin-hacks-judges-white-house-31d4928946ef330d921821cd1aee542a). Used for: second wire confirmation of the figures and the group's name.
5. [The Record from Recorded Future News, "Raskin demands answers from FBI director over hacks that compromised sensitive data" (Dec 10, 2026)](https://therecord.media/raskin-demands-answers-from-fbi-patel-over-data-breaches). Used for: the group's claim of several terabytes; no immediate FBI comment at first publication; later update that an FBI spokesperson referred it to the FBI's post on X.
6. [MS NOW, "Kash Patel accused by top Democrat of attempting to cover up FBI cyber breach" (Dec 10, 2026, 10:00 UTC)](https://www.ms.now/news/kash-patel-accused-by-top-democrat-of-attempting-to-cover-up-fbi-cyber-breach). Used for: the letter cites no sources or documents for the NCIC allegation; the committee source's comment; the FBI official on vendor software; no immediate FBI comment.
7. [NBC News, "FBI warns ShinyHunters crime group that hacked agent data after arrest" (Sep 29, 2026)](https://www.nbcnews.com/tech/security/fbi-warns-shinyhunters-crime-group-hacked-agent-data-arrest-rcna600480). Used for: the Sep 21 break-in date; the Sep 22 incident designation and the data types on the affected system, from a Justice Department notice to lawmakers.
8. [AP, "FBI investigating apparent hack of its jobs website" (Sep 23, 2026)](https://apnews.com/article/fbi-criminal-hacking-group-jobs-website-beach-d627cbc6811344e7ad41e9f164cdf1c9). Used for: the FBI's Sep 23 statement that it was investigating the group's claims.
9. [BleepingComputer, "ShinyHunters claims FBI hack, data theft in PeopleSoft zero-day breach" (Sep 22, 2026)](https://www.bleepingcomputer.com/news/security/shinyhunters-claims-fbi-hack-data-theft-in-peoplesoft-zero-day-breach/). Used for: the group's own claims, which the outlet did not verify.
10. [Oracle, "Security Alert Advisory - CVE-2026-35273" (Jun 10, 2026)](https://www.oracle.com/security-alerts/alert-cve-2026-35273.html). Used for: the June PeopleSoft PeopleTools alert and patch, severity and affected versions.
11. [FBI, "National Crime Information Center (NCIC)"](https://le.fbi.gov/informational-tools/ncic). Used for: what NCIC is.
12. [CVE record CVE-2026-35273](https://www.cve.org/CVERecord?id=CVE-2026-35273). Used for: the official CVE record.
13. [FBI Rapid Response on X, post replying to NewsNation's report on the letter (Dec 10, 2026, 17:28 UTC)](https://x.com/FBI_Response/status/2131078663781392826). Used for: the FBI's statement that it told Congress "BEFORE the mandated timeline" and "did not hide ANYTHING."
14. [FBI Rapid Response on X, post quoting MS NOW's report on the letter (Dec 10, 2026, 20:05 UTC)](https://x.com/FBI_Response/status/2131118145385488866). Used for: the director's briefings of Gang of Eight members and staff; "The FBI did not 'cover up' anything. Nonsense."
15. [CBS News, "Rep. Raskin accuses Kash Patel of cover-up after FBI crime database hit by cyberattack" (Dec 10, 2026, updated 21:42 UTC)](https://www.cbsnews.com/news/rep-raskin-accuses-fbi-kash-patel-cover-up-cyberattack/). Used for: independent reporting of the FBI's denial of the cover-up allegation and its statement about notifying Congress.

### Research and inspiration

- [The Hill, "Rep. Jamie Raskin demands transparency from Kash Patel on FBI hack" (Dec 10, 2026)](https://thehill.com/national-security/6271464-jamie-raskin-kash-patel-fbi-hack-transparency/). The NCIC allegation rests on a tip.
- [NewsNation, "Democrat accuses Kash Patel of FBI cyberattack cover-up" (Dec 10, 2026)](https://www.newsnationnow.com/politics/democrat-accuses-kash-patel-fbi-cyber-attack-cover-up/). An FBI source says the bureau "preemptively told Congress"; quotes the FBI's X post.
- [CyberScoop, "Top House Dem accuses FBI director of cover-up in NCIC breach, demands testimony" (Dec 10, 2026)](https://cyberscoop.com/jamie-raskin-accuses-kash-patel-fbi-ncic-breach-cover-up/). Patel recently declined to comment on NCIC, citing a pending investigation.
- [Security Today, "Lawmaker Says September FBI Cyberattack Exposed Data on at Least 100,000 People" (Dec 10, 2026)](https://securitytoday.com/articles/2026/12/10/lawmaker-september-fbi-cyberattack-exposed-data-at-least-100000-people.aspx). Trade press summary of the letter.
- [NBC News, "Key Democrat demands answers on Kash Patel's handling of FBI database breaches" (Dec 10, 2026, 09:45 UTC)](https://www.nbcnews.com/politics/justice-department/key-democrat-demands-answers-kash-patels-handling-fbi-database-breache-rcna613746). Early report of the letter.
- [CBS News, "Dutch National Police arrest member of group that claimed to have hacked FBI" (Sep 29, 2026)](https://www.cbsnews.com/news/dutch-arrest-shinyhunters-fbi-hack/). Cited in the letter.
- [BBC News, "ShinyHunters: Dutch police arrest suspected member of group that claimed FBI hack" (Sep 29, 2026)](https://www.bbc.com/news/articles/cw5ym18znr0ro). The group's claims about other FBI systems.
- [The Register, "ShinyHunters claims FBI hack: 'This is NOT financially motivated'" (Sep 22, 2026)](https://www.theregister.com/security/2026/09/22/shinyhunters-claims-fbi-hack-this-is-not-financially-motivated/5298385). The group's stated motive.
- [SecurityWeek, "ShinyHunters Claims FBI Hack, Demands Retraction of Threat Report" (Sep 23, 2026)](https://www.securityweek.com/shinyhunters-claims-fbi-hack-demands-retraction-of-threat-report/). Unclear whether a new zero-day or CVE-2026-35273.
- [Vectra AI, "ShinyHunters Breached the FBI by Bypassing the Fix" (Sep 28, 2026)](https://www.vectra.ai/blog/shinyhunters-breached-the-fbi-by-bypassing-the-fix). Firewall-rule bypass analysis.
- [Rapid7, "Active Exploitation of Oracle PeopleSoft Zero-Day (CVE-2026-35273)" (Jun 12, 2026)](https://www.rapid7.com/blog/post/etr-active-exploitation-of-oracle-peoplesoft-zero-day-cve-2026-35273/). Exploitation timeline and mitigations.
- [NVD, CVE-2026-35273](https://nvd.nist.gov/vuln/detail/cve-2026-35273). Severity details.
- [NPR, "FBI hunting the hackers who stole its employees' sensitive data" (Sep 30, 2026)](https://www.npr.org/2026/09/30/nx-s1-5985202/fbi-hack-shinyhunters). The FBI's response in September.
- [CNN, "FBI grapples with fallout from massive data breach" (Sep 28, 2026)](https://www.cnn.com/2026/09/28/politics/fbi-fallout-data-breach-hacking). Employee reaction.
- [CNN, report on the NCIC breach (Nov 20, 2026)](https://www.cnn.com/2026/11/20/politics/fbi-hacked-again-target-crime-database). First report of the NCIC investigation.
- [Intelligence Adjacent, "Four federal breaches, one confirmed"](https://intelligenceadjacent.com/episodes/federal-breach-wave/). Our earlier federal breach episode.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 10, 2026 | Page created for breaking Short IA-050. | Initial publication |
| Dec 10, 2026 | Added the FBI's response to the letter from its posts on X, and updated the Status line. | The FBI responded to the letter later on Dec 10, 2026 |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-050. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with the FBI, the House Judiciary Committee, Oracle, or any organization named here.

Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice.
