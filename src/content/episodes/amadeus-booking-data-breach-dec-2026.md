---
title: "Japan's airport outage wasn't a cyberattack. The bigger story is a three-year booking breach"
date: 2026-12-10
slug: amadeus-booking-data-breach-dec-2026
summary: "Amadeus, which runs reservations and check-in for hundreds of airlines, told carriers in October 2026 that an unauthorized party had read booking data in its systems, with traces of access from Aug 10, 2023 to Sep 23, 2026. Japan Airlines, ANA, Cathay Pacific and Finnair confirmed counts in their own notices; SAS, Norwegian and Widerøe, Thai Airways and Singapore Airlines figures are reported from their filings. Amadeus has not published a total. The Dec 9, 2026 outage that canceled flights in Japan is a separate event: Amadeus and JAL say it was a configuration change, not a cyberattack, and no source links the two."
youtube: "https://youtu.be/j1Wn8F8jfRE"
tags:
  - data-breach
  - third-party-risk
  - airlines
  - travel
  - amadeus
  - phishing
  - supply-chain
cve: []
severity: High
status: access closed Sep 23, 2026; disclosures continuing; no total published
episode: "IA-048"
pillar: Breaches and incidents
updated: 2026-12-11
draft: false
corrections:
  - date: 2026-12-10
    change: Page created for long-form episode IA-048.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against airline notices, a national security authority's alert, the supplier's own statements, and independent reporting. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** Amadeus, a Spanish company whose passenger systems hundreds of airlines rent, told carriers from Oct 20, 2026 that an unauthorized party had accessed reservation data in its systems. Japan Airlines puts the traces of access between Aug 10, 2023 and Sep 23, 2026 (source 1). Norway's national security authority says the intruder had access "for at least three years" (source 6).
- **How:** Cathay Pacific says Amadeus told it the party used "login credentials assigned to its system account" (source 3). Amadeus describes a vulnerability in "a travel booking display environment" (source 4). Whether those are the same issue has not been confirmed.
- **Who:** at least 13 airlines are confirmed or reported affected. Four have published counts in their own notices; others were reported from filings to regulators or from regulator data cited by news outlets. Caribbean Airlines also confirmed on Nov 15, 2026 that it was affected (source 23). Amadeus has not given a total (source 4).
- **Status:** Amadeus says the access is closed and it added monitoring. No card numbers or passwords were involved, the airlines say. No attacker has been named, and we do not guess.
- **Do this now:** treat any message about a past or future booking with suspicion, even when it quotes real details; go to the airline's site or app yourself; use any new booking reference your airline issues.
- **The contrast:** what people assume, the Dec 9 outage in Japan was a hack; what the record says, the outage was a configuration change by the company's own account, and the real exposure is a separate breach disclosed weeks earlier.

| 13+ airlines | 3+ years | 0 totals |
| --- | --- | --- |
| Confirmed or reported affected (airline notices, news reports) | Window of access traces, Aug 2023 to Sep 2026 (JAL, NSM) | Overall count published by Amadeus |

## Am I affected?

You may be affected if all of these are true:

- You booked or flew with an airline that uses Amadeus for reservations or check-in between Aug 10, 2023 and Sep 23, 2026.
- That airline is on the list in Scope and impact below, or it has emailed you about the Amadeus incident.

Most affected records hold a name, a booking reference, a flight, a date and a cabin class. A smaller group also had contact details, passport numbers, nationality and frequent flyer numbers in the accessed records (sources 1, 2, 8).

You are not affected by the breach just because your flight was disrupted on Dec 9, 2026. That outage is a separate event. If an airline has not contacted you, that does not prove you are clear: several airlines are still counting, and SAS told its regulator it does not plan to contact travelers individually (source 9).

## What happened

The short version: one supplier sits under hundreds of airlines. For about three years, someone used a system login at that supplier to read booking records. The supplier found it in September 2026 and the airlines told customers from late October.

On Sep 21, 2026, Amadeus became aware of a potential vulnerability that "affected a display environment for travel bookings," it told heise online (source 5). Norway's national security authority says the vulnerability was closed on Sep 23, 2026 (source 6). Amadeus posted a short statement on its website on Oct 1, 2026 that named no airlines and gave no numbers (sources 4, 21).

The airline notices came weeks later. Korean Air and Asiana were told on Oct 20 and disclosed on Oct 23 (source 12). Japan Airlines was told on Oct 23 (source 1). Cathay Pacific was told on Oct 28 (source 3). European carriers followed in November (sources 7, 9, 10).

