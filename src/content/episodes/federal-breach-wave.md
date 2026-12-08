---
title: "Four federal breaches, one confirmed: FinCEN, the CIA and ODNI system, NGA and Air Force Cloud One"
date: 2026-11-27
slug: federal-breach-wave
summary: "FinCEN has confirmed unauthorized access to some of its systems. The breach of a CIA and ODNI open-source intelligence system, NGA's involvement, and an intrusion at the Air Force's Cloud One platform are reported by news outlets citing unnamed sources and have not been confirmed by the agencies. No official link between the incidents and no attacker has been named. What is on the record, what isn't, and what defenders can take from it."
youtube: "https://youtu.be/Czqqqj-qfsE"
tags:
  - breaking
  - federal-government
  - fincen
  - cloud-security
  - control-plane
  - osint
  - incident-response
cve: []
episode: "IA-006"
severity: High
status: under investigation
pillar: Incidents
updated: 2026-12-07
draft: false
corrections:
  - date: 2026-12-01
    change: Page reformatted to the standard notes template; no factual changes.
    reason: Formatting only
  - date: 2026-11-28
    change: "Update: AP, citing one person familiar who was not authorized to speak publicly, reported that the Cloud One intrusion happened in early 2026, was a \"minor nuisance,\" affected no mission-critical or classified systems, and was mitigated by the Pentagon's Cyber Defense Command. The White House National Security Council and Homeland Security Council are investigating. PBS NewsHour reported that a US official confirmed the breach, said it was earlier this year, and said it was mitigated with no interruptions. That contrasts with Reuters' earlier report that the intrusion was found during upgrade work in the past month: officials now place the intrusion itself earlier in the year. The Air Force still declines to comment. No on-record Defense Department statement and no attribution."
    reason: "New reporting. Sources: AP via KARE 11, https://www.kare11.com/article/news/nation-world/hackers-got-into-the-air-force-cloud-computing-system/507-78622b71-2b45-4e20-9602-c7eeddee274e ; PBS NewsHour, https://x.com/NewsHour/status/2126786791076143433"
  - date: 2026-11-27
    change: "Update: Air Force Cloud One is now reported by Reuters and confirmed by a US official to NBC News (published Nov 27, 2026, 15:28 UTC). The Air Force still does not comment. No timing, scope, attribution or link to the other incidents has been confirmed. The Air Force has not confirmed it on the record."
    reason: "New reporting. Source: NBC News, https://www.nbcnews.com/news/us-news/hackers-attack-penetrate-air-forces-computing-platform-rcna611559"
  - date: 2026-11-27
    change: "NGA is now reported by two outlets, not one. CNN's updated English report (Nov 25, 2026, 20:40 UTC) says two of its sources said a Defense Department agency was affected and one named NGA; a Defense Department official declined to comment. Removed the claims that no second outlet had its own sourcing and that CNN's report did not mention NGA. Corrected the CNN timeline entry: the English report was first posted Nov 24, 2026, 21:53 UTC, and 02:50 UTC on Nov 25 was the Spanish edition. NGA remains unconfirmed. Re-checked Nov 27, 2026, 15:33 UTC: no official statement from NGA, the CIA, ODNI, the Air Force or FinCEN changes any status."
    reason: "We had read CNN's Spanish edition, which does not include the NGA line. Source: CNN via CBS 58, https://cbs58.com/news/cia-hit-by-hack-impacting-unclassified-information"
  - date: 2026-11-27
    change: Page created
    reason: Initial publication
---
> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against primary records. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** Since Nov 24, 2026, four federal breaches have made headlines: the Treasury Department's Financial Crimes Enforcement Network (FinCEN), an open-source intelligence system used by the CIA and the Office of the Director of National Intelligence (ODNI), the National Geospatial-Intelligence Agency (NGA), and the Air Force's flagship Cloud One computing platform.
- **Status:** Only one of the four, FinCEN, has been confirmed by the agency that runs it. The other three rest on reporting by news organizations that cite people who were not named. A US official confirmed the Cloud One breach to NBC News and to PBS NewsHour; the Air Force still has not confirmed it on the record.
- **What is not on the record:** No official source has linked these incidents to each other, and no government has named an attacker for any of them. Some coverage repeats anonymous guesses about who is responsible. This page doesn't.
- **Do this now:** If you are covered by FinCEN Order FIN-2026-R002, file by Dec 30, 2026, keep transaction monitoring going, and document delayed submissions. Treat confirmed items as action, and reported items as readiness.
- **The contrast:** A confirmed incident needs action. A reported one needs readiness. Confirmed means the affected organization said it on the record. Reported means journalists heard it from unnamed sources and the organization has not confirmed it. Reported doesn't mean wrong. It means a different level of certainty.

