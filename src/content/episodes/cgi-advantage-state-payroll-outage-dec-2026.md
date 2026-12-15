---
title: "At least 7 states, one vendor: CGI believes it found the entry point but hasn't said what it was"
date: 2026-12-10
slug: cgi-advantage-state-payroll-outage-dec-2026
summary: "CGI, the IT vendor behind the Advantage finance and payroll system, says it detected suspicious activity on Dec 8, 2026 on a server supporting its hosted Advantage environment, where an unauthorized actor was attempting to gain access to Advantage databases. It took every hosted Advantage environment offline as a precaution and says it has no evidence that client data was exfiltrated. It also says it believes it has identified the initial point of entry, but has not said what that was. At least seven states (Illinois, Arizona, Iowa, Colorado, Maine, Utah, and Wyoming) have reported outages or payment disruptions tied to the shutdown, and Illinois also names Michigan. Illinois says restoration is underway. No source has named who was behind it, and nothing confirms a data breach or ransomware."
youtube: "https://youtu.be/odnx5KTNImk"
tags:
  - cgi
  - cgi-advantage
  - state-government
  - payroll
  - outage
  - third-party-risk
cve: []
severity: High
status: under investigation
episode: "IA-053"
pillar: Breaches and incidents
updated: 2026-12-15
draft: false
corrections:
  - date: 2026-12-10
    change: Page created for breaking Short IA-053.
    reason: Initial publication
  - date: 2026-12-15
    change: "Added a Dec 15, 2026 update: Iowa's governor's office says its payment system was restored and payroll processed on time on Dec 11, 2026, and the Illinois Comptroller says SAMS was brought back online midday on Dec 12, 2026, with payroll deposits expected from Dec 15 and fewer than 7,500 checks at worst one business day late. Added two timeline rows and dated notes on the status, Illinois and Iowa lines. Earlier text is unchanged."
    reason: "New information, re-verified against primary sources on Dec 15, 2026"
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against official state notices, CGI's statements as quoted by state officials and news outlets, and the news reports that covered them. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** CGI took every hosted copy of CGI Advantage offline after it detected suspicious activity on Dec 8, 2026. Advantage is a finance, accounting, and payroll system that many state governments use. CGI's update, as quoted by the Illinois Comptroller, says "an unauthorized actor was attempting to gain access to Advantage databases" (source 1).
- **Status:** an attempted unauthorized access, still under investigation. CGI says "there is no evidence that any client data has been exfiltrated" and that its forensic investigation is ongoing (source 1). Illinois says active restoration is underway (source 2). Update Dec 15, 2026: Iowa says its payment system was restored on Dec 11, 2026 and payroll was processed on time, and Illinois says SAMS was back online midday on Dec 12, 2026. See the Dec 15, 2026 update under Broader context and lessons learned.
- **Who:** at least seven states have tied an outage or payment disruption to the shutdown by their own notices or officials: Illinois, Arizona, Iowa, Colorado, Maine, Utah, and Wyoming (sources 1, 2, 4, 5, 6, 8, 9, 10). Illinois also names Michigan, which we do not count (source 2). The count may keep moving.
- **Entry point:** CGI says "we believe we have identified the initial point of entry associated with the suspicious activity" (source 1). It has not said what the entry point was or how it was used.
- **Do this now:** if a state pays you, follow that state's official updates, check your next deposit, and treat any message asking you to "fix" your pay or bank details as a likely scam until you confirm it through a known channel.
- **The contrast:** people hear "cyber incident at a payroll vendor" and assume stolen data. What the sources describe so far is an attempt to reach databases, a precautionary shutdown, and payments stuck behind it. The harm confirmed so far is the outage itself.
- **Not said:** who was behind the activity, what the entry point was, whether any database was actually reached, and when every state will be back. We do not guess.