Korean outlets added a detail on Nov 11, 2026. News1, citing data that Korea's privacy commission gave a lawmaker's office, reports that Amadeus blocked the account used for the access on Sep 23 but told Korean Air only on Oct 20, 27 days later, and that Korean Air told customers on Oct 23. Korean Air said it asked Amadeus why the notice took so long and had no reply when the story ran (source 22). We have not seen Amadeus answer that.

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Aug 10, 2023 | Time of day not published. Earliest trace of outside access to JAL booking records. | Japan Airlines |
| Sep 21, 2026 | Time of day not published. Amadeus becomes aware of a potential vulnerability in a booking display environment. | Amadeus, via heise |
| Sep 23, 2026 | Time of day not published. Vulnerability closed; last trace of access in JAL's notice. | NSM; Japan Airlines |
| Oct 1, 2026 | Time of day not published. Amadeus posts a short statement on a booking display vulnerability. | BleepingComputer |
| Oct 13, 2026 | Time of day not published. heise reports the booking display vulnerability. | heise online |
| Oct 20, 2026, 13:44 | Amadeus notifies Korean Air; Asiana is notified five minutes later. | Travel Market News, from airline notices |
| Oct 23, 2026 | Time of day not published. Korean Air and Asiana disclose; Amadeus notifies Japan Airlines. | TravelMole; Japan Airlines |
| Oct 28, 2026 | Time of day not published. JAL publishes about 92,000 customers; Amadeus notifies Cathay Pacific. | Japan Airlines; Cathay Pacific |
| Oct 30, 2026 | Time of day not published. Cathay Pacific (about 53,000 bookings) and ANA (about 37,800) publish notices. | Cathay Pacific; ANA |
| Nov 3, 2026 | Time of day not published. Singapore Airlines says about 46,000 booking records were accessed. | CNA |
| Nov 6, 2026 | Time of day not published. Norway's NSM warns the intruder had access for at least three years. | NSM |
| Nov 9, 2026 | Time of day not published. Finnair (about 116,000 reservations) and SAS (350,164 travelers) disclose. | Finnair; SVT via Nordisk Post |
| Nov 11, 2026 | Time of day not published. News1 reports about 106,000 Korean Air records, from regulator data, not from the airline. | News1 |
| Nov 12, 2026 | Time of day not published. Norwegian and Widerøe report 144,249 passengers to Norway's regulator. | NRK |
| Nov 15, 2026 | Time of day not published. Caribbean Airlines says it was told of unauthorized access to its bookings. | Caribbean Airlines |
| Dec 9, 2026, 03:30 | Separate event: an Amadeus outage hits check-in and boarding at JAL in Japan. | Japan Airlines; Jiji |
| Dec 9, 2026, 07:15 | JAL systems restored; JAL has canceled 116 flights affecting 14,154 passengers. | Jiji via The Japan Times |

### The Dec 9 outage is a separate event

On Dec 9, 2026, check-in, baggage and boarding systems failed for about four hours at more than 50 airports in Japan. JAL canceled 116 domestic flights and ANA canceled two (sources 13, 14). Hong Kong's airport switched to manual check-in for several airlines until about 05:45 UTC (source 19). Korean Air and Asiana reported delays of up to 45 minutes on about 13 flights (source 20).

Amadeus said its monitoring "discovered an issue relating to an infrastructure configuration change" and that "It is not a cyber incident or security breach" (source 15). JAL confirmed the outage "was not caused by a cyberattack" (source 16). Trade press covering the outage say there is "no evidence linking the two incidents" (source 17) and "no indication the two incidents are linked" (source 18). We found no credible claim that the outage was an attack.

## Scope and impact

The figures below cannot be added into one total. Airlines count in different units: customers, bookings, reservations, travelers or records. "Confirmed" means the airline's own published notice. "Reported" means a news outlet citing the airline's statement or regulatory filing.