| 1 of 4 | Dec 30, 2026 | 0 |
| --- | --- | --- |
| incidents confirmed by the agency itself | new deadline for affected FinCEN filers | attackers officially named, and 0 official links between the incidents |

## Am I affected?

Nothing on the record says personal financial data was taken from FinCEN. FinCEN's interim view is that there's no evidence its core databases were breached. If you file with FinCEN, check whether you are covered by Order FIN-2026-R002. If you run a cloud or analytic platform, the reporting is a prompt to review control-plane access and how you treat search history, not a confirmed incident at your organization.

This page keeps two kinds of claims apart. Every item below carries a label.

## What happened

Since Nov 24, 2026, four federal breaches have made headlines. Only FinCEN has been confirmed by the agency that runs it. The other three rest on reporting that cites people who were not named.

Two things are not on the record at all. No official source has linked these incidents to each other, and no government has named an attacker for any of them.

Times below are in UTC. Where a source has not published a time of day, we say so. Status is folded into each event: Confirmed means the affected organization said it on the record; Reported means journalists heard it from unnamed sources.

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Nov 18, 2026 | Confirmed (filing date only): Start of FinCEN's deadline relief window. The order covers filings otherwise due from this date. It does not say the attack started then. | FinCEN Order FIN-2026-R002 |
| Nov 24, 2026 | Confirmed: FinCEN issues Order FIN-2026-R002, moving some filing deadlines to Dec 30, 2026, because of a "service disruption" | FinCEN |
| Nov 24, 2026 | Reported: The New York Times reports a breach of an open-source intelligence system affecting the CIA and at least two other spy agencies, including ODNI and NGA | NYT, followed by CNN, WaPo, AP, Nextgov, CyberScoop |
| Nov 24, 2026, 21:53 | Reported: CNN reports the CIA and ODNI incident with four sources and an on-record ODNI line (time as posted on the syndicated copy; Spanish edition followed Nov 25, 02:50) | CNN |
| Before Nov 25, 2026, 01:00 | Confirmed: FinCEN posts an alert on its BSA E-Filing site confirming unauthorized access to "a limited subset of its systems" | FinCEN; first reported by The Verge at 01:00 |
| Nov 25, 2026 | Confirmed: Federal Reserve, FDIC, NCUA and OCC staffs say they won't penalize late Bank Secrecy Act filings caused by the disruption | Joint statement |
| Nov 25, 2026, 20:40 | Reported: CNN updates its report: two of its sources say a Defense Department agency was also affected, and one names NGA. A Defense Department official declines to comment. | CNN |
| Within about a month before Nov 27, 2026 | Reported: Intrusion at Air Force Cloud One discovered during upgrade work, per two people | Reuters |
| Nov 27, 2026, about 11:00 | Reported: Reuters publishes its Cloud One exclusive | Reuters |
| Nov 27, 2026, 12:40 | Checked: FinCEN alert still live; no CISA advisory on any of the four incidents | FinCEN, CISA |
| Nov 27, 2026, 15:28 | Reported; confirmed by a US official: NBC News reports that a US official confirmed the Cloud One hack, without details on timing or impact. The Air Force again declines to comment on specific systems. | NBC News |
| Nov 28, 2026, 17:59 | Reported: AP reports, citing one person familiar who was not authorized to speak publicly, that the Cloud One intrusion happened in early 2026, was a "minor nuisance," affected no mission-critical or classified systems, and was mitigated by the Pentagon's Cyber Defense Command. The White House National Security Council and Homeland Security Council are investigating. The Air Force declines to comment on specific systems. | AP |
| Nov 28, 2026, 21:14 | Reported: PBS NewsHour reports that a US official confirmed the Cloud One breach, said the intrusion was earlier this year, and said it was mitigated with no interruptions. | PBS NewsHour |
| About Nov 23, 2026 | Separate incident, not linked by officials: the State Department's SHIFTS vendor payment system is breached, about two weeks before the Dec 7 reports (no exact date published), and is taken offline | State Department spokesperson and official to Fox News Digital; two people familiar to NBC News |
| Dec 7, 2026, 21:39 | Confirmed by the department: NBC News reports the SHIFTS breach; Fox News Digital follows at 22:50 with on-record State Department statements | NBC News, Fox News |

