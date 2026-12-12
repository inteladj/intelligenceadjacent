---
title: "Jet2 says 23 customers had payment details accessed in APEXX breach affecting about 575,000"
date: 2026-12-12
slug: apexx-airline-passenger-data-dec-2026
summary: "Ryanair, Jet2 and Virgin Atlantic say a data breach at their payment provider APEXX exposed passenger data. Ryanair says about 500,000 of its passengers had names, contact details and booking references exposed, with no payment information. Jet2 says about 75,000 customers were affected and 23 had payment details accessed. Virgin Atlantic says about 100 customers were affected. The BBC adds the Ryanair and Jet2 figures to about 575,000; APEXX has given no total. Ryanair's customer notice says an unauthorized third party accessed APEXX's database on or around Dec 3, 2026. How the intruder got in has not been disclosed. Names, contact details and booking references are enough to write a convincing fake message about a booking."
youtube: "https://youtu.be/hiikLxqPGU0"
tags:
  - apexx
  - ryanair
  - jet2
  - virgin-atlantic
  - airlines
  - payment-provider
  - data-breach
  - phishing
  - third-party-risk
cve: []
severity: Medium
status: confirmed by the airlines and APEXX in statements; total, fields, entry point and other affected clients not disclosed
episode: "IA-065"
pillar: Incidents and breaches
updated: 2026-12-12
draft: false
corrections:
  - date: 2026-12-12
    change: Page created for breaking Short IA-065.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against statements from Ryanair, Jet2, Virgin Atlantic and APEXX as quoted by the outlets that reported them, plus phishing guidance from government agencies. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** A security incident at APEXX, a payment company the airlines use, exposed passenger data. Ryanair says names, contact details and booking reference numbers of about 500,000 of its passengers were affected, with no payment information (sources 1, 2, 3, 7).
- **The exception:** Jet2 says about 75,000 of its customers were affected and that 23 of them had their payment details accessed. Jet2 says it has contacted all 23. Virgin Atlantic says about 100 customers were affected and that no payment information was compromised (sources 1, 4).
- **The 575,000:** this is the BBC's tally of Ryanair's and Jet2's own figures. APEXX has given no total, and Virgin Atlantic's roughly 100 is not part of it (sources 1, 4).
- **Not disclosed:** a total from APEXX, how the intruder got in, which fields make up Jet2's "limited personal data", which payment details the 23 customers lost, whether other APEXX clients were affected, and who did it. We name no attacker and do not guess (sources 1, 2, 5).
- **Do this now:** do not click links in unexpected messages about a booking. Check your booking in the airline's app or on its website, which you open yourself, and never share a full card number or security code by email, text or phone (sources 2, 3, 6, 8, 9).
- **The contrast:** the headline number sounds like one company lost 575,000 records. The record says it is two airlines' own counts added together by a news outlet, from a breach at a supplier whose own total is not published (sources 1, 4, 5).

| About 575,000 | 23 | Dec 3, 2026 |
| --- | --- | --- |
| The BBC's tally of Ryanair (about 500,000) and Jet2 (about 75,000) customers; APEXX has given no total | Jet2 customers whose payment details were accessed, per Jet2 | "On or around" date of access, per Ryanair's customer notice |

## Am I affected?

**You may be if you booked with Ryanair, Jet2 or Virgin Atlantic and your booking involved APEXX.** The airlines say they are notifying the people affected, so the airline's own message, checked by going to the airline directly, is the test (sources 1, 2, 4).

- **Ryanair passengers:** Ryanair says it is "notifying all affected customers." If you are told you are affected, expect that your name, contact details and booking reference may be known to someone else. Online changes to names, dates, times and routes are disabled for affected bookings, so those changes go through Ryanair's customer service team (sources 2, 7).
- **Jet2 customers:** Jet2 says about 75,000 customers had "limited personal data" affected, and that 23 customers had payment details accessed and have been contacted. It says it will contact affected customers directly if further action is needed. If you are one of the 23, watch your card statements closely (sources 1, 4).
- **Virgin Atlantic customers:** Virgin Atlantic says about 100 customers were affected and that Apexx processes less than 1% of its transactions (source 1).
- **Everyone else:** nothing in this story needs action beyond ordinary caution. Some headlines group other airlines' separate incidents with this one. Only the airlines named above are tied to APEXX by their own statements.