| Airline | Figure | Unit | Extra data for a subset | Status |
| --- | --- | --- | --- | --- |
| Japan Airlines and Japan Transocean Air | ~92,000 | customers | ~2,000 with passport, contact, nationality, frequent flyer | Confirmed (source 1) |
| ANA | ~37,800 | customers | ~1,700 with passport and contact data | Confirmed (source 2) |
| Cathay Pacific | ~53,000 | bookings | Contacts, travel document or frequent flyer number for a subset | Confirmed (source 3) |
| Finnair | ~116,000 (~750 opened) | reservations | Not stated | Confirmed (source 7) |
| Singapore Airlines | ~46,000 | booking records | ~620 with contact and travel document details | Reported (source 8) |
| SAS | 350,164 | travelers | None identified so far, per SAS | Reported (source 9) |
| Norwegian and Widerøe | 144,249 | passengers | Not stated | Reported (source 10) |
| Thai Airways | 60,529 | records | 376 with passport and contact data | Reported (source 12) |
| Korean Air | ~106,000 (106,661) | booking records (PNR) | Not stated | Reported by News1 from privacy commission data given to a lawmaker's office, not a Korean Air figure (source 22) |
| Asiana, Malaysia Airlines | No figure | | Booking references (Korean carriers) | Reported affected (sources 8, 12) |
| Caribbean Airlines | No figure | | Not stated | Confirmed affected, in its own statement (source 23) |

The airline notices and filings in the table add up to more than 800,000 in mixed units, before the reported Korean Air figure. Treat that as a floor, not a total. Qantas has said it is working with Amadeus to establish the impact, which is not a confirmation that its records were accessed.

What was not involved, according to the airlines and Amadeus: payment card numbers, bank details and account passwords (sources 1, 2, 4, 7). Singapore Airlines says no bookings were changed (source 8).

## Technical breakdown

A passenger service system holds an airline's reservations, ticketing and check-in. Many airlines rent theirs from a supplier instead of running their own. That makes the supplier a single place where many airlines' passenger records live. Each airline in this incident says its own systems were not breached (sources 3, 4, 7, 8).

Three descriptions of the way in have been published. They are not necessarily in conflict, and no source has said they are the same thing:

- **Amadeus:** "Certain booking-display data was accessible through the vulnerability" in "a travel booking display environment" (source 4).
- **Cathay Pacific and ANA:** an unauthorized party used "login credentials assigned to its system account," and those credentials have since been revoked and passwords reset (sources 2, 3).
- **SVT, as reported by Nordisk Post:** compromised system credentials were used to run automated searches (source 9).

heise reported in October that a diagnostic endpoint of a web application was reachable without authentication and exposed a memory dump containing credentials (source 5). That is heise's own finding. Amadeus has not confirmed it as the cause, so we report it as heise's account only.

| Question | What is known | Who says so |
| --- | --- | --- |
| How long | Traces from Aug 10, 2023 to Sep 23, 2026; at least three years | JAL; NSM |
| How | System-account credentials; a booking display vulnerability | Cathay Pacific, ANA; Amadeus |
| Who | Not named | No source |
| Ransomware | "no indications" | Amadeus |
| Total affected | Not published | Amadeus declined to say |

## Detection and indicators

There are no published technical indicators for this incident. For travelers and companies, the realistic sign is a message that uses real booking details.

- Emails, texts or calls about a "schedule change," "refund," "rebooking fee" or "passport check" that quote your real name, flight or booking reference.
- Requests to confirm passport or payment details through a link.
- Messages that arrive after your airline told you about the Amadeus incident, or that mention it.
- For organizations: travel agency or booking tool logins used from unexpected places, and staff reporting targeted messages about their trips.

> **Where to report.** Report airline-themed phishing to the airline through its official site, and in the US to the FTC at ReportFraud.ftc.gov. In the EU, Amadeus is the data controller for this service and has notified a data protection authority, Finnair says; questions can go to Amadeus at dataprotection@amadeus.com (source 7).

## Protect yourself roadmap

### Individuals and families

- Treat any booking message as suspect, even if it quotes real details. Do not click. Open the airline's site or app yourself.
- If your airline issued a new booking reference, use it and discard the old one (sources 7, 8).
- If you were told your passport number was in the accessed records, watch for identity fraud and follow your passport authority's guidance on misuse. Replacing a passport is a personal decision; no source in this incident recommends it as a default.
- Turn on two-factor sign-in for your airline and frequent flyer accounts. No passwords were reported taken, but it costs little.

### Small business

- If staff book through a travel agency, ask the agency whether your bookings were in scope.
- Change logins for your travel agency or booking tool, as Norway's security authority recommends (source 6).
- Warn staff that fake messages may quote real trips.

### Enterprise

- Follow NSM's steps: assess the security risk of future trips booked before Sep 23, 2026, change travel-agency logins, and run your own risk assessment for sensitive travelers (source 6).
- Check whether the breach triggers your own notification duties as a controller of employee travel data.
- For suppliers that hold your customers' records, ask which system accounts can read that data, how a leaked credential would be detected, and how fast you would be told.