## Scope and impact

| Incident | Status | On the record | Not known |
| --- | --- | --- | --- |
| FinCEN | **Confirmed** | Alert, relief order, spokesperson | Attacker, entry point, start date, data touched, restoration date |
| CIA and ODNI open-source intelligence system | **Reported** | ODNI official: no disruptions to critical capabilities or classified systems. CIA declined to comment. | Scope, timing, data, attacker; whether resolved (sources disagree) |
| NGA | **Reported** (two outlets) | NGA did not respond to the NYT. A Defense Department official told CNN the department does not comment on the status of its networks or systems. | Everything beyond what two NYT sources and one CNN source said: what NGA data or systems were involved, and when |
| Air Force Cloud One | **Reported** by Reuters, AP and PBS NewsHour; a US official confirmed the breach to NBC News and to PBS NewsHour | Air Force declined to comment on specific systems. No on-record Defense Department statement. | A precise date, the vulnerability, the attacker, whether data was stolen, any official link to the other incidents |

### FinCEN (confirmed)

FinCEN is the Treasury bureau that receives suspicious activity reports and other Bank Secrecy Act (BSA) filings from financial institutions and shares that financial intelligence with law enforcement. Its alert, still on the BSA E-Filing site on Nov 27, 2026, reads in part: "FinCEN is investigating a cybersecurity incident that resulted in unauthorized access to a limited subset of its systems. As a proactive measure, FinCEN has taken some systems offline." The site stays up, though "some services may be temporarily unavailable."

Order FIN-2026-R002 gives relief to institutions that used Secure Data Transfer Mode (SDTM) as of Nov 18, 2026, and to certain beneficial ownership filers and FinCEN ID updates. Anything they owed between Nov 18 and Dec 29, 2026 is now due by Dec 30, 2026. The bank regulators' joint statement backs this up. Both documents describe a "service disruption." Neither mentions the intrusion or names a cause, so the Nov 18 date should not be read as the start of the attack.

A FinCEN spokesperson told The Record that the FBI and CISA are involved, and that investigators currently see no evidence of a breach of the BSA or beneficial ownership databases. Reuters attributes the same assessment to a person familiar with the matter rather than to FinCEN. Either way, it is an interim view. FinCEN has not said who was responsible, how they got in, when it started, or what they reached.

### The CIA and ODNI open-source intelligence system (reported)

The New York Times reported on Nov 24, 2026 that the CIA and at least two other spy agencies had discovered a breach of an open-source intelligence analysis system. Systems like this analyze public and commercially available material: news, social media, satellite imagery and data bought from vendors. CNN (four sources), The Washington Post, the Associated Press, Nextgov/FCW and CyberScoop followed, each with sources who were not named.

The only on-record statement came from an ODNI official, who told CNN and the NYT there had been no disruptions to critical capabilities or classified systems. That line neither confirms nor denies a breach. The CIA declined to comment. According to the anonymous sources, the exposed data was unclassified and classified material wasn't affected. One source told the NYT, Nextgov and AP that the issue was resolved. CNN's sources said it wasn't immediately clear when the hack happened or whether it had been resolved.

### NGA (reported, two outlets)

