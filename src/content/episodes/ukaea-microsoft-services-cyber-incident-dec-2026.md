---
title: "Britain's fusion agency shut down Microsoft services. A leak points to a flaw it hasn't named"
date: 2026-12-12
slug: ukaea-microsoft-services-cyber-incident-dec-2026
summary: "The UK Atomic Energy Authority (UKAEA), Britain's national fusion laboratory, says it closed some of its Microsoft services as a precaution after a cyber incident that began on Dec 9, 2026. It says its operational sites remain safe and secure, that the National Cyber Security Centre is helping, and that recovery is a phased return to normal operations. The Financial Times reports staff still cannot use Microsoft email or Teams, and The Sunday Times says leaked documents link the incident to a Microsoft vulnerability and warn of disruption into next week. UKAEA has not said which flaw, whether any data was taken, or who is behind it."
youtube: "https://youtu.be/xdGg8VG5SjA"
tags:
  - ukaea
  - uk-atomic-energy-authority
  - microsoft-365
  - ncsc
  - fusion
  - critical-infrastructure
cve: []
severity: Medium
status: incident confirmed by UKAEA; the flaw, any data exposure and the attacker are not confirmed
episode: "IA-067"
pillar: Incidents and breaches
updated: 2026-12-12
draft: false
corrections:
  - date: 2026-12-12
    change: Page created for breaking Short IA-067.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against UKAEA's own notices, the outlets that reported the leaked documents, and the wire reports that followed. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** UKAEA says that, following a cyber security incident, it closed some of its Microsoft services as a precaution. Its operational sites and activity remain "safe and secure" (sources 1, 2).
- **Status:** a phased return to normal operations is under way, and a spokesperson says the incident is contained. The Financial Times reports staff still could not use Microsoft email or Teams on Dec 12, 2026 (sources 2, 5, 7, 9).
- **Reported, not confirmed by UKAEA:** The Sunday Times says leaked documents link the incident to a Microsoft vulnerability, that scientists may not be able to continue "productive or operationally critical work," and that disruption is expected into next week (sources 3, 8, 9).
- **Not known:** which flaw, whether any data was accessed or taken, and who is responsible. UKAEA has not said, and we do not guess (sources 1, 2, 7).
- **Do this now:** if you run Microsoft services at work, do not assume a particular bug, keep your updates current, and check that your team has a way to reach each other if email and Teams go dark.
- **The contrast:** "Safe and secure" describes UKAEA's operational sites and activity. It does not say that no systems or data were affected, and UKAEA has not said either way (sources 1, 2).

| Dec 9, 2026 | 2 notices | 0 confirmed |
| --- | --- | --- |
| The incident began, per the Financial Times and a leaked staff memo | UKAEA's own statements, on Dec 10 and Dec 11 | Flaw, data exposure or attacker confirmed by UKAEA |

## Am I affected?

**Most people are not.** UKAEA says its operational sites and activity remain safe and secure. The Independent notes that UKAEA leads fusion research and is not involved in nuclear weapons or the existing electricity supply (sources 1, 8).

- **If you work for UKAEA, or on a UKAEA project:** follow UKAEA's own instructions. Staff have been told to stay in regular contact with line managers about working arrangements (source 9).
- **If you are a supplier, research partner or contractor:** expect slower replies by email, and treat any new request that changes bank details, logins or file-sharing links as suspicious until you confirm it by a phone number you already trust. Attackers often use news like this as cover for fake messages. This is general advice, not a report that it is happening here.
- **If you use Microsoft 365 or Teams at your own organization:** nothing in the public record says you are affected, and no flaw has been named. The practical step is to check your own preparation (see "Protect yourself roadmap").

## What happened

UKAEA runs Britain's national fusion research programme, with sites at Culham, West Burton, South Yorkshire and Cumbria. On Dec 10, 2026 it posted a notice that, following a cyber security incident, it had closed some of its Microsoft services as a precaution. On Dec 11, 2026 it said recovery work was under way as part of a "carefully managed, phased return to normal operations" (sources 1, 2).

Detail came from reporters. The Financial Times reported, via Reuters, that the incident began on Wednesday and that staff were still unable to use services such as Microsoft email and Teams. A leaked staff memo from Wednesday, quoted by The Independent, said UKAEA "has blocked Microsoft 365 services. All staff will be unable to access these services at this time" (sources 5, 8).