## What happened

APEXX is a payment company that routes card and other payments for businesses, and Ryanair says the incident "occurred within APEXX's systems and did not affect Ryanair's own IT systems." Ryanair's customer notices, seen by BleepingComputer, say an unauthorized third party accessed APEXX's database on or around Dec 3, 2026 (sources 2, 3).

Ryanair confirmed the breach on Friday, Dec 11, 2026. It stopped processing payments through APEXX, restricted some online booking changes, and told data protection authorities (sources 2, 3). Jet2 and Virgin Atlantic confirmed their figures to the BBC. APEXX told the BBC it had "recently identified a security incident affecting part of our systems" that was "quickly contained", and told BleepingComputer that independent security specialists confirmed it is contained (sources 1, 2).

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Dec 3, 2026 | Time of day not published. An unauthorized third party accesses APEXX's database, "on or around" this date. | Ryanair customer notices |
| Dec 11, 2026 | Time of day not published. Ryanair confirms about 500,000 passengers affected and pauses APEXX payments. | Ryanair statement |
| Dec 11, 2026, 19:46 | The Guardian publishes Ryanair's full statement. | The Guardian |
| Dec 11, 2026, 20:16 | BleepingComputer publishes the customer notice details and APEXX's statement. | BleepingComputer |
| Dec 11, 2026, 21:22 | The BBC first publishes. | BBC News |
| Dec 11, 2026 | Time of day not published. Reuters cites the Financial Times: about 75,000 Jet2 customers, 23 with payment details. | Reuters |
| Dec 12, 2026, 11:14 | The BBC article is last updated, with Jet2's and Virgin Atlantic's figures and the 575,000 tally. | BBC News |

**What people assume versus what the record says.**

- **Assumed:** 575,000 passengers' records were taken from one company, and no card numbers were involved.
- **The record:** the 575,000 is the BBC's sum of Ryanair's roughly 500,000 and Jet2's roughly 75,000. APEXX has published no count. Ryanair says no payment information was involved for its passengers, but Jet2 says payment details were accessed for 23 of its customers (sources 1, 3).

## Scope and impact

This table keeps what each company says apart from what is not known.