The NYT reported that NGA was also affected, according to two of its sources. NGA did not respond to the NYT. CNN updated its report on Nov 25, 2026 at 20:40 UTC: two of its sources said a Defense Department agency was also affected, and one of them identified it as NGA. Asked about NGA, a Defense Department official told CNN that "as a matter of policy, the Department does not comment on the status of its networks or systems." That is not a confirmation or a denial. NGA is now reported by two outlets with their own sources, and it is still unconfirmed. It remains the least detailed item on this page: neither outlet says what NGA data or systems were involved, or when.

### Air Force Cloud One (reported; a US official confirmed it to NBC News and PBS NewsHour)

> **Update (Nov 27, 2026):** At 15:28 UTC, NBC News reported that a US official confirmed the hack of Cloud One. The official gave no details on timing or impact. The Air Force still does not comment on specific networks and systems. Nothing about timing, scope, attribution or a link to the other incidents has been confirmed. ([NBC News](https://www.nbcnews.com/news/us-news/hackers-attack-penetrate-air-forces-computing-platform-rcna611559))

> **Update (Nov 28, 2026):** The Associated Press, citing one person familiar with the incident who was not authorized to speak publicly, reported that the Cloud One intrusion happened in early 2026, was a "minor nuisance," affected no mission-critical or classified systems, and was mitigated by the Pentagon's Cyber Defense Command. The White House National Security Council and Homeland Security Council are investigating, the person said. PBS NewsHour reported that a US official confirmed the breach, said the intrusion was earlier this year, and said it was mitigated with no interruptions. That timing contrasts with Reuters' earlier report that the intrusion was found during upgrade work in the past month: officials now place the intrusion itself earlier in the year. The Air Force still declines to comment on specific systems. There is no on-record Defense Department statement and no attribution. ([AP, via KARE 11](https://www.kare11.com/article/news/nation-world/hackers-got-into-the-air-force-cloud-computing-system/507-78622b71-2b45-4e20-9602-c7eeddee274e), [PBS NewsHour](https://x.com/NewsHour/status/2126786791076143433))

Reuters reported at about 11:00 UTC on Nov 27, 2026 that hackers had breached Cloud One, citing three people familiar with the matter (five anonymous sources in total contributed details). Per Reuters, Cloud One started in 2017 and combines cloud resources from Microsoft, Amazon, Oracle and Alphabet. It runs applications for personnel, pay, logistics and maintenance, including a command and control system that collates air defense radar feeds and a system that tracks munitions across more than 200 Air Force locations.

The intrusion was discovered "within the past month or so" during upgrade work, two sources said. One source said the attackers exploited a software vulnerability to reach the control plane, and compared that access to a universal remote. Reuters could not identify the vulnerability, the attacker, the scope, or whether data was stolen. Per Reuters' sources, Cyber Command was called in to assess the damage, back-office migrations were paused, updates to running applications were blocked and some users lost admin rights. The Air Force told Reuters it "does not comment on the security posture, vulnerabilities or operational status of specific networks and systems." No CVE has been tied to this report.

On Nov 28, 2026, AP and PBS NewsHour reported further details, still from unnamed officials rather than an on-record Air Force or Defense Department statement. AP, citing one person familiar who was not authorized to speak publicly, said the intrusion happened in early 2026, was a "minor nuisance," did not affect mission-critical or classified systems, and had been mitigated by the Pentagon's Cyber Defense Command. The same person said the White House National Security Council and Homeland Security Council are investigating. PBS NewsHour reported at 21:14 UTC that a US official confirmed the breach, said the intrusion took place earlier this year, and said it was mitigated with no interruptions.

Those later accounts still leave a gap with Reuters' Nov 27 reporting. Reuters' sources said the intrusion was discovered "within the past month or so" during upgrade work. Officials, as reported on Nov 28, now place the intrusion itself earlier in the year. A discovery date and an intrusion date are not the same thing, and neither has been confirmed on the record by the Air Force or the Defense Department. The Air Force still declines to comment on specific systems. No official source has named an attacker or linked Cloud One to the other incidents on this page.

## Technical breakdown

Not much technical detail is public for any of the four. There are no indicators, no CVE and no advisory. What follows is only what the record already supports, plus one structural observation already made on this page.

- **Control-plane access is the reported pivot at Cloud One.** If the reporting holds, the attacker didn't need a single application. They needed the layer that manages all of them.
- **Freezes have a cost.** Per Reuters, blocking updates during the investigation left personnel unable to apply fixes as new serious vulnerabilities were being disclosed.
- **Query data is sensitive even when the source data is public.** The experts quoted by Nextgov and CyberScoop say intrusion into an analytic system can reveal what analysts look for, and so their priorities and gaps.
- **Shared services amplify downtime.** Each of the four is a large shared service: FinCEN takes filings from financial institutions nationwide, the intelligence system faces the open internet by design, and Cloud One serves an entire military branch. When a shared service is compromised or taken offline, everyone downstream feels it. That lesson holds whoever turns out to be responsible.

## Detection and indicators

CISA had published nothing on these incidents when checked on Nov 27, 2026. There are no public indicators defenders can hunt.

Supported by the record: the three technical points above, and the absence of a CVE or advisory.

General practice (not from these incidents' sources): log every control-plane API call to a store administrators can't modify; alert on new admin roles, new access keys, new federation or trust relationships, and disabled logging; review who can reach management interfaces from the internet.

## Protect yourself roadmap

The contrast that matters here: **a confirmed incident needs action, a reported one needs readiness.**

### Individuals and families

- Nothing on the record says personal financial data was taken from FinCEN. FinCEN's interim view is that there's no evidence its core databases were breached.
- Expect phishing that name-drops FinCEN, the Treasury or your bank. Verify through a channel you already know, not a link in the message. (General advice.)

### Small business

Financial institutions that file with FinCEN (sourced from the order and the regulators' statement):

- Check whether you're covered by Order FIN-2026-R002, and file by Dec 30, 2026.
- Keep transaction monitoring going; the order doesn't pause it.
- Document delayed submissions and the dates you tried to file.
- Use the Financial Institutions Hotline (1-866-556-3974) for anything urgent. FinCEN says it's not affected.

### Enterprise

Cloud and platform teams (my recommendations, not from the sources):

- Treat the control plane as your most sensitive system. Require phishing-resistant MFA and separate admin identities.
- Grant admin rights just in time, and make them expire.
- Send control-plane audit logs somewhere the admin plane can't delete them.
- Patch the management layer first, and keep a list of every management interface reachable from the internet.
- Write down how you'll ship an urgent security fix while an investigation freezes changes: a clean build path and a break-glass change process.

Teams that run analytic or research platforms (my recommendation):

- Classify search history, watchlists and saved queries as sensitive data, with access controls and logging to match, even when the underlying data is public.

### What not to panic about

- Nothing on the record says personal financial data was taken from FinCEN.
- No official source has linked these four incidents to each other, and no government has named an attacker for any of them. A cluster of disclosures is a pattern in the news. It isn't evidence of a single actor, and disclosure dates say little about when intrusions began.
- US officials have confirmed the Cloud One breach to NBC News and PBS NewsHour, but that is still not an on-record Air Force or Defense Department confirmation of timing, scope or impact.

## Broader context and lessons learned

The record doesn't support calling this one campaign. The Verge said it was unclear whether FinCEN's incident was related to the spy-agency reports. CNN's sources said the intelligence system breach did not appear related to a separate FBI incident. Reuters counts at least six other recently disclosed federal incidents.

> **Update Dec 7, 2026:** Another federal agency has confirmed a breach during the same period. At 22:50 UTC on Dec 7, 2026, Fox News Digital published State Department statements confirming a breach of SHIFTS (the Secure HTTP Internet File Transfer System), an unclassified system the department uses to pay foreign vendors worldwide. NBC News first reported the breach at 21:39 UTC, citing two people familiar with the incident, and said other federal agencies also depend on the system. The breach happened about two weeks before those reports, around Nov 23, 2026; no exact date has been published. Fox News reported that the intruder got in through a "phishing-like" attack and that the system was still offline on Dec 7 while patches were applied. A department spokesperson said: "When potentially inappropriate activity was identified associated with this unclassified system, the Department proactively protected sensitive information." A department official said the vulnerability was patched, that others are being looked for, and that a workaround keeps payments moving. The department has not said who was responsible or what was accessed. Officials have not linked the SHIFTS breach to FinCEN, the CIA and ODNI system, NGA, or Cloud One, and this page does not treat it as part of the same incident. ([Fox News](https://www.foxnews.com/us/state-department-global-vendor-payment-system-remains-two-weeks-cyber-breach), [NBC News](https://www.nbcnews.com/politics/national-security/state-department-payment-tool-shuts-hack-sources-say-rcna613305))

Questions that would change this page:

- **FinCEN:** which systems were reached, how, since when, and whether the Nov 18 filing disruption and the intrusion share a cause.
- **The intelligence system:** an on-record confirmation from the CIA or ODNI, what data was exposed, and whether the issue is resolved.
- **NGA:** a statement from NGA or the Defense Department, and what NGA data or systems were involved.
- **Cloud One:** an on-record Air Force or Defense Department confirmation (US officials have confirmed the breach to NBC News and PBS NewsHour, but neither agency has spoken on the record), a precise date, the vulnerability involved, and whether data left the platform.
- **All four:** any official attribution, any official link between them, and any CISA advisory with indicators defenders can use.

If any of these get answered, this page is updated first and the change is logged below with a UTC timestamp.

## Free tools, trainings, and runbooks

- [FinCEN BSA E-Filing alert](https://bsaefiling.fincen.gov/main.html). Used for: the on-record alert text and the Nov 27, 2026 check that it was still live.
- [FinCEN Order FIN-2026-R002 (PDF)](https://www.fincen.gov/sites/default/files/100/ORDER-FIN-2026-R002.pdf). Used for: who is covered and the Dec 30, 2026 deadline.
- [Joint Statement of Supervisory Policy (FDIC)](https://www.fdic.gov/news/financial-institution-letters/2026/joint-statement-supervisory-policy-bank-secrecy-act). Used for: the regulators' statement that they will not penalize late BSA filings caused by the disruption.
- [OCC Bulletin 2026-59](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-59.html). Used for: the OCC copy of that supervisory policy.
- [CISA cybersecurity advisories](https://www.cisa.gov/news-events/cybersecurity-advisories). Used for: the Nov 27, 2026 check that CISA had published no advisory on these incidents.

## Sources

### Cited and authoritative

1. [FinCEN, BSA E-Filing System alert, "ALERT: Service Disruption"](https://bsaefiling.fincen.gov/main.html) (rendered Nov 27, 2026, 12:40 UTC). Used for: the confirmed unauthorized-access wording and systems taken offline.
2. [FinCEN, Order FIN-2026-R002](https://www.fincen.gov/sites/default/files/100/ORDER-FIN-2026-R002.pdf) (Nov 24, 2026). Used for: the filing-relief window and the Dec 30, 2026 deadline.
3. [Federal Reserve, FDIC, NCUA and OCC, "Joint Statement of Supervisory Policy for Bank Secrecy Act Reporting in Response to a Service Disruption"](https://www.fdic.gov/news/financial-institution-letters/2026/joint-statement-supervisory-policy-bank-secrecy-act) (Nov 25, 2026). Used for: the regulators' no-penalty statement.
4. [Reuters, "Hackers breach US Air Force flagship Cloud One computing platform"](https://www.reuters.com/world/hackers-breach-us-air-force-flagship-cloud-one-computing-platform-2026-11-27/) (Nov 27, 2026; syndicated text: [Channel NewsAsia](https://www.channelnewsasia.com/world/hackers-breach-us-air-force-cloud-one-computing-platform-6587501)). Used for: the first Cloud One report, the upgrade-work discovery window, and the control-plane description.
5. [The New York Times, "US spy agencies suffer breach of unclassified data"](https://mobileapp.bostonglobe.com/11262026_a74161b8-e925-11f1-ac71-b3bf3d056470/content.html) (Nov 24, 2026; syndicated text read Nov 27, 2026). Used for: the first report of the CIA and ODNI open-source intelligence system breach, and NGA as named by two of its sources.
6. [CNN, "CIA hit by hack impacting unclassified information"](https://cbs58.com/news/cia-hit-by-hack-impacting-unclassified-information) (first posted Nov 24, 2026, 21:53 UTC; updated Nov 25, 2026, 20:40 UTC; syndicated by CBS 58). Spanish edition (Nov 25, 2026, 02:50 UTC, translation ours; does not include the NGA line): [CNN en Español](https://cnnespanol.cnn.com/2026/11/24/eeuu/cia-ciberataque-informacion-no-clasificada-trax). Used for: four-source reporting, the on-record ODNI line, and the later NGA mention in the English update.
7. [Nextgov/FCW, "CIA, ODNI unclassified intelligence system hacked"](https://www.nextgov.com/cybersecurity/2026/11/cia-odni-unclassified-intelligence-system-hacked/417438/) (Nov 24, 2026). Used for: follow-on reporting and the expert comment on query data.
8. [The Record, "Treasury's FinCEN takes systems offline after cybersecurity incident"](https://therecord.media/treasury-fincen-takes-systems-offline-after-cyber-incident) (Nov 25, 2026). Used for: the FinCEN spokesperson comments on FBI and CISA involvement and the interim view of the BSA and beneficial ownership databases.
9. [CyberScoop, "Unclassified intel system hit by hackers, affecting CIA, ODNI"](https://cyberscoop.com/cia-odni-osint-data-breach/) (Nov 24, 2026). Used for: follow-on reporting and the expert comment on query data.
10. [Associated Press, "An unclassified CIA system was breached in a cyberattack, AP source says"](https://apnews.com/article/cia-cyberattack-unclassified-system-bfa6d3b02e3b0e2779dfb613c900bd77) (Nov 24, 2026). Used for: follow-on reporting of the intelligence-system breach.
11. [The Verge, "US financial crimes bureau discloses 'cybersecurity incident'"](https://www.theverge.com/policy/1041957/fincen-treasury-cybersecurity-incident) (Nov 25, 2026, 01:00 UTC). Used for: the first report of the FinCEN alert, and the note that it was unclear whether FinCEN's incident was related to the spy-agency reports.
12. [CISA, news and cybersecurity advisories listings](https://www.cisa.gov/news-events/cybersecurity-advisories) (checked Nov 27, 2026, 12:50 UTC). Used for: no CISA advisory on any of the four incidents at that check.
13. [NBC News, "Hackers attack and penetrate Air Force's computing platform"](https://www.nbcnews.com/news/us-news/hackers-attack-penetrate-air-forces-computing-platform-rcna611559) (Nov 27, 2026, 15:28 UTC). Used for: a US official confirming the Cloud One hack, without details on timing or impact.
14. [Associated Press, "Hackers got into the Air Force cloud computing system but critical parts not impacted"](https://www.kare11.com/article/news/nation-world/hackers-got-into-the-air-force-cloud-computing-system/507-78622b71-2b45-4e20-9602-c7eeddee274e) (Nov 28, 2026, 17:59 UTC; via KARE 11). Used for: the early-2026 timing, "minor nuisance," no mission-critical or classified systems, mitigation by the Pentagon's Cyber Defense Command, and White House councils investigating.
15. [PBS NewsHour, post on the Cloud One breach](https://x.com/NewsHour/status/2126786791076143433) (Nov 28, 2026, 21:14 UTC). Used for: a US official confirming the breach, placing the intrusion earlier this year, and saying it was mitigated with no interruptions.
16. [Fox News, "State Department global vendor payment system remains down two weeks after cyber breach"](https://www.foxnews.com/us/state-department-global-vendor-payment-system-remains-two-weeks-cyber-breach) (Dec 7, 2026, 22:50 UTC). Used for: the Dec 7, 2026 update: the on-record State Department spokesperson and official statements confirming the SHIFTS breach, the "phishing-like" access, the system still being offline, the patching, and the payment workaround.
17. [NBC News, "State Department payment tool shuts down after hack, sources say"](https://www.nbcnews.com/politics/national-security/state-department-payment-tool-shuts-hack-sources-say-rcna613305) (Dec 7, 2026, 21:39 UTC). Used for: the Dec 7, 2026 update: the first report of the SHIFTS breach about two weeks earlier, and other federal agencies depending on the system.

### Research and inspiration

- [ABC News on the FinCEN alert wording](https://abcnews.com/US/treasurys-fincen-cybersecurity-incident-includes-unauthorized-access-systems/story?id=138432822)
- [Federal News Network on the FinCEN incident](https://federalnewsnetwork.com/cybersecurity/2026/11/treasury-fincen-systems-latest-to-be-hit-by-cyber-incident/)
- [The Washington Post, "Hackers breach CIA unclassified computer system"](https://www.washingtonpost.com/national-security/2026/11/24/hackers-breach-cia-unclassified-computer-system/) (Nov 24, 2026)
- [Gizmodo recap of the spy-agency reporting](https://gizmodo.com/u-s-spying-agencies-reportedly-hacked-2000845088)
- [The Indian Express recap of the Reuters Cloud One report](https://indianexpress.com/article/world/us-news/hackers-breach-us-air-force-cloud-one-platform-cyber-command-10981280/)
- [Reuters on X, Cloud One post](https://x.com/Reuters/status/2126279085215391931)
- [Defence24 recap of the CIA and ODNI reporting](https://defence24.com/defence-policy/cia-and-odni-intelligence-systems-hacked)

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 1, 2026 | Page reformatted to the standard notes template; no factual changes. | Formatting only |
| Nov 28, 2026 | Update: AP, citing one person familiar who was not authorized to speak publicly, reported that the Cloud One intrusion happened in early 2026, was a "minor nuisance," affected no mission-critical or classified systems, and was mitigated by the Pentagon's Cyber Defense Command. The White House National Security Council and Homeland Security Council are investigating. PBS NewsHour reported that a US official confirmed the breach, said it was earlier this year, and said it was mitigated with no interruptions. That contrasts with Reuters' earlier report that the intrusion was found during upgrade work in the past month: officials now place the intrusion itself earlier in the year. The Air Force still declines to comment. No on-record Defense Department statement and no attribution. | New reporting ([AP, via KARE 11](https://www.kare11.com/article/news/nation-world/hackers-got-into-the-air-force-cloud-computing-system/507-78622b71-2b45-4e20-9602-c7eeddee274e), [PBS NewsHour](https://x.com/NewsHour/status/2126786791076143433)) |
| Nov 27, 2026 | Update: Air Force Cloud One is now reported by Reuters and confirmed by a US official to NBC News (Nov 27, 2026, 15:28 UTC). The Air Force still does not comment. No timing, scope, attribution or link to the other incidents has been confirmed. | New reporting ([source](https://www.nbcnews.com/news/us-news/hackers-attack-penetrate-air-forces-computing-platform-rcna611559)) |
| Nov 27, 2026 | NGA is now reported by two outlets, not one. CNN's updated English report (Nov 25, 2026, 20:40 UTC) says two of its sources said a Defense Department agency was affected and one named NGA; a Defense Department official declined to comment. Removed the claims that no second outlet had its own sourcing and that CNN's report did not mention NGA. Corrected the CNN timeline entry (English report first posted Nov 24, 2026, 21:53 UTC; 02:50 UTC on Nov 25 was the Spanish edition). NGA remains unconfirmed. Re-checked Nov 27, 2026, 15:33 UTC: no official status change. | We had read CNN's Spanish edition, which does not include the NGA line ([source](https://cbs58.com/news/cia-hit-by-hack-impacting-unclassified-information)) |
| Nov 27, 2026 | Page created. Status of every item as of Nov 27, 2026, 12:50 UTC; re-checked 13:50 UTC, unchanged. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-006. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

Times on this page are UTC only. Last updated Dec 1, 2026, when the page was reformatted to the standard notes template with no factual changes. Facts were checked against primary sources on Nov 27, 2026, last at 15:33 UTC; Cloud One was re-checked against NBC News at 17:29 UTC on Nov 27, and against AP (via KARE 11) and PBS NewsHour at 21:22 UTC on Nov 28, 2026. Update Dec 7, 2026: added the State Department SHIFTS breach as a separate, unlinked incident, checked against Fox News and NBC News at 01:30 UTC on Dec 8, 2026. If a source changes, we update this page and log it above.

Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