| 7+ states | Dec 8, 2026 | Not described |
| --- | --- | --- |
| Reporting outages or payment disruptions from the shutdown | Date CGI says it detected the suspicious activity | How the initial point of entry was used, per CGI |

## Am I affected?

**State employees, retirees, vendors, and Medicaid providers** in the states below are the people most likely to notice. What each state has said is different:

- **Illinois:** paychecks for state employees and retirees and payments to vendors were delayed while the Statewide Accounting Management System (SAMS) was down. The Comptroller now says active restoration is underway and that, with it, the worst case for payroll is that fewer than 7,500 state employee checks arrive late by no more than one business day (sources 1, 2, 3). (Update Dec 15, 2026: the Comptroller says SAMS was back online midday on Dec 12, 2026. See the Dec 15, 2026 update under Broader context and lessons learned.)
- **Arizona:** the state could not process new paychecks, so it is reissuing its Nov 26, 2026 payroll. Some of its about 39,000 employees may be underpaid or overpaid, and new hires without a prior paycheck are hit hardest (sources 10, 11, 12).
- **Iowa:** the system that processes all state payments, including payroll and vendor payments, was taken offline. The state's administrative services department later said it began processing payroll and expects to finish by the close of business on Dec 11, 2026 (sources 5, 15). (Update Dec 15, 2026: Iowa's governor's office says the system was restored and payroll was processed on time on Dec 11, 2026. See the Dec 15, 2026 update under Broader context and lessons learned.)
- **Colorado:** the state's CORE financial system and the ColoradoVSS vendor portal were "intentionally taken offline by the vendor who manages the platform to address a potential security issue" (sources 6, 7).
- **Maine:** the state could not complete its Dec 9, 2026 MaineCare provider payment cycle and could not make provider payments on Dec 10, 2026 (source 4). A later Maine notice says the state's own environment was not impacted, that it was beginning internal restoration, and that it anticipated processing the Dec 9 payment cycle on Dec 11, 2026 (source 20). State officials told WGME that state employee paychecks are not affected because they run through a separate system (source 13).
- **Utah:** the state's Division of Finance says its Vantage application went offline on Dec 8, 2026 after its vendor, CGI, reported suspicious activity in the data center hosting the system "as well as systems for other clients across the western region." All production and non-production environments were shut down (source 8).
- **Wyoming:** the governor's office says the state's contracted payroll system, run by CGI, was taken down and was still down on Dec 10, 2026. A spokesperson says the state has confirmed "no data loss or personal breach of data" so far (source 9).
- **Michigan:** the Illinois Comptroller lists Michigan among the states affected, but we found no Michigan notice that names CGI. Michigan's own page for its SIGMA financial applications says only that they "remain unavailable due to a technical issue" (sources 2, 16). We do not count Michigan.

If you are not paid by one of these states, or by a public agency that uses CGI's hosted Advantage service, this outage does not touch your money. Agencies that run Advantage in their own data centers rather than CGI's hosted service have not been reported as affected.

## What happened

