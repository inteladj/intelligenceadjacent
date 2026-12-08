---
title: "AGCO says a third party got into its PTx precision ag unit: what the SEC filing confirms, and what it doesn't"
date: 2026-12-07
slug: agco-ptx-cyber-incident-dec-2026
summary: "AGCO filed an Item 1.05 Form 8-K with the SEC on Dec 7, 2026, saying it detected unauthorized access by a third party to certain business and manufacturing systems of PTx, its precision agriculture technology business, on Nov 15, 2026. Some PTx facilities are temporarily unavailable and some orders are delayed, and the company says the incident is reasonably likely to materially affect its fourth quarter and full-year 2026 results. The attacker, the entry point and whether any data was taken are not disclosed."
youtube: "https://youtu.be/J2yIWaQsG60"
tags:
  - agco
  - ptx
  - sec-8-k
  - manufacturing
  - agriculture
  - precision-agriculture
cve: []
severity: Medium
status: under investigation
episode: "IA-028"
pillar: Breaches and incidents
updated: 2026-12-07
draft: false
corrections:
  - date: 2026-12-07
    change: Page created for breaking Short IA-028.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against AGCO's own SEC filing and the outlets that reported it. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** AGCO Corporation, the farm equipment maker, filed a Form 8-K under Item 1.05, "Material Cybersecurity Incidents," with the SEC on Dec 7, 2026. It says that on Nov 15, 2026, it "detected unauthorized access by a third party to certain business and manufacturing systems of PTx," which it calls "the Company's precision agriculture technology business."
- **Impact:** "Operations at certain PTx facilities are temporarily unavailable," and the company's ability to fulfill certain PTx orders "is currently impacted." AGCO says the incident is "reasonably likely to have a material impact" on its results of operations for the fourth quarter and full year 2026.
- **Containment:** The company says it believes it has contained the threat within PTx and has not identified evidence of a broader compromise of its corporate environment. It also says there is no evidence that the quality or safety of PTx products in the market has been impacted.
- **What is not public:** who the third party is, whether ransomware was involved, how access was gained, whether any data was taken, which facilities are affected, and any dollar figure.
- **Do this now:** If you are a PTx customer, dealer or supplier waiting on orders, get updates through the company's own channels or your usual dealer contact. Be wary of emails or calls that use this news to ask for payments, logins or changed bank details.
- **The contrast:** many people read "Item 1.05" as "filed within four days of the hack." The four-business-day clock starts when the company decides the incident is material, not when it detects it. AGCO detected the access on Nov 15 and filed on Dec 7.

| Nov 15, 2026 | Dec 7, 2026, 21:45 UTC | 4 business days |
| --- | --- | --- |
| Unauthorized access to PTx systems detected | Item 1.05 Form 8-K accepted by the SEC | Item 1.05 deadline, counted from the materiality decision |

## Am I affected?

You may be affected if any of these are true:

- You ordered PTx products and your order is delayed. The company says its ability to fulfill certain PTx orders is currently impacted.
- You are a dealer or distributor of PTx products and depend on shipments from PTx facilities. The company says operations at certain PTx facilities are temporarily unavailable.
- You are a supplier to PTx and your orders or deliveries depend on those facilities running.

A delayed order is not the same as exposed data. The filing does not say whether any customer, dealer or supplier data was accessed or taken. Its list of forward-looking risks includes "the unauthorized release of any confidential data or information of the Company, including third party data held by the Company," but listing a risk is not a statement that it happened.

The company says it has found no evidence that the quality or safety of PTx products already in the market was affected.

## What happened

The short version: a third party got into certain business and manufacturing systems of AGCO's precision agriculture unit, some of that unit's facilities stopped operating for now, some orders are delayed, and the company expects the lost or delayed sales to be material to its 2026 results.

The filing is short. It gives one incident date, Nov 15, 2026, the day the access was detected. It does not say when the access began, and it does not say when the company decided the incident was material. The form shows Dec 6, 2026 as the "Date of Report (Date of earliest event reported)." It is signed "Dated: December 7, 2026," and the SEC accepted it at 21:45 UTC on Dec 7, 2026 (sources 1 and 2).

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Nov 15, 2026 | Time of day not published. AGCO detects unauthorized access by a third party to certain PTx systems. | AGCO Form 8-K |
| Dec 6, 2026 | Time of day not published. The "Date of Report" printed on the Form 8-K. | AGCO Form 8-K |
| Dec 7, 2026, 21:45 | The Item 1.05 Form 8-K is accepted by the SEC; the signature page is dated Dec 7, 2026. | SEC EDGAR filing list; AGCO Form 8-K |
| Dec 7, 2026, 22:24 | MarketWatch reports the filing and a share price drop in extended trading. | MarketWatch |
| Dec 7, 2026, 22:57 | Quiver Quantitative publishes a summary of the filing. | Quiver Quantitative |

