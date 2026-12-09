---
title: "Hargreaves Lansdown says an intruder took client National Insurance numbers and balances: what's confirmed, and how to spot the follow-up scams"
date: 2026-12-09
slug: hargreaves-lansdown-client-data-dec-2026
summary: "On Dec 9, 2026, Hargreaves Lansdown, the UK's largest direct-to-consumer investment platform, confirmed that an unauthorised third party obtained some client data: names, dates of birth, National Insurance numbers, contact details and holdings balances. It says it found no evidence that bank details, ID documents or passwords were taken, and that client money is safe. It has not said how many clients were affected or how the intruder got in. The real risk now is convincing scam calls."
youtube: "https://youtu.be/ICgzVPsi1N4"
tags:
  - hargreaves-lansdown
  - data-breach
  - uk
  - investment-platform
  - national-insurance
  - phishing
  - scam-warning
cve: []
severity: High
status: under investigation
episode: "IA-037"
pillar: Breaches and incidents
updated: 2026-12-09
draft: false
corrections:
  - date: 2026-12-09
    change: Page created for breaking Short IA-037.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against Hargreaves Lansdown's own posts, the client notice as quoted by several outlets, the regulators' statements, and the outlets that reported them. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** Hargreaves Lansdown (HL) says "an unauthorised third party obtained some client data." Its client notice lists name, date of birth, National Insurance number, contact information, and "HL account information such as balances of holdings."
- **Status:** The company says the incident "has been contained and resolved," that it found "no evidence of any ongoing unauthorised access," and that it has "notified the relevant authorities." The Financial Conduct Authority (FCA) says it is engaging with the firm. The Information Commissioner's Office (ICO) says it has received a breach report and is assessing it.
- **Not taken, per the company:** it says it found no evidence that bank account details, copies of identity documents, or client passwords, including Secure Numbers, were obtained. It says client money and investments are safe.
- **Not said:** how many clients were affected, how the intruder got in, or when the access started and stopped.
- **Do this now:** treat any call, text or email that quotes your balance, birthday or National Insurance number as a possible scam. Hang up, then call HL on the number from its own website. HL says it will never ask for your full login details or Secure Number, ask you to move money to another account, or ask you to install software or share your screen.
- **The contrast:** "my money is safe" is not the same as "I'm safe." The data that was taken is exactly what a scammer needs to sound like HL on the phone.

| 2 million+ | 5 | Not said |
| --- | --- | --- |
| HL clients in total (not the affected count) | Data types the company says were obtained | How many clients were affected |

## Am I affected?

You may be affected if all of these are true:

- You have, or had, an HL account.
- You received HL's email or saw the in-account notice that begins "An unauthorised third party obtained some client data." The company says it "contacted affected clients" directly (source 1).

If you did not get a notice, the company has not said whether you are in the clear. It has not published the number of affected clients (sources 3 and 5). Do not click links in any message about the incident to check. Log in by typing hl.co.uk yourself, or use the official app.

Being affected here means your personal details and account balances may be in a stranger's hands. It does not mean anyone can log in or move your money, according to the company. It says passwords and Secure Numbers were not obtained, as far as its investigation shows (source 8).

## What happened

The short version: on Dec 9, 2026, clients began receiving an email from HL about a security incident. Many were unsure it was real until HL's verified account on X confirmed it at 15:31 UTC (source 1). By evening UTC, the BBC, The Guardian, Reuters, The Register and others had reported the company's statement, and both UK regulators had said they were aware.

The company's statement, as given to several outlets: "We have investigated a security incident with the specialist support of cyber security partners and confirmed that an unauthorised third party obtained some client data. The incident has been contained and resolved. We have found no evidence of any ongoing unauthorised access, have put in place further protections, and have notified the relevant authorities." (sources 1, 3 and 8)

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Dec 9, 2026 | Time of day not published. HL emails affected clients and adds a notice in the account area. | BBC; The Register |
| Dec 9, 2026, 15:31 | HL confirms on X that an unauthorised third party obtained some client data. | HL on X |
| Dec 9, 2026, 15:31 | HL says on X the incident is contained and resolved and authorities were notified. | HL on X |
| Dec 9, 2026, 16:13 | The Telegraph reports the breach, with an FCA statement that it is engaging with the firm. | The Telegraph |
| Dec 9, 2026, 16:43 | BBC reports NI numbers taken; a spokesperson says money and investments are safe. | BBC News |
| Dec 9, 2026, 17:44 | PA reports the ICO has received a breach report from HL and is assessing it. | The Independent (PA) |
| Dec 9, 2026, 17:59 | The Register reports HL won't say how many clients were hit or how access was gained. | The Register |
| Not published | When the access began and ended, and how the intruder got in. | Not disclosed |

Where no time of day is published, we do not invent one.

## What was taken, and what it means

