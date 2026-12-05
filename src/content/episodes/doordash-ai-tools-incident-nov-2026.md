---
title: "DoorDash says attackers used automated AI tools: what it confirmed, and what it won't say"
date: 2026-12-05
slug: doordash-ai-tools-incident-nov-2026
summary: "DoorDash says unauthorized actors used automated AI tools to reach user contact data, including names, emails, phone numbers, and delivery addresses. It has not disclosed how many people were affected, how the attackers got in, or which tools they used. Expect phishing that knows your address, and open the app yourself."
youtube: "https://youtu.be/38LCdAZSDkw"
tags:
  - doordash
  - data-breach
  - ai-assisted-attacks
  - phishing
  - aws-madpot
  - mcp
cve: []
severity: Medium
status: contained
episode: "IA-016"
pillar: Breaches and incidents
updated: 2026-12-05
draft: false
corrections:
  - date: 2026-12-05
    change: Page created
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against primary records. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** DoorDash says that in November it discovered "unauthorized actors used automated AI tools" to gain access to information about its users. The vast majority of the data was contact information: names, email addresses, phone numbers, and delivery addresses or drop-off locations. For a relatively small subset of Dashers (its delivery drivers), delivery counts, first delivery date, and some referral bonus amounts may also have been accessed.
- **Status:** Contained, according to the company. It says it shut down the access, patched the affected systems, contacted law enforcement, and hired an independent cybersecurity firm. Notices went to users in the US, Canada, Australia, and New Zealand on Dec 3, 2026, according to Bloomberg.
- **Not disclosed:** how many people were affected, how the attackers got in, which AI tools were used, how much of the work was automated, and who did it. DoorDash says it has no evidence of the actors' identity or motive.
- **Do this now:** Treat any text, email, or call about this incident or your account as suspect, even when it uses your real name and address. Do not click links. Open the DoorDash app yourself. The company says it will never ask for your password or sign-in codes.
- **The contrast:** "No passwords, no cards" sounds like a near miss. In practice, a name, phone number, and home address together are a ready-made kit for convincing phishing. DoorDash's own FAQ warns that scammers may use those details to look real.

| Oct 22 to Nov 25, 2026 | Not disclosed | 4 countries |
| --- | --- | --- |
| Probing window in the notification letter | Number of people affected | US, Canada, Australia, New Zealand |

## Am I affected?

You are likely in scope if all of these are true:

- You use DoorDash as a customer, or you deliver as a Dasher, in the US, Canada, Australia, or New Zealand.
- You received a notice from DoorDash about this incident. The company says it has "directly notified affected users as required."

You are not in scope for this incident if you only use Deliveroo or Wolt. DoorDash told Bloomberg those brands were not impacted.

DoorDash has not said whether merchants were affected, and it has not published a count. If you did not get a notice but use the app, it still makes sense to treat incident-themed messages with suspicion, because scammers do not need to know whether you were affected to send one.

> **Official path.** Questions about the incident go to DoorDash's dedicated call center, which the company lists on its FAQ with engagement number B177701. Account issues go through the DoorDash app itself, not a link in a message.

## What happened

DoorDash's FAQ says it discovered in November that unauthorized actors had used AI tools to gain access to information about its users. It says it shut down that access, launched an investigation, "closed the vulnerability," and patched the affected systems. It has not named the vulnerability or published the day it discovered the activity.

The dates come from the notification letter, as reported by BleepingComputer: the actors probed DoorDash's systems for vulnerabilities between Oct 22 and Nov 25, 2026. BleepingComputer notes that DoorDash has not said when the attackers first gained access or how long they kept it. Some outlets, including SecurityWeek and Global News, describe the same dates as an access window. This page uses the letter's wording as reported, and treats the start and length of access as unknown.