On Dec 12, 2026 at 10:52 UTC, Gabriel Pogrund of The Sunday Times posted that leaked documents show the incident is "linked to a Microsoft vulnerability" and that scientists may not be able to continue "productive or operationally critical work." The Times, The Independent and GB News add that staff were told disruption was likely to continue into next week (sources 3, 8, 9).

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Dec 9, 2026 | Time of day not published. The incident begins; a staff memo says Microsoft 365 is blocked. | Financial Times via Reuters; leaked memo via The Independent and GB News |
| Dec 10, 2026 | Time of day not published. UKAEA posts that it closed some Microsoft services as a precaution. | UKAEA |
| Dec 11, 2026 | Time of day not published. UKAEA posts an update: recovery under way, phased return to normal. | UKAEA |
| Dec 11, 2026 | Time of day not published. Leaked documents: still ongoing, disruption likely into next week. | The Times, The Independent |
| Dec 12, 2026, 10:52 | The Sunday Times posts its exclusive: leaked documents link the incident to a Microsoft vulnerability. | Gabriel Pogrund, The Sunday Times |
| Dec 12, 2026, 14:02 | Reuters reports the incident, citing the Financial Times: staff still cannot use Microsoft email or Teams. | Reuters |
| Dec 12, 2026, 15:22 | The Independent reports the memo text and that disruption is likely to continue into next week. | The Independent |
| Dec 12, 2026, 15:39 | GB News reports a spokesman saying the incident is "contained." | GB News |
| Dec 12, 2026, 16:29 | The Guardian reports UKAEA has not disclosed the cause or any perpetrator. | The Guardian |

Some outlets call UKAEA's notice a Friday post (Dec 11). UKAEA's own pages are dated Dec 10 and Dec 11, and this page uses those dates.

**What people assume versus what the record says.**

- **Assumed:** "the sites are safe" means nothing important was touched.
- **The record:** UKAEA says its operational sites and activity are safe and secure. The same reporting says staff lost email and Teams for days and that a range of operations was suspended (sources 1, 4, 5). Both can be true, and the public record does not yet say whether any data was accessed.

## Scope and impact

This table keeps what is confirmed apart from what is only reported or not known.

| Item | State | Who says so |
| --- | --- | --- |
| Incident | Confirmed: a cyber security incident | UKAEA |
| Microsoft services | Some closed as a precaution; Microsoft 365 blocked for staff, per the leaked memo | UKAEA; leaked memo via The Independent, GB News |
| Operational sites and activity | "Remain safe and secure" | UKAEA |
| Staff access | Still unable to use Microsoft email or Teams as of Dec 12, 2026 | Financial Times via Reuters |
| Operations suspended | "A range of operations" suspended; scientists may not be able to do "productive or operationally critical work" | The Sunday Times, The Times, The Guardian |
| Duration | Disruption expected into next week | The Times via The Independent, GB News |
| Containment | A spokesperson says the incident is contained | GB News, The Guardian, Financial Times |
| Help | The National Cyber Security Centre and external experts | UKAEA |
| Cause | A Microsoft vulnerability, per leaked documents; the flaw is not named | The Sunday Times |
| Data accessed or taken | Not reported by UKAEA or any outlet we checked | Not stated |
| Attacker | Not named; no claim found. The Guardian reports UKAEA saying there is "no evidence to suggest the involvement of a hostile state or criminal network," wording we did not find on UKAEA's own pages. Early evidence is not a finding. | The Guardian |

## Technical breakdown

There is little technical detail in public, and we will not guess at it. What can be said plainly:

- **What closing Microsoft services means.** Microsoft 365 is the online suite many organizations use for email, chat (Teams), calendars and file sharing. Blocking it cuts every employee off at once. It is a drastic containment step that trades availability for safety, and organizations do it when they cannot yet tell what an intruder can reach.
- **What a "Microsoft vulnerability" could mean.** It could be a flaw in a Microsoft product, in an on-premises Microsoft server, or in how an account was configured. The leaked-documents report does not say which, and UKAEA has not confirmed that a vulnerability was involved at all (sources 3, 8).
- **What has not been published:** the entry point, any indicators of compromise, a data-exposure finding, or an attribution.

| Item | Detail |
| --- | --- |
| Product named | Microsoft services (email, Teams and the wider Microsoft 365 suite, per reports) |
| Flaw or CVE | Not named. The Sunday Times says "a Microsoft vulnerability" from leaked documents |
| Indicators of compromise | None published |
| Exploit details | None here, and none needed to act on this story |

## Detection and indicators

No indicators of compromise have been published for this incident, so there is nothing to scan for. General checks worth doing in any Microsoft 365 organization this week:

- **Review sign-in and admin activity:** look for sign-ins from unfamiliar places, new mailbox forwarding or inbox rules, and newly granted app permissions.
- **Watch for look-alike messages:** fake notices claiming to come from a supplier, partner or UKAEA itself, especially ones that change payment details or ask you to log in through a link.
- **Know who to call:** UK organizations can report incidents to the NCSC. Everyone else should know their own incident contact before they need it.