### What not to panic about

- Card numbers and passwords were not involved, the airlines and Amadeus say.
- The Dec 9 outage was not a cyberattack, by Amadeus's and JAL's own statements, and nobody links it to the breach.
- Most records hold basic booking details. Passport data is limited to a smaller group, and those people are being contacted by most airlines.

## Broader context and lessons learned

The two Amadeus stories in this episode have one thing in common: concentration. Hundreds of airlines run on the same supplier, more than 400 according to the company's website (source 13). When it slips, flights stop across a country. When its access leaks, passengers at many airlines are exposed at once.

Supplier outages in travel are not new. In December 2025, an Amadeus booking failure stopped JAL and ANA reservations for about five hours (source 14). In February 2026, Amadeus-owned Navitaire blamed a planned maintenance change for an outage that hit Indian airlines. In September 2025, ransomware at Collins Aerospace disrupted check-in at major European airports. Those were different causes, and we do not connect them to this breach.

The lesson for any organization is the one the airlines learned here: your own systems can be clean and your customers' data can still leak through a supplier. A system account with a password and no second factor, reading quietly for years, is hard to spot unless someone watches for unusual reads.

## Free tools, trainings, and runbooks

- [CISA, Recognize and report phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing). Plain-language checklist.
- [Have I Been Pwned](https://haveibeenpwned.com/). Checks whether an email address appears in known breaches; booking-only data may not show up.
- [IdentityTheft.gov](https://www.identitytheft.gov/). US recovery steps if your identity documents are misused.
- [NCSC (UK), Phishing guidance](https://www.ncsc.gov.uk/guidance/phishing). Guidance for organizations and staff.
- [FTC, ReportFraud](https://reportfraud.ftc.gov/). Where US consumers report airline-themed scams.
- [CISA, Cross-Sector Cybersecurity Performance Goals](https://www.cisa.gov/cross-sector-cybersecurity-performance-goals). Baseline controls, including supplier and account hygiene.

## Sources

### Cited and authoritative

1. [Japan Airlines, "Regarding Unauthorized Access to Amadeus Passenger Service System and Our Response" (Oct 28, 2026)](https://www.jal.co.jp/en-jp/news/general/2026/other/261028.html). Used for: notification date, access window, about 92,000 customers, data categories, no cards or passwords.
2. [All Nippon Airways, "Regarding Unauthorized Access to Passenger Service System Provided by Amadeus" (Oct 30, 2026)](https://www.ana.co.jp/en/jp/special-notice/001613.html?p1=amc&p2=en&p3=global). Used for: about 37,800 customers, the subset with passport data, revoked credentials.
3. [Cathay Pacific, "Personal data security incident involving a third-party service provider" (Oct 30, 2026)](https://www.cathaypacific.com/cx/en_US/latest-news/security-and-operational-changes/personal-data-security.html). Used for: "login credentials assigned to its system account," notification on Oct 28, about 53,000 bookings, password reset.
4. [The Record from Recorded Future News, "More Asian airlines announce data breaches after attack on Spanish IT provider Amadeus" (Nov 4, 2026)](https://therecord.media/asian-airlines-announce-data-breach-it-provider-incident). Used for: Amadeus's statement word for word and its refusal to give a total.
5. [heise online, "Security vulnerability in flight booking system" (Oct 13, 2026)](https://www.heise.de/en/news/Security-vulnerability-in-flight-booking-system-11485328.html). Used for: Amadeus's Sep 21 awareness date and heise's own memory-dump finding.
6. [Norwegian National Security Authority (NSM), "Reiseopplysninger kompromittert hos spansk leverandør" (Nov 6, 2026, Norwegian)](https://nsm.no/aktuelt/reiseopplysninger-kompromittert-hos-spansk-leverandor). Used for: access for at least three years, closure on Sep 23, 2026, data categories, steps for organizations.
7. [Finnair, "Finnair customer data included in global Amadeus data breach" (Nov 9, 2026)](https://news.cision.com/finnair/r/finnair-customer-data-included-in-global-amadeus-data-breach,c4422111). Used for: about 116,000 reservations, about 750 opened, Amadeus as data controller.
8. [CNA, "About 46,000 SIA booking records accessed in data breach involving travel tech company Amadeus" (Nov 3, 2026)](https://www.channelnewsasia.com/singapore/sia-singapore-airlines-amadeus-data-breach-booking-records-6517151). Used for: Singapore Airlines' figures and its reissued booking references.
9. [Nordisk Post, "SAS data breach at Amadeus affects 350,000 travellers" (Nov 9, 2026)](https://www.nordiskpost.com/2026/11/09/sas-data-breach-amadeus-350000-travellers/). Used for: 350,164 SAS travelers, automated searches, SAS not notifying individually.
10. [NRK, "Over 144.000 Norwegian og Widerøe-passasjerer rammet av datainnbrudd" (Nov 12, 2026, Norwegian)](https://www.nrk.no/artikkel/over-144000-norwegian-og-wideroe-passasjerer-rammet-av-datainnbrudd-1532879). Used for: 144,249 Norwegian and Widerøe passengers.
11. [NRK, "Personalia fra nordmenns flyreiser de siste tre årene på avveier" (Nov 6, 2026, Norwegian)](https://www.nrk.no/tromsogfinnmark/personalia-fra-nordmenns-flyreiser-de-siste-tre-arene-pa-avveier--berg-hansen-og-norwegian-bekrefter-1.18075424). Used for: the Norwegian data protection authority's warning about fraud and identity theft.
12. [TravelMole, "Amadeus data breach spreads as airlines reveal passenger exposure" (Nov 11, 2026)](https://travelmole.com/news/amadeus-data-breach-airlines). Used for: Korean Air and Asiana dates, Malaysia Airlines, Thai Airways figures, no total from Amadeus.
13. [BBC News, "Flights cancelled across Japan after outage hits travel software firm Amadeus" (Dec 9, 2026)](https://www.bbc.com/news/articles/cqkg5p9w8970o). Used for: outage scope and the 400+ airlines figure.
14. [The Japan Times (Jiji), "Flight disruptions affecting thousands ease as check-in systems restored" (Dec 10, 2026)](https://www.japantimes.co.jp/news/2026/12/10/japan/flight-disruptions-ease/). Used for: outage times, JAL and ANA cancellations, the December 2025 Amadeus failure.
15. [Travel Weekly, "Amadeus 'fully recovered' after system issue disrupts Japan flights" (Dec 9, 2026)](https://travelweekly.co.uk/news/amadeus-fully-recovered-after-system-issue-disrupts-japan-flights). Used for: Amadeus's outage statement word for word.
16. [Japan Airlines, "Notice: Impact on Japan Domestic Flights due to System Outage" (Dec 10, 2026)](https://www.jal.co.jp/en-jp/news/general/2026/other/261209.html). Used for: JAL's statement that the outage was not caused by a cyberattack.
17. [Aerospace Global News, "Thousands of passengers affected as Amadeus suffers fresh IT problems" (Dec 9, 2026)](https://aerospaceglobalnews.com/news/japan-flight-disruption-amadeus-software-outage/). Used for: "There is no evidence linking the two incidents."
18. [IT Pro, "Amadeus outage: What we know so far as hundreds of flights cancelled across Japan" (Dec 9, 2026)](https://www.itpro.com/cyber-resilience/hundreds-of-flights-cancelled-across-japan-as-amadeus-outage-hits-airlines). Used for: "no indication the two incidents are linked."
19. [Anadolu Agency, "System disruptions hit airline operations in Japan, Hong Kong, Egypt" (Dec 9, 2026)](https://aa.com.tr/en/asia-pacific/system-disruptions-hit-airline-operations-in-japan-hong-kong-egypt/4152796). Used for: Hong Kong manual check-in and the EgyptAir warning.
20. [Newspim, "Korean Air, Asiana Face Ticketing Disruptions in Reservation System Outage" (Dec 9, 2026)](https://global.newspim.com/news/view/20261209001258). Used for: Korean Air and Asiana delays during the outage.
21. [BleepingComputer, "Japan Airlines suffers third-party data breach exposing passenger info" (Oct 29, 2026)](https://www.bleepingcomputer.com/news/security/japan-airlines-suffers-third-party-data-breach-exposing-passenger-info/). Used for: Amadeus's website statement dated Oct 1, 2026, and Amadeus not answering questions on scope.
22. [News1, "[Exclusive] Korean Air partner told it 27 days after blocking the hack; 107,000 records leaked" (Nov 11, 2026, Korean, translated)](https://www.news1.kr/industry/general-industry/6350193). Used for: 106,661 Korean Air booking records (PNR) from privacy commission data given to a lawmaker's office, the Sep 23 account block, the Oct 20 notice to Korean Air and the Oct 23 customer notice.
23. [Newsource Guyana, "Caribbean Airlines confirms passenger reservations data breach, says payment card details unaffected" (Nov 15, 2026)](https://www.newsource.gy/caribbean-airlines-confirms-passenger-reservations-data-breach-says-payment-card-details-unaffected/). Used for: Caribbean Airlines' own statement that Amadeus told it an unauthorized party exploited a vulnerability to access booking and reservation information, with preliminary data showing no payment card data.

### Research and inspiration

- [Financial News (News1 syndication), Korean Air partner told it 27 days after blocking the hack (Nov 11, 2026, Korean)](https://www.fnnews.com/news/202611111102487652). Same report as source 22, reachable without the News1 block.
- [South China Morning Post, Amadeus blames system glitch for Cathay check-in disruption (Dec 9, 2026)](https://www.scmp.com/news/hong-kong/hong-kong-economy/article/3377394/cathay-pacific-self-check-system-fails-hong-kong-and-narita-airports). Hong Kong angle.
- [CNA, Airline system problems disrupt flights at Japan, Hong Kong airports (Dec 9, 2026)](https://www.channelnewsasia.com/asia/japan-hong-kong-airports-flights-delay-cancellations-system-malfunction-6649331). Ministry statements.
- [The Independent, operations largely back to normal (Dec 10, 2026)](https://www.independent.co.uk/travel/news-and-advice/japan-flights-amadeus-jal-ana-haneda-narita-b3100089.html). Next-day status.
- [Aviation Week, Amadeus outage across Asia (Dec 10, 2026)](https://aviationweek.com/air-transport/airports-networks/amadeus-system-outage-disrupts-airline-operations-across-asia). Duration.
- [PhocusWire, Amadeus data breach affects multiple airline partners (Nov 2, 2026)](https://www.phocuswire.com/news/online/amadeus-data-breach-affects-multiple-airline-partners). Early roundup.
- [Primary Wire, Malaysia Airlines joins carriers hit by Amadeus flaw (Nov 1, 2026)](https://theprimarywire.com/articles/malaysia-airlines-joins-carriers-hit-by-amadeus-flaw-that-exposed-bookings-for-three-years). Malaysia Airlines disclosure.
- [Data Governance Signal, Norway's regulator receives Amadeus notifications (Nov 9, 2026)](https://datagovernancesignal.com/news/norway-s-datatilsynet-receives-breach-notifications-over-amadeus-trave/). Regulator framing.
- [Brandefense, What JAL, Cathay Pacific and Asiana each say](https://brandefense.io/security-news/amadeus-data-breach-airline-notices-compared/). Notice comparison.
- [Travel Market News, airline-by-airline table (Nov 1 to 20, 2026)](https://travelmarketnews.com/amadeus-breach-jal-cathay-ana-malaysia-airlines-october-2026). Running tally and notification times.
- [Black Flag Advisory, Third parties strike again (Nov 3, 2026)](https://www.blackflagadvisory.com.au/intelligence/third-parties-strike-again-amadeus/). Supplier-risk analysis.
- [AP, System failures delay or cancel 100+ flights in Japan (Dec 9, 2026)](https://apnews.com/article/japan-aviation-system-error-airport-9284a8caf85bbdf47427096e3ca8f083). Wire coverage.
- [Nikkei, ANA and JAL booking outage tied to Amadeus (Dec 23, 2025, Japanese)](https://www.nikkei.com/article/DGXZQOUC2321L0T21C25A2000000/). The 2025 outage.
- [Aviation Business News, Navitaire planned-maintenance outage (Feb 20, 2026)](https://www.aviationbusinessnews.com/industry-news/planned-maintenance-issue-caused-navitaire-outage). Another supplier change gone wrong.
- [Reuters, EU agency confirms ransomware behind airport disruptions (Sep 22, 2025)](https://www.reuters.com/business/aerospace-defense/eu-agency-says-third-party-ransomware-behind-airport-disruptions-2025-09-22/). The Collins Aerospace incident.
- [Nikkei, JAL reservation data accessed (Oct 28, 2026, Japanese)](https://www.nikkei.com/article/DGXZQOUC288G50Y6A021C2000000/). JAL's move to the shared system in 2017.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 10, 2026 | Page created for long-form episode IA-048. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-048. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with Amadeus, any airline, or any agency named here.

Times on this page are UTC only. Sources were checked on Dec 10, 2026. Translations from Norwegian and Japanese are ours. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or attack guidance.