The short version: CGI saw suspicious activity on Dec 8, 2026, shut down its hosted Advantage service everywhere as a containment step, and state payment systems went dark with it. By Dec 10, 2026, CGI said it believed it had found the initial point of entry, and Illinois said restoration was underway.

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Dec 8, 2026 | Time of day not published. CGI detects suspicious activity on a server supporting hosted Advantage. | CGI, via the Illinois Comptroller |
| Dec 8, 2026 | Time of day not published. Utah's Vantage application goes offline; CGI shuts down its environments. | Utah Division of Finance |
| Dec 11, 2026 | Time of day not published. Iowa says its payment system is restored and payroll went out on time. | Office of the Governor of Iowa |
| Dec 12, 2026 | Time of day not published. The Illinois Comptroller says SAMS is back online (midday). | Illinois Comptroller |
| Not published | CGI takes every hosted Advantage environment offline as a containment step. | CGI, via the Illinois Comptroller |
| Dec 9, 2026 | Time of day not published. Maine cannot complete its MaineCare provider payment cycle. | Maine DHHS |
| Dec 9, 2026 | Time of day not published. Illinois says SAMS is offline and that Colorado and Arizona are affected too. | Illinois Comptroller |
| Dec 9, 2026, 21:28 | AZFamily reports Arizona will reissue its Nov 26, 2026 payroll to pay employees. | Arizona Department of Administration |
| Dec 10, 2026 | Time of day not published. Iowa says CGI took its state payment system offline; payroll may be late. | Office of the Governor of Iowa |
| Dec 10, 2026 | Time of day not published. Maine DHHS tells MaineCare providers it still cannot make payments. | Maine DHHS |
| Dec 10, 2026 | Time of day not published. Maine says it is starting restoration and expects to process held payments Dec 11. | Maine DHHS |
| Dec 10, 2026 | Time of day not published. Wyoming's governor's office says its CGI-run payroll system is still down. | Wyoming governor's office, via Cowboy State Daily |
| Dec 10, 2026, 21:35 | Our check: Colorado's CORE and ColoradoVSS sites still say the systems are offline. | Our check of the state sites |
| Dec 10, 2026, 22:51 | WGN reports Illinois restoration of SAMS has begun. | Illinois Comptroller, via WGN |
| Dec 10, 2026 | Time of day not published. Illinois adds Utah, Wyoming, and Michigan to the states it says were affected. | Illinois Comptroller |

Where no time of day is published, we do not invent one. The Illinois Comptroller's first release is undated on the page; Government Technology reports it was announced on Wednesday, Dec 9, 2026 (source 14).

One timing detail does not line up. The Associated Press, as relayed by AZFamily, quoted the Wyoming governor's spokesperson as saying the state's payroll system had been down since Monday afternoon (Dec 7, 2026), the day before CGI says it detected the activity. Cowboy State Daily reports the governor's office was notified of a cyber threat on Tuesday, Dec 8, 2026. We have not resolved the difference, so the timeline does not give a Wyoming start time.

CGI's own words, as the Illinois Comptroller published them, describe the shutdown as precautionary: the outage "is a direct result of this precautionary containment decision and is not an indication that your information has been compromised." The update was undated on the page and was published before the Comptroller's newer release (source 1).

## Scope and impact

This table keeps what is confirmed apart from what is not known.

| Item | State of the evidence | Who says so |
| --- | --- | --- |
| Suspicious activity on a server supporting hosted Advantage, Dec 8, 2026 | Confirmed by CGI | CGI, via the Illinois Comptroller |
| An unauthorized actor attempting to gain access to Advantage databases | CGI's initial observation | CGI, via the Illinois Comptroller |
| Any client data exfiltrated | No evidence so far, per CGI; investigation ongoing | CGI, via the Illinois Comptroller |
| Every hosted Advantage environment taken offline | Confirmed by CGI | CGI, via the Illinois Comptroller |
| Initial point of entry | CGI says it believes it has identified it; what it was is not published | CGI, via the Illinois Comptroller |
| Illinois paychecks and vendor payments delayed; restoration underway | Confirmed by the state | Illinois Comptroller |
| Arizona reissuing the Nov 26, 2026 payroll | Confirmed by the state | Arizona Department of Administration |
| Iowa payments, including payroll, may be delayed | Confirmed by the state | Office of the Governor of Iowa |
| Colorado CORE and ColoradoVSS offline | Confirmed by the state's own sites | Colorado CORE and ColoradoVSS |
| Maine MaineCare provider payments not made | Confirmed by the state | Maine DHHS |
| Utah Vantage offline, CGI named as the vendor | Confirmed by the state | Utah Division of Finance |
| Wyoming payroll system down, CGI named as the vendor | Stated by the governor's office, as reported | Cowboy State Daily |
| Michigan | Named by Illinois only; no Michigan notice names CGI; not counted | Illinois Comptroller |
| Ransomware or a confirmed breach | Not reported by any source | None |
| Who was behind it | Not known; we do not guess | None |