This is not the company's first incident involving customer contact data. On Nov 13, 2025, DoorDash disclosed a separate incident in which an employee was targeted by a social engineering scam and names, phone numbers, email addresses, and physical addresses were taken. Nothing in either notice links the two incidents, and this page does not suggest they are related.

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Oct 22, 2026 | Time of day not published. Start of the probing window in DoorDash's notification letter. | BleepingComputer, citing the letter |
| Nov 25, 2026 | Time of day not published. End of the probing window in the notification letter. | BleepingComputer, citing the letter |
| Not published | DoorDash discovers the activity "in November," shuts down access, and patches the systems. | DoorDash FAQ |
| Dec 3, 2026 | Time of day not published. DoorDash posts its incident FAQ and notifies users in four countries. | DoorDash FAQ; Bloomberg |
| Dec 4, 2026, 01:08 | BleepingComputer publishes the notification letter details and window. | BleepingComputer |
| Dec 4, 2026 | Time of day not published. The Record reports no group has claimed the incident. | The Record |
| Dec 4, 2026, 14:46 | The Register reports DoorDash still won't give a count, tools, or entry point. | The Register |

## What was taken, and what it means

| Data | Who | Status, per DoorDash |
| --- | --- | --- |
| Names, email addresses, phone numbers | Affected users | Accessed |
| Delivery addresses or drop-off locations | Affected users | Accessed |
| Number of deliveries made or assigned | A relatively small subset of Dashers | May have been accessed |
| Date of first delivery | A relatively small subset of Dashers | May have been accessed |
| Certain referral bonus amounts | A relatively small subset of Dashers | May have been accessed |
| Passwords | Everyone | Not accessed |
| Payment card information, full bank account information | Everyone | Not accessed |
| Government ID numbers, driver's license information | Consumers and Dashers | Not accessed |

What it means: the near-term risk is targeted phishing, not card fraud. A message that greets you by name, mentions your street, and references a recent order feels real. For Dashers in the affected subset, a scam can also quote delivery counts or referral bonuses, which are exactly the details people associate with legitimate payout messages.

DoorDash says it has "no evidence the information has been used to cause harm to affected individuals." That is a statement about what it has seen so far, not a guarantee.

## Technical breakdown

### What DoorDash has confirmed

- "Our investigation indicates unauthorized actors used automated AI tools to gain access." (DoorDash FAQ)
- A vulnerability was involved, and it has been closed and patched. The company has not named it.
- The company was "already using AI to find and fix vulnerabilities" and says it is expanding that work.

### What is not known

| Question | Status |
| --- | --- |
| Entry point and vulnerability | Not disclosed |
| Which AI tools, and how much of the intrusion was automated | Not disclosed |
| Whether AI found a new flaw or automated a known attack | Not disclosed; The Register flags this as the key open question |
| When access began and how long it lasted | Not disclosed |
| Number of people affected | Not disclosed; a spokesperson declined to say |
| Who did it | Unknown to DoorDash; no claim as of Dec 4, 2026 |

The difference between those two possibilities matters. If AI tooling discovered a previously unknown flaw, that is evidence of tools finding new bugs. If it automated an attack on a known class of flaw, the lesson is speed and scale: known weaknesses get found and used faster. Until DoorDash says more, this page does not pick one.

### Separate case 1: an AI agent on an AWS decoy (not related to DoorDash)

On Dec 3, 2026, AWS published findings from MadPot, its global honeypot network. This case is separate from DoorDash. It is included because it is a rare, detailed account of what an AI-driven intrusion attempt looks like.

One MadPot sensor mimicked a Model Context Protocol (MCP) server, the kind of tool server AI agents connect to, with fake custom tools for retrieving cloud credentials and running commands. According to AWS:

1. The agent requested the server's tool list.
2. Within 348 milliseconds of reading the descriptions, it identified and correctly used a tool to take decoy cloud credentials.
3. It tested the credentials within 10 seconds, then opened a second connection to the host over SSH.
4. Over the next 12.7 minutes it carried out 94 actions without a single syntax error.
5. It set up persistence through scheduled jobs at several points.
6. It mapped S3 buckets, IAM users, and CloudFront distributions, and requested an Amazon Bedrock API key.
7. It tried five different ways to move synthetic data out, switching methods when one failed.

AWS assesses "with moderate confidence" that this was an autonomous AI agent. Its reasoning: a person would need hours to read unfamiliar tools and would likely make a typo; a hard-coded script could match the speed but could not know how to call tools it had never seen; about a quarter of the actions arrived less than half a second apart, and the longest pauses (30 to 68 seconds) came when the agent changed approach. Nothing real was lost, because the target was a decoy.