> Official updates will come from UKAEA's own website (ukaea.org) and the NCSC. Treat anything that arrives by email or social media claiming to be a UKAEA recovery notice as unverified until it matches those pages.

## Protect yourself roadmap

### Individuals and families

1. You do not need to do anything because of this incident. UKAEA says its sites and activity are safe and secure.
2. Keep your own devices and apps updated, and turn on multi-factor authentication for your email.
3. Ignore messages that use this news as a hook to ask for passwords or payments.

### Small business

1. Write down how your team would reach each other if email and Teams went dark: phone numbers, a backup chat tool, and a named person who decides.
2. Check that Microsoft updates are installed and that multi-factor authentication is on for every account, including admins.
3. Keep a copy of your key contacts and runbook outside Microsoft 365.

### Enterprise

1. **Rehearse the outage:** run a tabletop exercise where Microsoft 365 is blocked for days, including who approves the decision, how staff are told, and what work can continue.
2. **Patch with evidence:** apply vendor and NCSC advisories on your Microsoft estate and record that you did. Do not wait for a named flaw in this story.
3. **Out-of-band comms:** keep a tested way to reach staff and responders that does not depend on the platform under investigation.
4. **Supplier watch:** tell finance and procurement that requests changing supplier bank details need a call-back during any incident season.

### What not to panic about

- **"A nuclear facility was attacked."** The Independent notes that UKAEA leads fusion research and is not involved in nuclear weapons or the existing electricity supply, and UKAEA says its operational sites and activity are safe and secure (sources 1, 8).
- **"Everyone's Microsoft account is at risk."** No flaw has been named, and nothing public ties this incident to a product that you can check or patch today.
- **"It was a state hack."** Nobody has said who did it, and we do not guess.
- **"Fusion research was stolen."** No outlet we checked reports data being taken. That is not the same as confirmed safe: UKAEA says it is still assessing the full impact (source 2).

## Broader context and lessons learned

This is a reminder that cloud suites are single points of failure. When one account system or tenant is the way an organization talks to itself, shutting it down for safety also shuts the organization down. The question to ask is not only "can an attacker get in" but "what happens to our work if we have to switch it off."

UKAEA's wording has been careful and has stayed short: a precaution, safe sites, a managed return. Reporters have filled in the cost to staff. As with any breaking incident, the details may change, and some outlets file this among other UK incidents this month. We have not seen any source that ties them together, and we do not.

Open questions: which flaw, if any, was used; whether any data was accessed; how long the disruption lasts; and what the NCSC or UKAEA will publish. We will add a dated update if UKAEA or the NCSC names the flaw, confirms or rules out data exposure, or names an attacker.

## Free tools, trainings, and runbooks