Iowa says there is "no indication that any of the state of Iowa systems or data" have been compromised (source 5). Maine's Department of Administrative and Financial Services told WGME that the state's own environment "has not been impacted" (source 13).

## Technical breakdown

**What CGI Advantage is.** CGI describes Advantage as an enterprise resource planning (ERP) platform for state and local government (source 17). In plain words, it is the back office: the accounting ledger, vendor payments, and in many states the payroll run. Some governments run it themselves. Others use CGI's hosted service, where CGI runs the servers for them.

**Why one shutdown hit several states.** The hosted service is shared infrastructure. CGI's update says the suspicious activity was on "a server supporting the CGI Advantage environment hosted within our Phoenix Data Center" and that it took "all hosted Advantage environments offline" as a containment measure (source 1). Utah's notice says the activity was flagged "within the data center hosting our system, as well as systems for other clients across the western region" (source 8). That one decision paused every state that depends on the hosted service, whether or not its own environment was touched.

**What CGI has said about the entry point.** Exactly this, and no more. In the update the Illinois Comptroller published: "Currently, we believe we have identified the initial point of entry associated with the suspicious activity and preserved all forensic evidence" (source 1). The Comptroller's newer release says CGI has "since pinpointed the problem and there is no evidence of data leak or compromise"; those are the Comptroller's words, not a CGI quote (source 2). Neither says what the entry point was or how it was used. Dysruptionhub also reports CGI "gave no details on the method of entry" (source 18). We do not speculate about it.

**What else is known about the activity.** Very little has been published:

- CGI says an unauthorized actor "was attempting to gain access to Advantage databases" (source 1).
- CGI's public statement says it has "taken steps to contain the incident" and is working to "investigate and restore services" (source 13).
- Axios reports it is not clear whether the activity was caused by a malicious actor (source 19).

```text
Vendor:        CGI (IT services company)
Product:       CGI Advantage, hosted service (ERP: accounting, payments, payroll)
Detected:      Dec 8, 2026, suspicious activity on a server supporting hosted Advantage
CGI's words:   "an unauthorized actor was attempting to gain access to Advantage databases"
Containment:   all hosted Advantage environments taken offline
Data taken:    "no evidence that any client data has been exfiltrated" (investigation ongoing)
Entry point:   "we believe we have identified the initial point of entry"; not described
Attribution:   none published
```

## Detection and indicators

CGI has not published indicators of compromise, and no government advisory about this incident has been found. These are defensive checks, not proof of an attack:

- **For people paid by an affected state:** compare your next deposit and pay stub with what you expect. Arizona has warned that reissued paychecks may be too high or too low and will be corrected later (sources 10, 11).
- **Watch for outage-themed scams.** Messages that mention a payroll outage and ask you to confirm bank details, log in through a link, or pay a fee are a classic follow-on lure. Go to your agency's HR or payroll site directly instead.
- **For state vendors:** treat any request to change remittance or bank details during the outage as suspect until you confirm it by phone with a known contact.
- **For agencies on Advantage:** ask CGI for its findings on the entry point once available, and review your own logs for unusual access to integrations that connect to the hosted environment.

> Official updates come from each state's own channels: the Illinois Comptroller's Agency Support Hub, the Iowa governor's office, Colorado's CORE site, Utah's Division of Finance, the Arizona Department of Administration, and Maine's DHHS provider bulletins. Report a suspected scam to the FBI's Internet Crime Complaint Center at ic3.gov.

## Protect yourself roadmap

### Individuals and families

1. If a state pays you, follow its official updates and check your next deposit. Write down any shortfall so it is easy to raise when corrections are made.
2. Do not answer texts, emails, or calls about "fixing" your pay. Contact your HR or payroll office through a number or site you already know.
3. MaineCare members: Maine DHHS says the MaineCare Partner Portal and claims system are operating normally; the delay is in payments to providers (source 4).