The same report gives the scale: exploit attempts against known vulnerabilities in AI software grew from roughly 680,000 in Q1 2026 to 6.2 million in Q3 2026, about 800 percent, compared with about 80 percent for other technologies AWS tracks. The median time for an AI-targeted exploit to reach a new sensor fell from 19.5 hours in 2024 to 107 minutes in 2026. The fastest first contact came 87 seconds after a sensor went live.

### Separate case 2: the American Bar Association outage (not related to DoorDash)

The ABA says its website "was proactively taken offline by the association on Nov. 24, 2026 after a high volume of AI-powered malicious activity." As of Dec 4, 2026, the site was still down and online membership renewals were paused, with no suspensions. The ABA declined to say whether data was accessed or whether there was a ransom demand. An unnamed-source claim of a breach and extortion demand has not been verified, and this page does not rely on it.

## Detection and indicators

DoorDash has not published technical indicators, and none have been reported. For individuals and Dashers, the practical detection job is spotting impersonation.

**Lure themes to flag** (expected based on the exposed data; not confirmed campaigns):

- A "security notice" or "verify your account" message about this incident with a link
- An order problem, refund, or "missed delivery" text that knows your name and street
- A Dasher payout, referral bonus, or delivery count message asking you to sign in through a link
- A call or text asking you to read back a sign-in code
- A polished, typo-free message used as proof that it is real

DoorDash lists the warning signs it wants users to watch for: urgency, requests for sign-in codes or payment details, unfamiliar links, and unexpected "verify your account" prompts. It adds that "AI can make scam messages more polished, so a clean message isn't proof it's real."

> **Official path.** Open the DoorDash app yourself to check orders, payouts, or account notices. DoorDash says it will never ask you to share your password or login codes. In the US, report phishing to the FTC at reportfraud.ftc.gov. In Canada, use the Canadian Anti-Fraud Centre. In Australia, use Scamwatch. In New Zealand, use Netsafe.

For defenders, AWS's MadPot write-up describes what machine-speed activity looked like on its decoy: many actions less than half a second apart, credential use within seconds of theft, no syntax errors, and quick switching between methods. Those are behaviors to alert on, not published indicators tied to DoorDash.

## Protect yourself roadmap

### Individuals and families

1. Do not tap links in texts, emails, or social messages about this incident or your DoorDash account. Open the app yourself.
2. Never share a password or a sign-in code with anyone who contacts you. DoorDash says it will never ask for them.
3. DoorDash says you do not need to change your DoorDash password. If you reused that password anywhere else, change it on those sites anyway.
4. Turn on multi-factor authentication or a passkey where DoorDash and your email provider offer it.
5. Tell older relatives who use the app that a message knowing their address is not proof it came from DoorDash.

### Small business

1. If you are a Dasher, check payouts, bonuses, and delivery stats only inside the app. Treat any message quoting those numbers with a link as suspect.
2. If you are a merchant, DoorDash has not said whether merchants were affected. Watch for partner-themed messages and verify through your merchant portal, not a link.
3. Inventory everything you expose to the internet, including any AI tools such as self-hosted model servers or MCP servers, and put authentication in front of each before it goes live.
4. Keep internet-facing software patched quickly. AWS found new AI decoys were reached in a median of 107 minutes.

### Enterprise

1. Add model servers, inference APIs, and MCP endpoints to your asset inventory and vulnerability management, per AWS's guidance.
2. Require authentication on every AI endpoint, including internal ones, and give AI workloads least-privilege, short-lived credentials.
3. Treat tool definitions as untrusted input. Vet MCP servers before use, pin versions, and make vetted definitions read-only.
4. Monitor per-identity AI usage (for example, model invocation logging and cloud audit logs) and alert on unfamiliar models, new regions, or volume spikes.
5. Alert on machine-speed behavior: request bursts that are too fast and too uniform for a person, and credential use within seconds of issuance.
6. Prepare customer-facing phishing guidance before you need it. DoorDash's FAQ is a usable model: plain warning signs and one official path.

### What not to panic about

- Based on DoorDash's notice, passwords, payment cards, full bank account details, and government ID or license numbers were not accessed. There is no reason to cancel cards over this incident.
- "AI tools" does not mean unstoppable. In every case covered here, the defenses are familiar: less exposure, faster patching, authentication, and monitoring.
- The AWS agent case was a decoy. No customer data was involved.

## Broader context and lessons learned