Where no time of day is published, we do not invent one.

## Scope and impact

This table keeps what is confirmed apart from what is not.

| Item | State | Who says so |
| --- | --- | --- |
| Unauthorized access by a third party to certain PTx business and manufacturing systems, detected Nov 15, 2026 | Confirmed by the company | AGCO Form 8-K |
| Operations at certain PTx facilities temporarily unavailable | Confirmed by the company | AGCO Form 8-K |
| Ability to fulfill certain PTx orders currently impacted | Confirmed by the company | AGCO Form 8-K |
| Reasonably likely material impact on Q4 and full-year 2026 results of operations | Company's own determination | AGCO Form 8-K |
| Expects to recover "a meaningful portion" of impacted PTx revenue; no expected material impact on long-term financial condition | Company's own expectation | AGCO Form 8-K |
| Threat believed contained within PTx; no evidence of broader compromise of the corporate environment | Company's own statement, based on the investigation to date | AGCO Form 8-K |
| No evidence of impact on quality or safety of PTx products in the market | Company's own statement, based on the investigation to date | AGCO Form 8-K |
| Law enforcement and insurance carriers notified | Confirmed by the company | AGCO Form 8-K |
| Who the third party is | Not disclosed | None |
| Whether ransomware was involved | Not disclosed | None |
| Entry point | Not disclosed | None |
| Whether data was accessed or taken | Not disclosed | None |
| Which PTx facilities, and any dollar figure | Not disclosed | None |

## Technical breakdown

The company has not published any technical detail: no attack type, no entry point, no malware, no indicators. We do not guess any of them, and we do not attribute the incident to any group.

What PTx is: AGCO describes it in the filing as "the Company's precision agriculture technology business." The PTx portfolio includes PTx Trimble, a joint venture between AGCO and Trimble that makes guidance, steering, application control and autonomy products, and Precision Planting, with a focus on retrofit products that work across equipment brands.

What Item 1.05 means: the SEC added Item 1.05 to Form 8-K in its 2023 cybersecurity disclosure rules. A company that decides a cybersecurity incident is material must describe "the material aspects of the nature, scope, and timing of the incident, and the material impact or reasonably likely material impact" on it, including its financial condition and results of operations (source 4).

What the record supports, in the order the filing gives it:

| Step | What the company says | What it does not say |
| --- | --- | --- |
| 1. Detection | On Nov 15, 2026, it detected unauthorized access by a third party to certain PTx business and manufacturing systems | When the access began, and how |
| 2. Response | It activated incident response and business continuity protocols; it is investigating with outside advisors; it notified law enforcement and insurance carriers | What the response involved |
| 3. Operations | Certain PTx facilities are temporarily unavailable; certain PTx orders are impacted | Which facilities, and when they will return |
| 4. Containment | It believes the threat is contained within PTx; no evidence of a broader corporate compromise | How it reached that conclusion |
| 5. Materiality | Reasonably likely material impact on Q4 and full-year 2026 results of operations, because of delayed PTx orders | The dollar amount |

Why the filing came three weeks after detection, as general background and not as AGCO's account: the Item 1.05 deadline is four business days after a company determines that an incident is material, not four business days after it discovers the incident (sources 3 and 5). A company has to make that determination "without unreasonable delay," but the rule does not set a fixed number of days for it. AGCO does not say when it made its determination.

## Detection and indicators

No indicators of compromise have been published: no IP addresses, domains, file hashes or malware names. There is nothing technical to search your logs for from this incident.

**What to watch** (defensive steps; none of these come from the company, which has published no indicators):

- Watch for phishing that uses this news. A message claiming to be from AGCO, PTx or a dealer about a delayed order, a new payment method or a "security check" should be treated with suspicion.
- Confirm any request through a channel you already have, such as your usual dealer or the company's own website. Do not use contact details from the message.
- If you are a dealer or supplier with a system connection to PTx, ask your contact there, through known channels, whether any changes to ordering systems, credentials or payment details are expected.
- Watch the SEC's EDGAR filings for AGCO for an Item 1.05 amendment. The SEC's rules require an amendment within four business days after previously unavailable information is determined or becomes available (source 4).

> **Official path.** The 8-K is the company's own disclosure (source 1). Use contact details from the company's or your dealer's own website, not from an email or text.

## Protect yourself roadmap

### Individuals and families

1. If you are a farmer or customer with a delayed PTx order, ask your dealer for the status through your usual contact.
2. Be wary of emails, texts or calls that mention the incident and ask for logins, payments or personal documents. Type the company's address yourself instead of clicking a link.
3. Use unique passwords and multi-factor authentication on your accounts with equipment makers and dealers anyway. It limits the damage from any breach.

