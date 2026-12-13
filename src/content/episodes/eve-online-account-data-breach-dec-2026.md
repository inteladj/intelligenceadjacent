---
title: "EVE Online breach: passwords and payments weren't taken, but characters can be linked to you"
date: 2026-12-12
slug: eve-online-account-data-breach-dec-2026
summary: "Fenris Creations, formerly CCP Games and the maker of EVE Online and EVE Vanguard, says a third party took an internal credential for its login service from one of its websites on Dec 5, 2026 and used it to collect account information at scale. For most accounts the data was email addresses, account usernames and character names; for some, mostly accounts created before June 2019, it also included full name and date of birth. Passwords and payment information were not involved, and Fenris has found no evidence of any account takeover. Fenris has not said how many accounts were affected, who did it, or whether any demand was made."
youtube: "https://youtu.be/ZPL46rQUhBk"
tags:
  - eve-online
  - fenris-creations
  - ccp-games
  - data-breach
  - gaming
  - phishing
cve: []
severity: Medium
status: confirmed by Fenris Creations; the number of accounts, the attacker and any demand are not disclosed
episode: "IA-068"
pillar: Incidents and breaches
updated: 2026-12-12
draft: false
corrections:
  - date: 2026-12-12
    change: Page created for breaking Short IA-068.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against Fenris Creations' own security notice and FAQ, BleepingComputer's report, and the other outlets that covered it. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** Fenris Creations says that on Dec 5, 2026 a third party obtained an internal credential for its login service from one of its websites and used it to collect account information "at scale" (sources 1, 3).
- **What was taken:** for most accounts, email addresses, account usernames and character names. For some accounts, mostly those created before June 2019, full name and date of birth too (source 1).
- **What was not:** passwords, payment information, and access to characters, assets or ISK, the in-game currency. Fenris has found no evidence of any account being taken over (sources 1, 2).
- **Why it matters:** the data was taken together, so it ties characters to each other and to an email address, and for some accounts to a real name. That sets up convincing phishing (sources 1, 3).
- **Not disclosed:** how many accounts, who did it, how the credential was exposed, and whether any demand was made. Nobody has claimed it, and we do not guess (sources 1, 3, 6).
- **Do this now:** turn on two-factor login for your EVE account and your email, change any password you reuse, and never click login links in emails. Go to eveonline.com or open the launcher yourself (source 1).
- **The contrast:** it is natural to think "no passwords were taken, so I'm fine." Passwords are safe here, but names and email links are what a phisher needs to look convincing (sources 1, 3).

| 4 days | 2 tiers | 3 unknowns |
| --- | --- | --- |
| From the credential being taken (Dec 5) to being found and replaced (Dec 9) | Email, username and characters for most accounts; real name and date of birth for some | Account count, attacker, any demand |

## Am I affected?

**You may be if you ever had an EVE Online or EVE Vanguard account.** EVE Vanguard uses the same EVE account, so the same data may be involved (sources 1, 2).

- **Check your inbox and spam folder:** Fenris says it is emailing every affected player. The email will not contain login links or ask for information. Messages come from no-reply@notice.ccpgames.com, and delivery can take time (sources 1, 2).
- **You opted out of marketing email:** you will still be notified if your account was affected (source 2).
- **You registered through Steam:** Fenris says it receives no personal information from Steam. What is affected is the EVE account data, such as the email address you added later (source 2).
- **Your account is old:** accounts created before June 2019 are the ones most likely to include a full name and date of birth (source 1).
- **You think a link to a character could hurt you:** if you keep alternate characters separate from each other or from your real identity, Fenris says to assume those links are now known (source 1).

## What happened

Fenris Creations, the Icelandic studio formerly known as CCP Games, published a security notice on Dec 11, 2026. It says a third party obtained an internal credential for its login service from one of its websites on Dec 5, and used it to collect account information at scale. It found the incident on Dec 9, closed the vulnerability and replaced the credential across its systems the same day (sources 1, 5).

The notice says the information was taken together, so it links characters to each other and to the account and email address they belong to. For some accounts it also links them to the real name of the person behind them (source 1). BleepingComputer reported on Dec 12 that this matters because EVE is a game of secrecy: players run hidden alternate characters, called alts, to spy, trade and scout, and many want those links kept private (source 3).

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Dec 5, 2026 | Time of day not published. A third party takes an internal credential and starts collecting account data. | Fenris Creations |
| Dec 9, 2026 | Time of day not published. Fenris finds the incident, closes the hole and replaces the credential. | Fenris Creations |
| Dec 11, 2026 | Time of day not published. Fenris publishes its security notice and starts emailing affected players. | Fenris Creations |
| Dec 11, 2026, 19:15 | The Verge reports the notice. | The Verge |
| Dec 12, 2026 | Time of day not published. A Fenris developer opens the FAQ thread on the EVE forums. | EVE Online Forums |
| Dec 12, 2026, 17:50 | BleepingComputer reports that the breach links characters to real-world identities. | BleepingComputer |
| Dec 12, 2026, 17:51 | BleepingComputer posts the article on X. | BleepingComputer |