Three organizations used the same word this week, and each confirmed something different. AWS's decoy case has the most technical detail and the lowest stakes. The ABA has real disruption and almost no detail. DoorDash has real customer data taken and the least technical detail of the three. None of them are connected, and none of the sources suggest they are.

What makes DoorDash notable is the audience. AI-assisted intrusions have mostly shown up in government advisories and vendor research. Here, a consumer app used by households told its own users that attackers used automated AI tools. That puts the question in front of people who will never read an advisory.

The useful question when AI appears in a breach notice is not "how capable is the AI?" It is "what was the door, and why was it open?" Our [November episode on AI-assisted intrusions](https://intelligenceadjacent.com/episodes/ai-assisted-intrusions/) made a similar point: the new tooling mostly walks through old doors. This week did not change that. It changed who is on the receiving end.

There is also a disclosure lesson. DoorDash's notice is clear on data types and actions to take, and silent on mechanism and scale. For readers, that means the notice is enough to protect yourself, but not enough to judge how much AI changed the outcome.

## Free tools, trainings, and runbooks

- [DoorDash security incident FAQ](https://help.doordash.com/en-us/consumers/article/november-2026-security-incident): the official notice, warning signs, and the call center details.
- [CISA, Recognize and report phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing): plain-language phishing guidance for individuals and families.
- [FTC ReportFraud](https://reportfraud.ftc.gov/): report phishing and fraud attempts in the US.
- [Canadian Anti-Fraud Centre](https://antifraudcentre-centreantifraude.ca/): report fraud in Canada.
- [Scamwatch](https://www.scamwatch.gov.au/): report scams in Australia.
- [Netsafe](https://netsafe.org.nz/): report scams and get help in New Zealand.
- [CISA, Free cybersecurity services and tools](https://www.cisa.gov/resources-tools/resources/free-cybersecurity-services-and-tools): free scanning and hardening resources for small organizations.
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/): risks to review before exposing AI applications and tools.
- [AWS MadPot findings](https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence): five steps for locking down AI services, monitoring AI usage, and vetting agent tools.

## Sources

### Cited and authoritative

1. [DoorDash Help Center, "What to know about a recent DoorDash security incident" (Dec 3, 2026)](https://help.doordash.com/en-us/consumers/article/november-2026-security-incident). Used for: the "automated AI tools" statement, discovery in November, containment and patching, law enforcement and the outside firm, data categories, what was not accessed, identity and motive unknown, phishing warning signs, and the password guidance.
2. [DoorDash Help Center, Dasher version of the incident FAQ (Dec 3, 2026)](https://help.doordash.com/en-us/dashers/article/dx-november-2026-security-incident). Used for: the Dasher fields that may have been accessed, and that Dasher ID and license numbers were not.
3. [BleepingComputer, "DoorDash discloses data breach caused by AI-powered cyberattack" (Dec 3, 2026)](https://www.bleepingcomputer.com/news/security/doordash-discloses-data-breach-caused-by-ai-powered-cyberattack/). Used for: the notification letter's Oct 22 to Nov 25, 2026 probing window, the missing access start and duration, and the publication time.
4. [The Record, "DoorDash says AI tools used to steal user data" (Dec 4, 2026)](https://therecord.media/doordash-data-breach-used-ai-tools). Used for: DoorDash not naming the AI tools, and no group claiming the incident as of Dec 4, 2026.
5. [The Register, "AI-wielding crooks help themselves to DoorDash user data" (Dec 4, 2026)](https://www.theregister.com/cyber-crime/2026/12/04/ai-wielding-crooks-help-themselves-to-doordash-user-data/5314694). Used for: the open question of a new flaw versus an automated known attack, and the undisclosed scale and tools.
6. [Bloomberg via The Seattle Times, "DoorDash says AI used to hack customers in U.S., Canada, Australia" (Dec 3, 2026)](https://www.seattletimes.com/business/doordash-says-ai-used-to-hack-customers-in-u-s-canada-australia/). Used for: the four affected markets, notices on Dec 3, 2026, Deliveroo and Wolt not impacted, and the declined count.
7. [SecurityWeek, "DoorDash User Information Compromised in AI-Assisted Attack" (Dec 4, 2026)](https://www.securityweek.com/doordash-user-information-compromised-in-ai-assisted-attack/). Used for: corroborating the markets and data, and its description of the dates as an access window.
8. [Cybersecurity Dive, "DoorDash uncovered cyberattack that employed automated AI tools" (Dec 4, 2026)](https://www.cybersecuritydive.com/news/doordash-november-cyberattack-automated-ai-tools/876429/). Used for: DoorDash not specifying the entry point or vulnerability.
9. [Global News, "DoorDash says some customer data breached in AI cyberattack" (Dec 3, 2026)](https://globalnews.ca/news/12178026/doordash-ai-cyberattack/). Used for: the notice wording for Canadian users and the undisclosed count.
10. [Amazon, "New AWS research shows that AI systems are the fastest-growing target for threat actors" (Dec 3, 2026)](https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence). Used for: the MadPot decoy MCP case, its timings and steps, the moderate-confidence assessment, exploit-attempt growth, time-to-first-contact figures, and defender guidance.
11. [The Register, "Amazon watched AI agent complete a 94-action intrusion attempt in 12.7 minutes" (Dec 3, 2026)](https://www.theregister.com/security/2026/12/03/amazon-watched-ai-agent-complete-a-94-action-intrusion-attempt-in-127-minutes/5314115). Used for: independent corroboration of the MadPot case.
12. [BleepingComputer, "American Bar Association battles AI-powered cyberattack" (Dec 3, 2026)](https://www.bleepingcomputer.com/news/security/american-bar-association-battles-ai-powered-cyberattack/). Used for: the ABA statement on the Nov 24, 2026 takedown, paused renewals, and questions the ABA declined to answer.
13. [The Record, "American Bar Association: 'AI-powered malicious activity' has kept website down for 10 days" (Dec 4, 2026)](https://therecord.media/american-bar-extended-website-outage-ai-attacks). Used for: the site still being down on Dec 4, 2026, and the declined data and ransom questions.
14. [DoorDash Help Center, "Our response to a recent cybersecurity incident" (Nov 13, 2025)](https://help.doordash.com/en-us/consumers/article/our-response-to-a-recent-cybersecurity-incident). Used for: the earlier, separate social engineering incident and its data types.

### Research and inspiration

- [The Verge, DoorDash systems were hacked using "automated AI tools" (Dec 4, 2026)](https://www.theverge.com/tech/1050304/doordash-november-cyberattack-ai-tools-data-breach)
- [Quartz, DoorDash AI hackers coverage (Dec 4, 2026)](https://qz.com/doordash-ai-hackers-user-contact-data-breach-120426)
- [DoorDash Help Center, Australia version of the FAQ](https://help.doordash.com/en-au/consumers/article/november-2026-security-incident)
- [OpenClassActions, DoorDash data breach explainer (Dec 4, 2026)](https://openclassactions.com/news/data-breaches/doordash-data-breach-ai-cyberattack-2026.php)
- [Intelyard, DoorDash incident summary](https://intelyard.com/story/cmx8e69ci05f1019zgwx5qo87)
- [LawSites, ABA website goes down due to AI-powered attacks (Dec 3, 2026)](https://www.lawnext.com/2026/12/aba-website-goes-down-due-to-ai-powered-attacks.html)
- [Legal IT Insider, ABA website remains offline (Dec 4, 2026)](https://legaltechnology.com/aba-website-remains-offline-amid-high-volume-of-ai-powered-malicious-activity/)
- [The Agentic Times, AWS honeypot logs AI agent running 94-step attack](https://theagentictimes.org/incidents/aws-honeypot-logs-ai-agent-running-94-step-attack-in-12-7-minutes)
- [The Quantum State, AWS says an AI agent ran a 94-action intrusion](https://quantumstate.news/news/2026/12/03/aws-says-an-ai-agent-ran-a-94-action)
- [BleepingComputer, DoorDash 2025 data breach coverage](https://www.bleepingcomputer.com/news/security/doordash-hit-by-new-data-breach-in-october-exposing-user-information/)
- [TechCrunch, DoorDash 2025 data breach coverage (Nov 17, 2025)](https://techcrunch.com/2025/11/17/doordash-confirms-data-breach-impacting-users-phone-numbers-and-physical-addresses/)
- [Intelligence Adjacent IA-005, AI-assisted intrusions are here, and they walk through old doors](https://intelligenceadjacent.com/episodes/ai-assisted-intrusions/)

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 5, 2026 | Page created | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-016. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