### Small business

1. If you sell to one of these states or provide MaineCare services, expect payment delays and plan cash flow for them. Ask your agency contact how pending payments will be processed once systems return.
2. Maine says MaineCare providers should keep submitting claims through the portal as usual (source 4).
3. Confirm any change to payment instructions, on either side, by phone with a known contact.

### Enterprise

1. List every vendor-hosted system that sits in your payment path, and ask what happens to you if that vendor pulls the plug as a precaution.
2. Keep a tested fallback for payroll. Arizona's reissue of an earlier payroll got most employees paid but created under- and overpayments to fix later (sources 10, 11). Iowa's payroll team said it had identified alternative methods to process payroll if needed (source 15).
3. Make sure your contracts say how fast a hosting vendor must tell you about suspicious activity and what evidence it will share.
4. If you run Advantage in your own environment rather than CGI's hosted service, watch for any guidance CGI issues about the entry point.

### What not to panic about

- **"Everyone's data was stolen."** CGI says there is no evidence any client data was exfiltrated, and Illinois says it has no evidence of a data leak or compromise. The investigation is still going, and we will update this page if that changes.
- **"It's ransomware."** No source has said so. CGI describes an attempt to gain access to databases.
- **"Every state is affected."** At least seven states have reported disruptions, and the count may rise, but Maine's state employee paychecks are not affected and Michigan is named by only one source.

## Broader context and lessons learned

Shared hosting cuts both ways. Running many governments on one hosted platform makes upgrades and support cheaper, but it also means a single containment decision can stop payments in several states at once. CGI chose caution over availability, and that choice is why paychecks stalled even where no state data is known to be touched.

Some coverage this week grouped this outage with other government cyber incidents. Government Technology reports this outage is concurrent with, but apparently separate from, the unemployment-system outages in several states (source 14). No official source has tied them together, and we do not either.

The lesson for any organization that outsources a core system: the vendor's incident is your outage. Fallback plans, clear notification terms, and a way to pay people when the main system is down matter as much as the vendor's security. We will add a dated update if CGI publishes its findings, including what the entry point was, or if more states confirm they were affected.

> **Update Dec 15, 2026 (Iowa and Illinois report their systems restored):**
>
> - **Iowa.** The governor's office press release of Dec 11, 2026, "State of Iowa payment processing restored; payroll processed on time," says the system the state uses for all payments, including payroll and vendor payments, "has been restored." It says payroll for state employees "was processed on time and submitted to the state's bank this morning, Friday, December 11, 2026," and that the state is also processing other payments, including vendor payments. It repeats that there is "no indication that any of the state of Iowa systems or data, including the unemployment system, have been compromised" ([Iowa governor's office](https://governor.iowa.gov/press-release/2026-12-11/state-iowa-payment-processing-restored-payroll-processed-time)).
> - **Illinois.** The Illinois Comptroller's press-release page lists, under Dec 14, "Comptroller Mendoza Announces Illinois' Statewide Accounting Management System Has Resumed Operations" ([Illinois Comptroller](https://illinoiscomptroller.gov/newsroom/press-releases/comptroller-mendoza-announces-illinois-statewide-accounting-management-system-has-resumed-operations)). It says SAMS "was brought back online midday on Saturday, December 12th," after the outage that began on Tuesday, Dec 8. The Comptroller used an interim workaround to process payroll outside SAMS, with payroll deposits expected from Tuesday, Dec 15 for the Dec 14 and 15 pay dates. It says most employees should be paid on time, with a group of fewer than 7,500 who could see a check one business day late. It also says CGI "has formally confirmed that there is no evidence that state data was stolen or leaked during the outage." The Comptroller's support page says SAMS is back online and that some data in online queries may be inaccurate while it recovers.
>
> We did not re-check the other states on this page. The sections above that say restoration is underway describe Dec 10, 2026. CGI's own account of the entry point has not changed.