| Item | State | Who says so |
| --- | --- | --- |
| What went wrong | A security incident at APEXX, a third-party payment provider | APEXX, Ryanair, Jet2 |
| Ryanair passengers | About 500,000; names, contact details and booking reference numbers; no payment information | Ryanair statement |
| Jet2 customers | About 75,000; "limited personal data"; payment details accessed for 23 | Jet2 statement to the BBC |
| Virgin Atlantic customers | About 100; no payment information compromised | Virgin Atlantic via BBC |
| The 575,000 figure | The BBC's tally of the Ryanair and Jet2 figures; not an APEXX number | BBC News |
| Which fields are in Jet2's "limited personal data" | Not disclosed | Not stated |
| Which payment details the 23 lost | Not disclosed (for example, whether a full card number was included) | Not stated |
| Whether data was copied out or only accessed | Not stated; Ryanair says "affected", Reuters says "stolen" | Not stated |
| How the intruder got in | Not disclosed | Not stated |
| When APEXX found it, and how long access lasted | Not disclosed | Not stated |
| Other APEXX clients affected | No report; APEXX has not published a client list | Not stated |
| Attacker | Not named by anyone; we do not guess | Not stated |
| Regulators | Ryanair says it told data protection authorities (Ireland's Data Protection Commission, per BleepingComputer); Jet2 says it told the UK Information Commissioner's Office; no regulator statement found | The airlines |
| Independent confirmation | Reporting repeats the airlines' and APEXX's statements | Us |

## Technical breakdown

Nobody has published technical details. There is no vulnerability, no malware, no indicator of compromise and no named product. APEXX says only that the incident affected part of its systems. We do not describe a way in, because nobody has, and we will not guess.

What is useful to know is why this data matters even with no card numbers. Each item has a use for a scammer:

| Data in Ryanair's notice | Why it matters |
| --- | --- |
| Name | Lets a message address you correctly |
| Contact details | Tell the sender where to reach you, by email, text or phone |
| Booking reference number | Makes a fake "your flight has changed" message look real, because only you and the airline should know it |
| Payment details (23 Jet2 customers) | The fields are not disclosed; Jet2 has contacted all 23 |

Ryanair has also disabled online changes to names, dates, times and routes on affected bookings. That is a sign the airline worries about someone altering a reservation, which is a second risk beyond fake messages (source 2).

**No exploit details here.** This page does not describe how to exploit any flaw, and none has been disclosed.

## Detection and indicators

No indicators of compromise have been published. For passengers, the useful checks are about messages and bookings, not network traces:

- **Look at the message, then ignore the message.** Ryanair's notice warns of "unexpected communications about your booking, particularly those asking you to click on links or provide personal information, even if they appear to come from Ryanair" (source 2). A real booking reference in a message proves nothing about who sent it.
- **Check your booking yourself.** Open the airline's official app or type its website address. Compare names, dates, times and routes with what you booked (sources 2, 7).
- **Watch for pressure.** Messages about a changed flight, a refund, a payment problem or a "customer support" contact on social media are the usual lures. Which? Travel urges people to be "especially cautious" of such messages (source 6).
- **Check card statements** if you are one of the 23 Jet2 customers, or if you ever give card details to anyone who contacted you first (source 1).

> Official updates for this incident come from the airlines and from APEXX. If a message links somewhere else and asks you to log in, confirm a payment or give card details, stop and contact the airline using an address or number you already have.

## Protect yourself roadmap

### Individuals and families

1. Do not click links or open attachments in unexpected emails or texts about a booking, even if they quote your real booking reference (sources 2, 8).
2. Check your booking in the airline's official app or on its website, which you open yourself (sources 2, 7).
3. Never share a full card number or security code by email, text or phone. Ryanair says it will never ask for them that way (source 2).
4. If someone calls claiming to be the airline or "customer support," end the call and contact the airline yourself (source 6).
5. If you are a Ryanair passenger who needs to change a name, date, time or route on an affected booking, call Ryanair's customer service, because those online changes are disabled (source 2).
6. If you are one of the 23 Jet2 customers, check your card statements, and ask your card provider about a replacement card if you are unsure what was exposed (source 1).
7. Report phishing messages you receive. The UK's National Cyber Security Centre and the US Cybersecurity and Infrastructure Security Agency both explain how (sources 8, 9).

### Small business

1. Tell customers which channels you will use for booking changes and refunds, and that you will never ask for a card security code by email, text or phone.
2. Ask your payment provider what customer data it keeps about your bookings, how long it keeps it, and how fast it must tell you about an incident.
3. Do not send a payment provider more customer data than a payment needs.

### Enterprise

1. **Map what your payment provider holds:** the airlines' statements show a payment provider can hold names, contact details and booking references, not only card data. List the fields you send, and why (sources 2, 3). This is a general lesson, not a finding about APEXX's practices.
2. **Contract for speed:** agree breach-notice times and the fields the provider may store, and test the notice path.
3. **Plan the customer message:** both Ryanair and Jet2 told customers to expect fake messages. Decide your warning, your safe channels and any temporary limits on booking changes before an incident.
4. **Watch for tampering:** Ryanair's restriction on online changes shows why changes to names, dates and routes deserve extra checks after a data exposure (source 2).

### What not to panic about

- **"Everyone's card number was stolen."** Ryanair and Virgin Atlantic say no payment information was involved. Jet2 says payment details were accessed for 23 customers, and has contacted all of them (sources 1, 3).
- **"575,000 records came from one company's own count."** It is the BBC's sum of two airlines' figures (source 1).
- **"Your flight has changed, click here."** An unexpected message is not proof of anything, even when it has your booking reference (source 2).
- **"A named group did it."** Nobody has named one, and neither do we.
- **"Other companies are affected."** No outlet reports other APEXX clients affected. If that changes, we will add a dated update.

## Broader context and lessons learned

Companies hand pieces of their customers' records to suppliers, and a supplier breach can expose customer data even when the company's own systems are untouched. Ryanair and Jet2 each say the breach occurred in APEXX's systems (sources 1, 3). That is why one supplier incident shows up in several companies' notices at once.

The data here is the kind scammers use to sound legitimate. A message that quotes a real booking reference lowers the guard most people rely on. The defense is a habit, not a skill: go to the app or website yourself.

**Independent coverage.** The BBC, Reuters, BleepingComputer, the Press Association and others reported the airlines' and APEXX's own statements. We found no independent investigation, no regulator statement, no APEXX client list and no report of how the access happened. That is why this is a Short and not a long-form.

We will add a dated update if APEXX publishes a total or a notice, a regulator speaks, another affected company is confirmed, or the entry point is disclosed.

## Free tools, trainings, and runbooks

- [NCSC (UK): Phishing scams, how to spot and report them](https://www.ncsc.gov.uk/collection/phishing-scams). How to recognize and report scam emails, texts, websites and calls.
- [CISA (US): Recognize and report phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing). Plain-language checklist. The page is marked as archived content.
- [Ryanair's statement, as published by Travel Extra](https://www.travelextra.ie/apexx-confirms-data-breach-affecting-500000-ryanair-customers/). The primary text.
- [BleepingComputer: Ryanair data breach at payment provider](https://www.bleepingcomputer.com/news/security/ryanair-data-breach-at-payment-provider-impacts-500-000-passengers/). The customer notice details and APEXX's statement.

## Sources

### Cited and authoritative

1. [BBC News, "Ryanair and Jet2 hit by data breach on 575,000 passengers" (Dec 11, 2026, 21:22 UTC; updated Dec 12, 2026, 11:14 UTC)](https://www.bbc.com/news/articles/cwgkl47djn35o). Used for: the 575,000 tally, Jet2's statement (about 75,000; 23 with payment details accessed), Virgin Atlantic's about 100 and "less than 1%" of transactions, and APEXX's statement to the BBC.
2. [BleepingComputer, "Ryanair data breach at payment provider impacts 500,000 passengers" (Dec 11, 2026, 20:16 UTC)](https://www.bleepingcomputer.com/news/security/ryanair-data-breach-at-payment-provider-impacts-500-000-passengers/). Used for: Ryanair's customer notice (access "on or around December 3, 2026", the phishing warning, no full card number by email, text or phone), the restricted online booking changes, the report to Ireland's Data Protection Commission, and APEXX's statement that independent specialists confirmed containment.
3. [The Guardian (Press Association), "Ryanair data breach exposes details of half a million passengers" (Dec 11, 2026, 19:46 UTC)](https://www.theguardian.com/business/2026/dec/11/ryanair-data-breach-exposes-details-of-half-a-million-passengers). Used for: Ryanair's full statement, including that the incident occurred in APEXX's systems and did not affect its own.
4. [The Standard (Press Association), "Ryanair and Jet2 hit by data breach involving 575,000 passengers" (Dec 12, 2026, 13:56 UTC)](https://www.standard.co.uk/news/tech/ryanair-jet2-wizz-air-tony-blair-british-b1308764.html). Used for: Jet2's statement that it contacted the 23 customers and notified the Information Commissioner's Office, Virgin Atlantic's statement, and APEXX's statement that specialists are investigating scope and impact.
5. [Reuters, report on the airline data breaches (Dec 11, 2026), via The Japan News](https://japannews.yomiuri.co.jp/news-services/reuters/20261212-363830/). Used for: the Financial Times figures for Jet2, and that it was unclear who was responsible.
6. [RTE, "Data breach impacts 500k customers - Ryanair" (Dec 11, 2026)](https://www.rte.ie/news/ireland/2026/1211/1602644-ryanair-data-breach-customers/). Used for: Ryanair's statement and Which? Travel's advice to be cautious of unexpected calls, emails and "customer support" messages and to contact the company directly.
7. [Travel Extra, "APEXX data breach affects 500,000 Ryanair customers" (Dec 12, 2026, 03:09 UTC)](https://www.travelextra.ie/apexx-confirms-data-breach-affecting-500000-ryanair-customers/). Used for: Ryanair's statement as published, including the data types and "approx. 500,000".
8. [Cybersecurity and Infrastructure Security Agency (CISA), "Recognize and Report Phishing"](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing). Used for: how to spot and report phishing messages.
9. [National Cyber Security Centre (NCSC), "Phishing scams: how to spot and report them"](https://www.ncsc.gov.uk/collection/phishing-scams). Used for: what phishing is and how to report scam emails, texts and calls in the UK.

### Research and inspiration

10. [CNBC (Reuters), report on the airline data breaches (Dec 12, 2026)](https://www.cnbc.com/2026/12/12/data-breaches-hit-european-budget-airlines-including-ryanair-wizz-air.html). Reuters copy; Ryanair's statement and that APEXX was not processing Ryanair payments.
11. [The Next Web, "Apexx breach exposes 575,000 Ryanair and Jet2 passengers" (Dec 12, 2026)](https://thenextweb.com/news/apexx-breach-exposes-575000-ryanair-and-jet2-passengers-wizz-air-also-hit). Summary of the BleepingComputer and BBC details.
12. [SWARK News, "Ryanair and Jet2 say breach at payment provider Apexx exposed data of about 575,000 passengers" (Dec 12, 2026)](https://swarknews.com/p/ryanair-apexx-data-breach-500000-passengers). Notes the Financial Times report that Ryanair said passport details were not taken; not used for facts here.
13. [The Independent, "Ryanair and Jet2 hit by data breach involving 575,000 passengers" (Dec 12, 2026)](https://www.independent.co.uk/tech/ryanair-jet2-wizz-air-tony-blair-british-b3101590.html). Press Association copy; Jet2 suffered the same APEXX breach as Ryanair.
14. [LBC (Press Association), "Ryanair and Jet2 hit by data breach involving 575,000 passengers" (Dec 12, 2026)](https://www.lbc.co.uk/article/ffcf4870d6794d68a5f9bd32fd84e201-5HjdpLM_2/). Press Association copy of the Jet2 and Virgin Atlantic statements.
15. [The Resident (Press Association), report on the latest data breaches (Dec 12, 2026)](https://www.theresident.co.uk/news/national/26812872.wizz-air-jet2-gumtree-among-latest-firms-hit-data-breaches/). Press Association copy; the Financial Times reported Jet2 suffered the same breach as Ryanair.
16. [iPCRiME, "APEXX breach exposes booking data for about 500,000 Ryanair passengers" (Dec 12, 2026)](https://www.ipcrime.com/2026/12/11/apexx-breach-ryanair-jet2-passenger-bookings-december-2026/). Summary; notes that each airline's figures describe its own customers.
17. [Mainframe Times, "Ryanair says breach at payment provider APEXX exposed data of about 500,000 passengers"](https://mainframetimes.com/ryanair-says-breach-at-payment-provider-apexx-exposed-data-of-about-500-000-passengers/). Summary of BleepingComputer; cause and method not disclosed.
18. [BreachNews, "Ryanair Confirms APEXX Breach Hit 500,000 Passengers" (Dec 11, 2026)](https://breachnews.com/breaches/ryanair-apexx-data-breach-500000-passengers/). Summary; the "on or around December 3" date from the customer notices.
19. [Pacific Technology Group, "Your Payment Processor Just Handed Attackers Half a Million Customer Records" (Dec 12, 2026)](https://www.pacific.london/insights/apexx-ryanair-payment-processor-breach-gdpr-article-28-supply-chain-data-governance-ico-notification-uk-mid-market). Commentary on supplier data governance; opinion, not a factual source.
20. [APEXX Global, press and media page](https://apexx.global/press-and-media/). Checked Dec 12, 2026, about 14:15 UTC; no statement about this incident was listed.
21. [Channel NewsAsia (Reuters), "Ryanair passenger data exposed in third-party payment provider breach" (Dec 12, 2026)](https://www.channelnewsasia.com/business/ryanair-passenger-data-exposed-in-third-party-payment-provider-breach-6711231). Reuters copy.
22. [Dosy Diary, "Apexx Global breach hits Ryanair and Jet2 customers" (Dec 12, 2026)](https://dosydiary.com/story/apexx-global-breach-hits-ryanair-and-jet2-customers-fbd451). Short summary of the Press Association story.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 12, 2026 | Page created for breaking Short IA-065. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-065. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with APEXX, Ryanair, Jet2, Virgin Atlantic, the BBC or any organization named here. Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