**What people assume versus what the record says.**

- **Assumed:** a breach that took no passwords and no payment data is a minor one.
- **The record:** Fenris says passwords and payments were not involved, but the stolen names, emails and character links are exactly what a phisher or a harasser needs. Fenris itself says the main risks are characters being linked to you and phishing that uses your real name or character names (sources 1, 3).

## Scope and impact

This table keeps what Fenris says apart from what is not known.

| Item | State | Who says so |
| --- | --- | --- |
| Email addresses, usernames, character names | Taken for most accounts | Fenris Creations |
| Full name and date of birth | Taken for some accounts, mostly created before June 2019 | Fenris Creations |
| Passwords | Not involved | Fenris Creations |
| Payment and billing information | Not involved | Fenris Creations |
| Characters, assets and ISK | Not accessed; no evidence of any account takeover | Fenris Creations |
| EVE Vanguard | Possibly affected, because it uses the EVE account | Fenris Creations |
| Data published | No evidence it has been published, as of Dec 12, 2026 | Fenris Creations, BleepingComputer |
| Regulator | Fenris says it has started notifying the Icelandic Data Protection Authority | Fenris Creations |
| Number of accounts | Not disclosed | Fenris Creations, BleepingComputer |
| How the credential was exposed | Not disclosed; only "from one of our websites" | Fenris Creations |
| Attacker | Not named; no claim of responsibility found. Fenris says "a third party" | Fenris Creations |
| Extortion demand | Not disclosed. BleepingComputer says it is unclear whether the actor contacted Fenris | BleepingComputer |

## Technical breakdown

Little technical detail is public, and we will not guess at it. What Fenris says:

- **The credential:** an "internal credential for our login service", reachable from one of its websites. A credential like this works like a key that lets one program talk to another without a person typing a password.
- **The use:** the third party used it to collect account information "at scale". Fenris does not describe the method.
- **The fix:** the vulnerability was closed and the credential replaced across its systems on Dec 9, along with extra protections on the affected services and blocks on the accounts and network addresses involved (source 1).

| Item | Detail |
| --- | --- |
| Entry point | An internal login-service credential found on a Fenris website; which site is not disclosed |
| Window | Dec 5 to Dec 9, 2026 (found and fixed Dec 9) |
| Method of collection | "At scale"; no further detail |
| Indicators of compromise | None published |

**No exploit details here.** This page does not say how to find or use such a credential.

## Detection and indicators

There are no indicators to scan for. The useful checks are about your own accounts and inbox:

- **Look for the notification email** from the address Fenris named, and check that it has no login links (sources 1, 2).
- **Treat any message that uses your real name, email or character names** as suspicious, in email, in game mail, on Discord or anywhere else. Knowing who you are does not mean someone works for Fenris (source 1).
- **Check whether your email shows up in other breaches** with a free lookup such as Have I Been Pwned, because attackers try passwords leaked elsewhere (source 1).

> Fenris says it will never ask for your password, authenticator codes or payment details by email, in-game mail, Discord or chat. If a message asks, it is a scam (source 1).

## Protect yourself roadmap

### Individuals and families

1. Turn on two-factor authentication for your EVE account and for your email. Fenris notes that many compromised EVE accounts start with a compromised email (source 1).
2. If you used your EVE password on any other site, change it. Your EVE password was not exposed, but attackers know which emails have EVE accounts and may try passwords from other breaches (source 1).
3. Do not click login links in emails or messages. Go to eveonline.com or open the launcher yourself (source 1).
4. If your date of birth was part of the data and another service uses it as a security question, use a different answer or another method (source 1).
5. If someone harasses, threatens or exposes you using this data, contact EVE Customer Support (source 1).

### Small business

1. **Communities and guilds:** share Fenris' warning with your members, including former members, as Fenris itself asks (source 1).
2. **Content creators and community managers:** expect scam messages that use real names and character names, and tell your audience how you will and will not contact them.
3. **Anyone who stores birth dates or full names:** ask whether you still need them. Data you no longer hold cannot be stolen.

### Enterprise

1. **Keep internal credentials out of public-facing sites:** review where service-to-service credentials live, and keep them out of code, pages and files that a public website can serve.
2. **Rotate and scope:** give each credential the least access it needs, rotate it on a schedule and after any exposure, and alert on bulk reads from identity services.
3. **Minimize and expire data:** Fenris has not said why it still held full names and dates of birth for older accounts, and players asked on its forum. Set retention limits so old fields are deleted when they stop being needed.
4. **Plan the notification:** Fenris emailed affected players with no login links, told them what to do, and said it had started notifying its regulator. Have those steps ready before you need them.

### What not to panic about

- **"My EVE password was stolen."** Fenris says passwords were not involved (source 1).
- **"My ISK and ships are gone."** Fenris says it found no evidence anyone accessed characters, assets or ISK (source 1).
- **"My real name is now public."** Fenris says it found no evidence the data has been published. For most accounts, no real name was taken at all (sources 1, 3).
- **"Changing my character name fixes it."** It does not: a character keeps the same ID, so the data would still point to it (source 2).
- **"I know who did this."** Nobody has said, and we do not guess.