This table keeps what HL has said apart from what it has not.

| Item | State | Who says so |
| --- | --- | --- |
| Name | Obtained | HL client notice (sources 2, 6, 8) |
| Date of birth | Obtained | HL client notice |
| National Insurance number | Obtained | HL client notice |
| Contact information | Obtained | HL client notice |
| Account information such as balances of holdings | Obtained | HL client notice (sources 2, 4) |
| Bank account details | No evidence obtained | HL spokesperson |
| Copies of identity documents | No evidence obtained | HL spokesperson |
| Passwords, including Secure Numbers | No evidence obtained | HL spokesperson (sources 5, 8) |
| Client money and investments | "Safe" | HL spokesperson |
| Number of clients affected | Not disclosed | The Guardian; The Register |
| How the intruder got in | Not disclosed | The Register |

What it means, plainly: none of this lets someone log in on its own, if the company's findings hold. It does let someone call you, use your name, quote your birthday and your balance, and sound exactly like HL. A National Insurance number is also a useful piece for anyone trying to impersonate you to other organizations, which is why the company is offering monitoring.

HL says it arranged free access to TransUnion's TrueIdentity credit and identity monitoring service for affected UK clients (sources 2 and 5).

## Technical breakdown

HL has published no technical detail: no entry point, no attacker, no malware, no indicators, and no dates for when the access began or ended. We do not guess any of them, and we do not attribute the incident to any person or group.

Two entry-point claims are circulating, and neither is confirmed:

- Several outlets report that attackers targeted the company's AI chatbot. The Register writes that "reports suggest" this, and that the company has not confirmed it (source 5). The Guardian says HL did not say whether it suspected AI had been used (source 3).
- A Daily Mail report, relayed on X, said access was "through its app." We could not read the report directly, and HL has not said this.

What the record does support, in order:

| Step | What HL says | What it does not say |
| --- | --- | --- |
| 1. Discovery | It "investigated a security incident with the specialist support of cyber security partners" | When it found out, or how |
| 2. Finding | "An unauthorised third party obtained some client data" | Who, how, or how many clients |
| 3. Containment | "Contained and resolved," "no evidence of any ongoing unauthorised access," "further protections" | What was changed |
| 4. Notification | Clients contacted directly; "the relevant authorities" notified | Which authorities beyond the FCA and ICO statements |
| 5. Support | Free TrueIdentity monitoring for affected UK clients | Any compensation |

## Detection and indicators

No indicators of compromise have been published. There is nothing technical to search for from this incident. The practical risk for clients is impersonation, now made more convincing by the stolen details.

HL's client message urges people to be wary of unexpected contact claiming to be from HL, even from people who appear to know their personal details (source 8).

**Lure themes to flag** (not confirmed campaigns; these are what the stolen data makes likely, and we found no public report of them yet):

- A call from "HL's fraud team" that reads back your balance or date of birth, then says your account is at risk and you must act now.
- A request to move your investments or cash to a "safe account." HL says it will never ask you to move money to another account.
- A request for your full Secure Number, a password or a one-time code. HL says it never asks for all six digits of the Secure Number (source 9).
- A request to install an app or share your screen "to secure your account." HL says it will never ask for this (source 8).
- An email or text with a link to "check if you were affected" or "claim compensation." Type hl.co.uk yourself instead.
- A message about your account on social media or WhatsApp. HL says it does not contact clients about their accounts there (source 9).

> **Official path.** Type hl.co.uk into your browser yourself, or use the official HL app, and use the phone number published on HL's own website. HL's verified X account is @HLInvest. Forward scam emails to report@phishing.gov.uk, and forward scam texts to 7726. Report fraud to Action Fraud.

## Protect yourself roadmap

### Individuals and families

1. If anyone contacts you about your HL account, do not act on that contact. Hang up or close the message, then call HL on the number from its own website.
2. Never give your full Secure Number, password or a one-time code to anyone who contacted you first, even if they know your balance.
3. Never move money or investments because a caller says your account is at risk. A real firm does not ask you to move money to "keep it safe."
4. If you received HL's notice, consider signing up for the free monitoring it offers, using the link inside your HL account rather than one in an email.
5. Watch your bank statements and credit report for anything you did not do. If you are worried about identity fraud, look at Cifas Protective Registration.
6. Tell older relatives who invest with HL about the hang-up rule now, before a scammer calls them.
7. If you think you have already given details or moved money, call your bank and HL right away using numbers you trust, and report it to Action Fraud.

### Small business

1. If you are a financial adviser, accountant or paraplanner with clients on HL, send them a short note: HL will not call to ask them to move money or share codes, and they should call back on the official number.
2. Brief staff that callers may now quote clients' balances and birthdays to sound legitimate. Knowing personal details is not proof of identity.
3. If your own staff hold HL accounts, remind them that work email and phone numbers may be part of "contact information."