## Free tools, trainings, and runbooks

- [CISA, Recognize and report phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing). How to spot outage-themed scam messages.
- [FBI Internet Crime Complaint Center (IC3)](https://www.ic3.gov/). Where to report a scam or payment fraud attempt.
- [CISA, Information and communications technology supply chain security](https://www.cisa.gov/topics/information-communications-technology-supply-chain-security). Resources for managing vendor risk.
- [NIST SP 800-161 Rev. 1, Cybersecurity Supply Chain Risk Management Practices](https://csrc.nist.gov/pubs/sp/800/161/r1/upd1/final). A framework for vendor and supplier risk.
- [Illinois Comptroller, Agency Support Hub](https://illinoiscomptroller.gov/state-agencies/agency-support-hub). Current SAMS restoration status.

## Sources

### Cited and authoritative

1. [Illinois Office of Comptroller, "Statewide Accounting Management System Temporarily Offline as Third-Party Vendor Investigates Security Concern" (Dec 9, 2026)](https://illinoiscomptroller.gov/newsroom/press-releases/statewide-accounting-management-system-temporarily-offline-as-third-party-vendor-investigates-security-concern). Used for: CGI's update in full, including suspicious activity detected Dec 8, 2026 on a server supporting hosted Advantage, "an unauthorized actor was attempting to gain access to Advantage databases," "no evidence that any client data has been exfiltrated," all hosted environments taken offline, "we believe we have identified the initial point of entry," forensic investigation ongoing; SAMS outage; delayed employee, retiree, and vendor payments; Colorado and Arizona affected.
2. [Illinois Office of Comptroller, "SAMS Restoration underway" (Dec 10, 2026)](https://illinoiscomptroller.gov/newsroom/press-releases/sams-restoration-underway). Used for: active restoration underway; CGI "pinpointed the problem" and no evidence of data leak or compromise (the Comptroller's words); the outage's national impact, naming Colorado, Arizona, Utah, Wyoming, and Michigan; fewer than 7,500 employee checks at worst late by no more than one business day. The page blocks automated fetches, so it was read through search results and a news wire copy.
3. [Illinois Office of Comptroller, Agency Support Hub (checked Dec 10, 2026)](https://illinoiscomptroller.gov/state-agencies/agency-support-hub). Used for: restoration process agreed with CGI and active restoration work underway, starting with limited availability for testing and validation.
4. [Maine DHHS, "Attention MaineCare Providers: Notice of State of Maine Accounting Disruption" (Dec 10, 2026)](https://www.maine.gov/dhhs/oms/providers/provider-bulletins/attention-mainecare-providers-notice-state-maine-accounting-disruption-2026-12-10). Used for: Advantage offline while CGI investigates; Dec 9, 2026 MaineCare payment cycle not completed; provider payments still not possible; MaineCare Partner Portal operating normally; keep submitting claims.
5. [Office of the Governor of Iowa, "State of Iowa payment processing system taken offline by CGI out of abundance of caution" (Dec 10, 2026)](https://governor.iowa.gov/press-release/2026-12-10/state-iowa-payment-processing-system-taken-offline-cgi-out-abundance-caution). Used for: the system for all state payments including payroll taken offline by CGI; payroll may be delayed; no indication Iowa systems or data compromised.
6. [Colorado CORE (checked Dec 10, 2026, 21:35 UTC)](https://core.state.co.us/). Used for: CORE and VSS "intentionally taken offline by the vendor who manages the platform to address a potential security issue."
7. [ColoradoVSS (checked Dec 10, 2026, 21:35 UTC)](https://vss.state.co.us/). Used for: the vendor portal unavailable while teams work to resolve the issue.
8. [Utah Division of Finance, "Vantage Application Outage Update" (Dec 9, 2026)](https://finance.utah.gov/vantage-application-outage-update/). Used for: Vantage offline since Dec 8, 2026; CGI informed the state its security tools flagged suspicious activity in the data center hosting the system and other clients' systems across the western region; all production and non-production environments shut down as a precaution.
9. [Cowboy State Daily, "Cyberattacks Take Down Payroll System For Wyoming State Employees" (Dec 11, 2026)](https://cowboystatedaily.com/2026/12/10/wyoming-other-states-hit-by-cyber-attacks-this-week/). Used for: the Wyoming governor's spokesperson saying the contracted CGI payroll system was targeted and still down on Dec 10, 2026; the governor's office notified of a cyber threat Tuesday, Dec 8, 2026; "no data loss or personal breach of data" so far.
10. [AZFamily, "Technology outage disrupts paychecks for Arizona state employees" (Dec 9, 2026)](https://www.azfamily.com/2026/12/09/technology-outage-disrupts-paychecks-arizona-state-employees/). Used for: the Arizona Department of Administration statement; reissue of the Nov 26, 2026 payroll; under- and overpayment risk; 1,000 or more new employees; cause not yet determined; published 21:28 UTC on Dec 9, 2026.
11. [12News, "Tech outage disrupts payroll for Arizona state employees weeks ahead of holidays" (Dec 9, 2026)](https://www.12news.com/article/news/local/valley/national-system-outage-causes-arizona-to-rerun-payroll-for-state-employees-weeks-ahead-of-holidays-technology-vendor-cgi/75-16841fd9-d5ad-48e7-b962-4fd810d21e8f). Used for: the state's deputy director's statement that the reissue "risks underpayments, overpayments, and other complications"; root cause not yet determined.
12. [KTAR News, "Arizona payroll for 39,000 state workers disrupted by vendor outage" (Dec 10, 2026)](https://ktar.com/arizona-news/arizona-state-employee-payroll-cgi-outage). Used for: about 39,000 state employees; cause not determined per the state; no restoration timeline from CGI at that time.
13. [WGME, "Maine accounting system taken offline after cybersecurity incident, impacting payments" (Dec 10, 2026)](https://wgme.com/news/i-team/maine-accounting-system-taken-offline-after-cybersecurity-incident-impacting-payments). Used for: CGI's statement that it has "taken steps to contain the incident" and is working to "investigate and restore services"; an incident "affecting clients across the U.S." per Maine's Office of the State Controller; Maine unable to pay vendors and outside parties; state employee paychecks not affected because they use a separate system; state environment "has not been impacted."
14. [Government Technology, "Five States Facing Payment Services Outage After Cyber Incident" (Dec 10, 2026)](https://www.govtech.com/security/five-states-facing-payment-services-outage-after-cyber-incident). Used for: at least five states affected at that time; Illinois announcement on Wednesday, Dec 9, 2026; Colorado CORE and Arizona ERP status; concurrent with but apparently separate from the unemployment-system outages.
15. [Iowa's News Now, "Iowa expects to meet state employee payroll deadline following system outage" (Dec 10, 2026)](https://cbs2iowa.com/news/local/iowa-expects-to-meet-state-employee-payroll-deadline-following-system-outage). Used for: Iowa's administrative services department processing payroll and expecting to complete it by close of business on Dec 11, 2026; alternative methods identified if needed.
16. [State of Michigan, SIGMA (read Dec 10, 2026)](https://www.michigan.gov/budget/budget-offices/sigma). Used for: the notice that SIGMA applications "remain unavailable due to a technical issue," with no vendor named. The page was read through search results.
17. [CGI, "CGI Advantage ERP"](https://www.cgi.com/us/en-us/advantage). Used for: what CGI Advantage is, an ERP platform for state and local government.
18. [Dysruptionhub, "CGI cyber incident disrupts payroll and accounting in four states" (Dec 10, 2026)](https://dysruptionhub.com/cgi-advantage-cyber-incident-state-payroll/). Used for: CGI "gave no details on the method of entry"; any link to the unemployment-system outages unverified.
19. [Axios, "Which states may face paycheck delays due to cyber incident" (Dec 10, 2026)](https://www.axios.com/2026/12/10/payroll-delays-states-cyber-incident). Used for: not clear whether the activity was caused by a malicious actor; Illinois, Iowa, Arizona, and Colorado officials noting possible delays.
20. [Maine DHHS, "Update on State of Maine Accounting Disruption" (Dec 10, 2026)](https://www.maine.gov/dhhs/oms/providers/provider-bulletins/update-state-maine-accounting-disruption-2026-12-10). Used for: Advantage taken offline by CGI for a cybersecurity incident "impacting clients throughout the U.S."; the State of Maine environment not impacted; internal restoration beginning; the Dec 9 payment cycle anticipated to process Dec 11, 2026.

### Research and inspiration

- [WGN, "Illinois accounting system being restored after security scare" (Dec 10, 2026)](https://wgntv.com/news/illinois-accounting-system-restored/). Restoration start, published 22:51 UTC on Dec 10, 2026 (read through search results).
- [AZFamily and The Associated Press, "Cyberattacks target payroll for state employees in Arizona, other states" (Dec 10, 2026)](https://www.azfamily.com/2026/12/10/cyberattacks-target-payroll-state-employees-arizona-other-states/). Wider coverage; it quotes Wyoming's spokesperson on timing and groups several incidents, which we keep separate.
- [Dysruptionhub, "CGI Advantage cyber incident and outage" (Dec 10, 2026)](https://dysruptionhub.com/incidents/profiles/cgi-technologies-and-solutions-inc-2026-01/). Confidence and gaps summary.
- [The Maine Wire, "Suspicious Activity: Maine Accounting System Faces Outage Amid Potential Cyberattack" (Dec 10, 2026)](https://www.themainewire.com/2026/12/suspicious-activity-maine-accounting-system-faces-outage-amid-potential-cyberattack/). Maine's long use of the vendor.
- [The Robinson Report, "MaineCare Payments Stalled as CGI Investigates" (Dec 10, 2026)](https://robinsonreport.substack.com/p/maine-hacked-mainecare-payments-stalled). Maine detail from state employees.
- [Colorado Office of the State Controller](https://osc.colorado.gov/). Background on CORE, the state's financial system.
- [CGI, CGI Advantage overview](https://www.cgi.com/en/advantage). Product background.
- [CGI, Investors](https://www.cgi.com/en/investors). Company background.
- [CISA, Recognize and report phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing). Scam guidance for the roadmap.
- [FBI Internet Crime Complaint Center (IC3)](https://www.ic3.gov/). Reporting path.
- [CISA, ICT supply chain security](https://www.cisa.gov/topics/information-communications-technology-supply-chain-security). Vendor risk framing.
- [NIST SP 800-161 Rev. 1](https://csrc.nist.gov/pubs/sp/800/161/r1/upd1/final). Supply chain risk practices.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 10, 2026 | Page created for breaking Short IA-053. | Initial publication |
| Dec 15, 2026 | Added a Dec 15, 2026 update: Iowa's governor's office says its payment system was restored and payroll processed on time on Dec 11, 2026, and the Illinois Comptroller says SAMS was brought back online midday on Dec 12, 2026, with payroll deposits expected from Dec 15 and fewer than 7,500 checks at worst one business day late. Added two timeline rows and dated notes on the status, Illinois and Iowa lines. Earlier text is unchanged. | New information, re-verified against primary sources on Dec 15, 2026 |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-053. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with CGI, any state government, or any organization named here.

Times on this page are UTC only. Update Dec 15, 2026: added a dated update on Iowa and Illinois reporting their systems restored, plus two timeline rows, checked on Dec 15, 2026. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