## Broader context and lessons learned

This breach shows that the damage from a data theft is not always in the most sensitive field. Emails, usernames and character names look harmless one by one. Taken together, they map a player's whole social and strategic identity, and for some accounts they connect it to a legal name.

For a game built on secrecy, that is a real cost even without stolen passwords. The practical risk for most players is phishing and harassment, not lost ISK, and the defenses are the usual ones: two-factor login, unique passwords and not clicking login links.

Open questions: how many accounts were affected, how the credential was exposed, who is responsible, whether any demand has been made, whether the data will surface, and why older full names and dates of birth were still held. We will add a dated update if Fenris answers any of these.

## Free tools, trainings, and runbooks

- [CISA: More than a password](https://www.cisa.gov/MFA). Why multi-factor authentication matters and how to turn it on.
- [CISA: Recognize and report phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing). A plain guide to spotting fake messages.
- [Have I Been Pwned](https://haveibeenpwned.com/). Free lookup of whether your email appears in known breaches.

## Sources

### Cited and authoritative

1. [Fenris Creations (EVE Online), "Important EVE Online Security Update – 11 December 2026" (Dec 11, 2026)](https://www.eveonline.com/news/view/important-eve-online-security-update-11-december-2026). Used for: what happened, what was and was not involved, the dates, the advice, the regulator notice, and the FAQ.
2. [EVE Online Forums, "December 11 Security Update FAQ" (Dec 12, 2026)](https://forums.eveonline.com/t/december-11-security-update-faq/523714). Used for: the notification email sender and no-login-links rule, Steam accounts, name changes not helping, and billing data not involved.
3. [BleepingComputer, "EVE Online data breach exposes players' real-world identities" (Dec 12, 2026, 17:50 UTC)](https://www.bleepingcomputer.com/news/security/eve-online-data-breach-exposes-players-real-world-identities/). Used for: the independent report, why anonymity matters to players, no sign of publication yet, and the undisclosed account count and extortion status.
4. [BleepingComputer on X (Dec 12, 2026, 17:51 UTC)](https://x.com/BleepinComputer/status/2131809101273264603). Used for: the time BleepingComputer distributed its report.
5. [The Verge, "A 'third party' stole full names and birthdays for 'some' EVE Online accounts." (Dec 11, 2026, 19:15 UTC)](https://www.theverge.com/games/1055072/a-third-party-stole-full-names-and-birthdays-for-some-eve-online-accounts). Used for: independent confirmation of the notice's wording on Dec 11.
6. [Massively Overpowered, "EVE Online and EVE Vanguard alerts players to a security breach..." (Dec 11, 2026)](https://massivelyop.com/2026/12/11/eve-online-and-eve-vanguard-alerts-players-to-a-security-breach-that-exposed-character-and-account-details/). Used for: EVE Vanguard being covered, the undisclosed number of affected players, and the June 2019 detail.

### Research and inspiration

7. [Developers Codex, "EVE Online Data Breach Links Characters to Emails and Real Names" (Dec 12, 2026)](https://developerscodex.com/eve-online-data-breach/). A long analysis of the notice; not used for facts it adds.
8. [Crowswatch Breach Watch, Fenris Creations](https://crowswatch.io/breach-watch/eve-online-maker-fenris-creations-says-player-account-data-was-taken-using-a-stolen-intern). A summary: no takeovers and no sign of publication.
9. [Breach Signal, "Fenris Creations discloses EVE Online player data breach"](https://breach-signal.com/data-breaches/fenris-creations-eve-online-breach-player-identities/). A summary of the BleepingComputer report.
10. [Blackout Signal, "EVE Online breach links player characters to real identities"](https://blackoutsignal.com/news/breaches/eve-online-breach-links-player-characters-to-real-identities). Lists the open questions: count, how the credential was obtained, extortion, publication.
11. [Atlabyte, "Fenris Creations: EVE Online data breach exposes players' real-world identities"](https://atlabyte.com/en/news/fenris-creations-eve-online-data-breach-exposes-players-real-world-identities). A summary of the BleepingComputer report.
12. [Joho no Todai, "EVE Online Data Breach Exposes Most Accounts and Links Some Characters to Real Names"](https://joho-todai.com/en/eve-online-account-data-breach-character-real-name/). A summary of the notice.
13. [Persónuvernd, security of personal data and breaches](https://island.is/s/personuvernd/oryggi-personuupplysinga-og-oryggisbrestur). Background on the Icelandic regulator Fenris says it started notifying.
14. [Ísland.is, report a security breach](https://island.is/tilkynna-oryggisbrest). Background on the notification process.
15. [CISA, More than a password](https://www.cisa.gov/MFA). Why two-factor login matters.
16. [CISA, Recognize and report phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing). Phishing guidance.
17. [Have I Been Pwned](https://haveibeenpwned.com/). Free breach lookup.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 12, 2026 | Page created for breaking Short IA-068. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-068. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with Fenris Creations, CCP Games, EVE Online, BleepingComputer, The Verge or any organization named here. Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is exploit guidance.