### Enterprise

1. If you run a customer-facing chatbot or app that can look up account data, check what it can return and to whom. The chatbot reports here are unconfirmed, but the risk class is real: any interface that reads customer records needs the same access controls as the records themselves.
2. Write your breach notice so customers can verify it without clicking a link. HL's customers turned to its X account to check the email was real.
3. Publish, in one place, what you will never ask a customer to do, and repeat it in every notice. HL's list (no full login, no Secure Number, no money moves, no screen sharing) is a good model.
4. Expect a wave of impersonation against your brand after any disclosure, and have takedown and reporting paths ready.

### What not to panic about

- **"My money was stolen."** The company says client money and investments are safe and that it found no evidence that passwords or Secure Numbers were taken.
- **"Everyone's data was taken."** The company has not said how many clients were affected. "Some client data" is its wording. Do not assume either way; check your HL notices.
- **"An AI chatbot leaked everything."** That is a report, not a confirmed finding. HL has not said how the intruder got in.
- **"I need to change my bank."** HL says it found no evidence that bank account details were obtained. Watch your statements, but there is no confirmed reason to replace bank accounts.

## Broader context and lessons learned

The most useful sentence in HL's notice is not about the breach. It is the list of things the company says it will never do. A stolen balance and birthday turn an ordinary scam call into a convincing one, so the defense has to be a rule that does not depend on spotting a clever script: do not act on contact you did not start, and call back on a number you already trust.

The incident lands during a run of high-profile UK cyber incidents. The BBC noted that on the same day, the government announced plans for new powers against cyber crime suspects (source 2). There is no reported link between other recent incidents and this one, and we do not suggest one.

Two numbers matter and only one is known. The company has more than 2 million clients. It has not said how many were affected. Until it does, the honest answer to "was I affected?" is: check for HL's notice inside your account, and behave as if your details are out there either way.

We will add a dated addendum here if HL discloses the number of affected clients, the entry point or a timeline, or if a regulator publishes more.

## Free tools, trainings, and runbooks