- [NCSC: Incident management](https://www.ncsc.gov.uk/collection/incident-management). Planning and responding to incidents.
- [NCSC: Small business guidance, response and recovery](https://www.ncsc.gov.uk/collection/small-business-guidance--response-and-recovery). A short plan for small organizations.
- [NCSC: Early Warning](https://www.ncsc.gov.uk/information/early-warning-service). Free alerts about threats on your network for UK organizations.
- [NCSC: Exercise in a Box](https://www.ncsc.gov.uk/information/exercise-in-a-box). Free tabletop exercises you can run with your team.
- [CISA: Secure Cloud Business Applications (SCuBA)](https://www.cisa.gov/resources-tools/services/secure-cloud-business-applications-scuba-project). Security baselines for Microsoft 365.

## Sources

### Cited and authoritative

1. [UKAEA, "Temporary IT disruption" (Dec 10, 2026)](https://www.ukaea.org/news/incident/). Used for: the closed Microsoft services, "safe and secure" sites, NCSC and outside experts, and UKAEA's own date.
2. [UKAEA, "Temporary IT disruption: update" (Dec 11, 2026)](https://www.ukaea.org/news/incident-update/). Used for: the phased return to normal operations and that the full impact is still being assessed.
3. [Gabriel Pogrund (The Sunday Times) on X (Dec 12, 2026, 10:52 UTC)](https://x.com/Gabriel_Pogrund/status/2131703737441775787). Used for: the leaked-documents claim, "linked to a Microsoft vulnerability," and the warning about "productive or operationally critical work."
4. [The Times, "Britain's nuclear agency is latest to be hit by cyber breach" (Dec 12, 2026)](https://www.thetimes.com/uk/crime/article/uk-atomic-agency-cyber-incident-5nc5z5g3f). Used for: the headline and standfirst only, which say a range of operations was suspended. The article is behind a paywall.
5. [Reuters, "UK Atomic Energy Authority hit by cyber incident" (Dec 12, 2026, 14:02 UTC, copy on CNA)](https://www.channelnewsasia.com/business/uk-atomic-energy-authority-hit-cyber-incident-6712016). Used for: the incident beginning on Wednesday and staff still unable to use Microsoft email and Teams, reported by the Financial Times.
6. [Reuters on X (Dec 12, 2026, 17:20 UTC)](https://x.com/Reuters/status/2131801269379485808). Used for: the time Reuters distributed its report.
7. [The Guardian, "UK's nuclear agency forced to suspend operations after cybersecurity breach" (Dec 12, 2026, 16:29 UTC)](https://www.theguardian.com/technology/2026/dec/12/uk-nuclear-research-agency-cybersecurity-breach). Used for: UKAEA's statement that the incident was contained, the single-source "no evidence" quote, and that the cause and any perpetrator are undisclosed.
8. [The Independent, "Britain's nuclear agency suffers breach in cybersecurity incident" (Dec 12, 2026, 15:22 UTC)](https://www.independent.co.uk/news/uk/home-news/uk-atomic-energy-authority-nuclear-data-breach-b3101598.html). Used for: the Wednesday staff memo quote, disruption expected into next week, and UKAEA's scope (fusion research, not weapons or electricity supply).
9. [GB News, "UK Atomic Agency targeted in 'cyber incident' amid spate of data breaches" (Dec 12, 2026, 15:39 UTC)](https://www.gbnews.com/news/uk-atomic-agency-cyber-incident-data-breaches). Used for: the spokesman's "contained" quote, line-manager discretion over work, and cancelled external meetings at Culham.

### Research and inspiration

10. [The Telegraph, "Britain's nuclear agency hit by cyber breach" (Dec 12, 2026)](https://www.telegraph.co.uk/news/2026/12/12/britains-nuclear-agency-hit-by-cyber-breach/). The NCSC is assisting; cause and perpetrator undisclosed. Paywalled.
11. [NDTV Profit, "UK's Nuclear Fusion Agency Hit By Cyberattack, Staff Locked Out Of Microsoft 365" (Dec 12, 2026)](https://www.ndtvprofit.com/world/uk-s-nuclear-fusion-agency-hit-by-cyberattack-staff-locked-out-of-microsoft-365-12455610). A summary of the FT and UKAEA statements.
12. [CyberSIXT, "UK Atomic Energy Authority cyber incident disrupts fusion work" (Dec 12, 2026, 12:41 UTC)](https://cybersixt.com/originals/uk-atomic-energy-authority-cyber-incident). An early write-up of the Sunday Times exclusive.
13. [The Jerusalem Post, Reuters copy (Dec 12, 2026)](https://www.jpost.com/international/article-917938). A cross-check of the Reuters text.
14. [TEXXR, FT headline summary (Dec 12, 2026)](https://texxr.com/1301336/ukaea-contains-cyber-incident). The FT headline saying UKAEA "has contained it." The FT itself was not readable.
15. [CASRAI, "UKAEA Cyber Incident: Impact on Research Partners" (Dec 12, 2026)](https://casrai.org/news/ukaea-cyber-incident-fusion-research-2026). An aggregator, used only as a cross-check of the GB News and FT wording. Low reliability.
16. [GOV.UK, UK Atomic Energy Authority](https://www.gov.uk/government/organisations/uk-atomic-energy-authority). Background on the agency; no incident notice listed there as of Dec 12, 2026.
17. [NCSC news](https://www.ncsc.gov.uk/section/keep-up-to-date/ncsc-news). Checked for an NCSC statement on UKAEA; none found as of Dec 12, 2026.
18. [NCSC, Incident management](https://www.ncsc.gov.uk/collection/incident-management). Defensive guidance on planning for incidents.
19. [NCSC, Small business guidance: response and recovery](https://www.ncsc.gov.uk/collection/small-business-guidance--response-and-recovery). Recovery planning for small organizations.
20. [NCSC, Early Warning service](https://www.ncsc.gov.uk/information/early-warning-service). Free alerts for UK organizations.
21. [NCSC, Exercise in a Box](https://www.ncsc.gov.uk/information/exercise-in-a-box). Tabletop exercises, including loss of email.
22. [CISA, SCuBA project](https://www.cisa.gov/resources-tools/services/secure-cloud-business-applications-scuba-project). Baselines for securing Microsoft 365.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 12, 2026 | Page created for breaking Short IA-067. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-067. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with UKAEA, Microsoft, the NCSC, the Financial Times, The Sunday Times, Reuters or any organization named here. Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is exploit guidance.