### Small business

1. If you are a dealer or small supplier, confirm through a known contact whether any ordering or payment system you use with PTx is affected, and agree on a fallback.
2. Warn staff about phishing that uses the news. Ask them to verify any change to bank details or ordering portals by phone.
3. Keep records of what you asked and what you were told about delayed orders.

### Enterprise

1. Check third-party dependencies: list any ordering, logistics or data connections to PTx, and confirm their status through known contacts.
2. Review vendor incident procedures: who notifies whom, and how you verify that a notice really comes from the vendor.
3. Use the event as a tabletop prompt: if a business unit's manufacturing systems went down, how would you keep orders moving, and how quickly would you decide whether the incident is material for disclosure?
4. Watch for an amended 8-K or any statement on the attacker, entry point or data impact.

### What not to panic about

- **"AGCO was hit by ransomware."** The filing says "unauthorized access by a third party." It does not mention ransomware or a ransom demand.
- **"Customer data was stolen."** The filing does not say whether any data was accessed or taken.
- **"All of AGCO is down."** The filing is about PTx. The company says it believes the threat is contained within PTx and has found no evidence of a broader compromise of its corporate environment.
- **"This is the same as AGCO's 2022 ransomware attack."** AGCO disclosed a separate ransomware attack in May 2022. No source links the two.

## Broader context and lessons learned

A material incident does not have to involve stolen data. Here, the company's stated reason for materiality is operational: delayed PTx customer orders that it expects to affect its quarterly and full-year results. That is a reminder that downtime at a manufacturing or order-fulfillment system can be material on its own.

The gap between detection and filing is also a lesson in reading SEC filings. Nov 15 to Dec 7 is 22 days, but the four-business-day clock starts at the materiality decision, which AGCO does not date. A late-looking filing is not, by itself, evidence that a company broke the rule.

Manufacturers that connect business systems and plant systems face a particular risk: an intrusion in one can stop production in the other. The filing does not say how the third party got in or which kinds of systems were affected, so we do not draw conclusions about that here.

We will add an addendum here if AGCO files an amendment, discloses the attacker, entry point or data impact, or gives a recovery timeline.

## Free tools, trainings, and runbooks