- [HL, How to protect yourself from fraud](https://www.hl.co.uk/security-centre/what-you-can-do-to-stay-secure). The company's own guidance, its official social handles, and its fraud line.
- [NCSC, Phishing: spot and report scam emails, texts, websites and calls](https://www.ncsc.gov.uk/collection/phishing-scams). How to report to report@phishing.gov.uk and 7726.
- [NCSC, Data breaches: guidance for individuals and families](https://www.ncsc.gov.uk/guidance/data-breaches). What to do after a breach notice.
- [Action Fraud](https://www.actionfraud.police.uk/). Where to report fraud and cyber crime in the UK.
- [Stop Scams UK, 159](https://stopscamsuk.org.uk/159). Call 159 to reach your bank safely if a call about money worries you.
- [Cifas, Protective Registration](https://www.cifas.org.uk/services/identity-protection/protective-registration). Extra checks on credit applications in your name.
- [ICO, Identity theft](https://ico.org.uk/for-the-public/identity-theft/). What to do if your details are misused.
- [HMRC, Report phishing emails, texts and phone call scams](https://www.gov.uk/government/organisations/hm-revenue-customs/contact/reporting-fraudulent-emails). Relevant if a caller uses your National Insurance number to pose as HMRC.
- [NCSC, Small Business Guide](https://www.ncsc.gov.uk/collection/small-business-guide). Baseline steps for small firms.

## Sources

### Cited and authoritative

1. [Hargreaves Lansdown on X, @HLInvest, replies on Dec 9, 2026, 15:31 to 15:40 UTC](https://x.com/HLInvest/status/2130686797705298324) (also [15:31 UTC](https://x.com/HLInvest/status/2130686866764485014) and [15:40 UTC](https://x.com/HLInvest/status/2130688986825863220)). Used for: the company's own confirmation that "an unauthorised third party obtained some client data," that the incident "has been contained and resolved," "no evidence of any ongoing unauthorised access," "further protections," "notified the relevant authorities," and "We have contacted affected clients."
2. [BBC News, "NI numbers and account information stolen in Hargreaves Lansdown cyber attack" (Dec 9, 2026, 16:43 UTC)](https://www.bbc.co.uk/news/articles/c6vg2zw3z7wqo). Used for: the spokesperson's "safe" and "no evidence" statements; HL as the UK's largest direct-to-consumer investment platform with more than two million users; the client email listing contact information and "account information such as balances of holdings"; the warning about unexpected contact; free credit and identity monitoring; the same-day government announcement.
3. [The Guardian, "Hackers access Hargreaves Lansdown client data after cyber-attack" (Dec 9, 2026, 17:48 UTC)](https://www.theguardian.com/business/2026/dec/09/hackers-hargreaves-lansdown-client-data-cyber-attack). Used for: the full company statement; 2.2 million clients and that it is unclear how many were affected; HL did not say who it suspects or whether AI was used; Which? advice on watching accounts and credit reports.
4. [Reuters, via Euronext, "UK's Hargreaves hit by cyberattack, says investments are safe" (Dec 9, 2026)](https://live.euronext.com/en/financial-news/uks-hargreaves-hit-cyberattack-says-investments-are-safe). Used for: independent confirmation of the client email, the data list including investment holdings and balances, help from cybersecurity specialists, website and app operational, and the apology.
5. [The Register, "Hargreaves Lansdown breach exposes investor details and holdings balances" (Dec 9, 2026, 17:59 UTC)](https://www.theregister.com/security/2026/12/09/hargreaves-lansdown-breach-exposes-investor-details-and-holdings-balances/5315649). Used for: HL has not disclosed how many clients were affected or how the intruders gained access; no evidence that Secure Numbers were obtained; the AI chatbot reports are not confirmed by the company; the TransUnion TrueIdentity offer; more than 2.2 million clients as of June 2026.
6. [The Independent (PA Media), "Investment giant Hargreaves Lansdown hit by cyber attack" (Dec 9, 2026, 17:44 UTC)](https://www.independent.co.uk/tech/hargreaves-lansdown-bristol-money-ico-press-association-b3099804.html). Used for: the ICO statement that it received a breach report from HL and is assessing the information provided; the client email wording from a client's screenshot; HL's reply that it "contacted affected clients."
7. [The Telegraph, "Hargreaves Lansdown customer data stolen in cyber attack" (Dec 9, 2026, 16:13 UTC)](https://www.telegraph.co.uk/business/2026/12/09/hargreaves-lansdown-hit-by-cyber-attack/). Used for: the FCA statement that it is "engaging with the firm to understand the impact and the steps being taken to address any potential harm"; HL's statement including Secure Numbers.
8. [Trustnet, "Hargreaves Lansdown confirms client data stolen in cyber attack" (Dec 9, 2026)](https://newcms.trustnet.com/news/13489913/hargreaves-lansdown-confirms-client-data-stolen-in-cyber-attack). Used for: the full spokesperson statement; HL will never ask for full login details or Secure Number, to move money to another account, or to install software or share a screen; the client message urging caution even with callers who know personal details; the FCA statement.
9. [Hargreaves Lansdown, "How to protect yourself from fraud"](https://www.hl.co.uk/security-centre/what-you-can-do-to-stay-secure). Used for: HL never asks for all six digits of the Secure Number; its official social handles; it does not contact clients about their accounts on social media or WhatsApp; hang up and call back on a number you know is genuine.

### Research and inspiration

- [Finextra, "Hargreaves Lansdown customer data stolen in cyber-attack" (Dec 9, 2026)](https://www.finextra.com/newsarticle/48879/hargreaves-lansdown-customer-data-stolen-in-cyber-attack). The client message's "even if they claim to know" wording and the statement.
- [Scottish Financial News, "Hargreaves Lansdown confirms 'some' clients data compromised in cyber attack" (Dec 9, 2026)](https://www.scottishfinancialnews.com/articles/hargreaves-lansdown-confirms-some-clients-data-compromised-in-cyber-attack). Repeats the unconfirmed chatbot report.
- [Share Talk, "Hargreaves Lansdown hit by reported AI chatbot security breach" (Dec 9, 2026)](https://www.share-talk.com/breaking-hargreaves-lansdown-hit-by-reported-ai-chatbot-security-breach/). Notes the method "has not yet been independently established."
- [FinancialJuice on X (Dec 9, 2026, 15:53 UTC)](https://x.com/financialjuice/status/2130692352767365305). Relays a Daily Mail report of access "through its app"; unconfirmed.
- [MoneySavingExpert forum, "HL Security incident" (Dec 9, 2026)](https://forums.moneysavingexpert.com/discussion/6694011/hl-security-incident). Client reports of the email, the in-account notice and the monitoring sign-up.
- [The Sun (Dec 9, 2026)](https://www.thesun.co.uk/money/41325026/uk-investment-platform-hit-by-cyber-attack/). Consumer coverage.
- [ICO, For the public](https://ico.org.uk/for-the-public/). Data-rights guidance.
- [NCSC, Suspicious email actions](https://www.ncsc.gov.uk/guidance/suspicious-email-actions). What to do with a suspicious message.
- [NCSC, Top tips for staying secure online](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online). Account security basics.
- [GOV.UK, Your National Insurance number](https://www.gov.uk/national-insurance/your-national-insurance-number). What the number is used for.
- [Have I Been Pwned](https://haveibeenpwned.com/). Check whether an email address appears in known breaches.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 9, 2026 | Page created for breaking Short episode IA-037. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-037. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with Hargreaves Lansdown or any organization named here.

Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal, financial, or investment advice, or exploit guidance.