- [SEC, Small Entity Compliance Guide: Cybersecurity disclosure](https://www.sec.gov/resources-small-businesses/small-business-compliance-guides/cybersecurity-risk-management-strategy-governance-incident-disclosure). Plain-language guide to Item 1.05 and its timing.
- [SEC EDGAR, AGCO Corporation filings](https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000880266&type=8-K&dateb=&owner=include&count=20). Watch for an amended 8-K.
- [CISA, Recognize and report phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing). How to spot and confirm a suspicious message.
- [CISA, Tabletop Exercise Packages](https://www.cisa.gov/resources-tools/services/cisa-tabletop-exercise-packages). Ready-made exercises for testing incident response and disclosure decisions.
- [NIST SP 800-61 Rev. 2, Computer Security Incident Handling Guide](https://csrc.nist.gov/pubs/sp/800/61/r2/final). How organizations prepare for, contain and recover from incidents.
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework). A structure for identifying, protecting, detecting, responding and recovering.
- [CISA, Cross-Sector Cybersecurity Performance Goals](https://www.cisa.gov/cross-sector-cybersecurity-performance-goals). Baseline practices for reducing common risks.
- [FTC, ReportFraud](https://reportfraud.ftc.gov). Where to report a scam message or call that uses this news.
- [CISA, Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog). Check whether any vulnerability is later tied to this incident.
- [PTx website](https://www.ptxag.com/us/en.html). PTx's own site for product and dealer information.

## Sources

### Cited and authoritative

1. [AGCO Corporation, Form 8-K, Item 1.05 "Material Cybersecurity Incidents" (SEC EDGAR; date of report Dec 6, 2026; signed and accepted Dec 7, 2026, 21:45 UTC)](https://www.sec.gov/Archives/edgar/data/880266/000110465926135257/agco-20261206x8k.htm). Used for: the primary disclosure: the Nov 15, 2026 detection, the PTx description, the response, the facility and order impact, the product quality and safety line, containment within PTx, the material impact on Q4 and full-year 2026 results, the expected revenue recovery, and the forward-looking risk list.
2. [SEC EDGAR, AGCO Corporation filing list, Form 8-K filings (atom feed with acceptance times)](https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000880266&type=8-K&dateb=&owner=include&count=20&output=atom). Used for: the acceptance time, Dec 7, 2026, 21:45 UTC, and that the filing lists only Item 1.05.
3. [SEC, Small Entity Compliance Guide: Cybersecurity Risk Management, Strategy, Governance, and Incident Disclosure](https://www.sec.gov/resources-small-businesses/small-business-compliance-guides/cybersecurity-risk-management-strategy-governance-incident-disclosure). Used for: what Item 1.05 requires and that the four-business-day deadline runs from the materiality determination, not from discovery.
4. [SEC, Final Rule: Cybersecurity Risk Management, Strategy, Governance, and Incident Disclosure (Release No. 33-11216)](https://www.sec.gov/files/rules/final/2023/33-11216.pdf). Used for: the text of Item 1.05 and the amendment requirement in Instruction 2.
5. [SEC Division of Corporation Finance, Exchange Act Form 8-K Compliance and Disclosure Interpretations (Section 104B, Item 1.05)](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations-cfis/exchange-act-form-8-k). Used for: staff guidance that the four-business-day clock runs from the materiality determination.
6. [Atlanta Journal-Constitution, "Georgia-based maker of AI-powered tractors reports a cyberattack" (Dec 7, 2026)](https://www.ajc.com/business/2026/12/agco-reports-cybersecurity-incident/). Used for: independent press confirmation of the filing's wording on the Nov 15 detection, the PTx facilities and the order impact.
7. [Quiver Quantitative, "AGCO Cyberattack Disrupts PTx Orders, Expected to Materially Affect 2026 Results" (Dec 7, 2026, 22:57 UTC)](https://www.quiverquant.com/news/AGCO+Cyberattack+Disrupts+PTx+Orders%2C+Expected+to+Materially+Affect+2026+Results). Used for: a summary of the filing published after it was accepted, with no new facts beyond the 8-K.

### Research and inspiration

- [MarketWatch, "Agco Says Cyber Incident at PTx Likely to Hurt Financial Results" (Dec 7, 2026)](https://www.marketwatch.com/story/agco-says-cyber-incident-at-ptx-likely-to-hurt-financial-results-690bf6f2). Reports a share price drop in extended trading.
- [Barron's, "AGCO Says Cyberattack Will Affect Upcoming Earnings"](https://www.barrons.com/articles/agco-cyberattack-earnings-stock-c529eda3). Reports a share price drop after hours.
- [AGCO investor site copy, Form 8-K filed 12/07/2026](https://agco.gcs-web.com/static-files/94ee3140-7018-426f-b747-092987d0f027). Company-hosted copy of the filing.
- [Seeking Alpha, "AGCO says cyber incident disrupting operations, likely to impact Q4 and full-year results"](https://seekingalpha.com/news/4680174-agco-says-cyber-incident-disrupting-operations-likely-to-impact-q4-and-full-year-results). Headline-level summary.
- [StreetInsider, "AGCO reports cyberattack on precision agriculture unit PTx"](https://www.streetinsider.com/Corporate+News/AGCO+reports+cyberattack+on+precision+agriculture+unit+PTx/27445993.html). Summary of the filing.
- [Investing.com, "AGCO reports cybersecurity incident affecting precision agriculture unit"](https://www.investing.com/news/sec-filings/agco-reports-cybersecurity-incident-affecting-precision-agriculture-unit-93CH-5072012). Summary of the filing.
- [PlayCISO, "AGCO Cyberattack: PTx Plants Down, Material 8-K Filed" (Dec 7, 2026)](https://playciso.com/blog/agco-ptx-cyberattack-material-8k). Confirmed versus not known list; says no group had claimed the attack as of Dec 7, 2026.
- [CyberSIXT, "AGCO cyberattack hits PTx precision farming unit and orders" (Dec 8, 2026, 01:03 UTC)](https://cybersixt.com/originals/agco-ptx-cyberattack). Says no group has publicly claimed the attack.
- [PTx, "PTx Trimble" brand page](https://www.ptxag.com/us/en/brands/ptx-trimble.html). PTx Trimble is a joint venture between AGCO and Trimble.
- [Agriculture.com, "AGCO Launches PTx in Collaboration With PTx Trimble, Precision Planting"](https://www.agriculture.com/agco-launches-ptx-in-collaboration-with-ptx-trimble-precision-planting-8628571). Background on the PTx portfolio.
- [AgWeb, "PTx: What Farmers, Dealers, Retailers Need to Know"](https://www.agweb.com/news/business/technology/ptx-what-farmers-dealers-retailers-need-know). Background on PTx for farmers and dealers.
- [Business Wire, "AGCO Provides Update on Recovery from Ransomware Cyber Attack" (May 16, 2022)](https://www.businesswire.com/news/home/20220516005977/en/AGCO-Provides-Update-on-Recovery-from-Ransomware-Cyber-Attack). A separate 2022 incident; background only.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 7, 2026 | Page created for breaking Short episode IA-028. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-028. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
