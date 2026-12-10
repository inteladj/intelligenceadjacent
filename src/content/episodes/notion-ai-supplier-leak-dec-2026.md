---
title: "Notion AI supplier leak: chat transcripts exposed through Fireworks AI, and about 20 listed companies in Japan have reported it"
date: 2026-12-10
slug: notion-ai-supplier-leak-dec-2026
summary: "Notion says a third-party AI vendor it used, Fireworks AI, was breached, and that Notion AI chat transcripts used for its Insights feature were exposed, affecting fewer than 1% of Notion workspaces. Notion disconnected from Fireworks on Nov 3, 2026 and deleted its data there on Nov 4, 2026. Company notices in Japan cover Notion AI use recorded from Oct 5 to Oct 24, 2026. On Dec 9, 2026, Nikkei reported that about 20 listed companies in Japan have announced a leak, or a possible leak, from those chats, including HR and customer information. Notion says Fireworks had contractually committed to zero data retention, but data was retained."
youtube: ""
tags:
  - notion
  - notion-ai
  - fireworks-ai
  - supply-chain
  - ai-chat
  - data-retention
  - japan
cve: []
severity: Medium
status: disclosed; company notices continuing
episode: "IA-046"
pillar: Breaches and incidents
updated: 2026-12-10
draft: false
corrections:
  - date: 2026-12-10
    change: Page created for Short IA-046.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against Notion's security advisory and help center notice, Fireworks AI's security bulletins, the Nikkei report, and notices published by companies in Japan. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** Notion says a third-party AI vendor it used, Fireworks AI, was breached. The affected data included Notion AI chat transcripts used for Insights, a feature that shows workspace admins how their teams use AI. Notion says fewer than 1% of its workspaces are impacted (source 1).
- **Status:** Notion disconnected its systems from Fireworks by the morning of Nov 3, 2026, deleted its data in the Fireworks system on Nov 4, 2026, and has disabled Insights. On Nov 11 it revoked exposed Notion API keys found in affected messages, and on Nov 12 it reported exposed third-party API keys to the vendors that issued them (source 1).
- **New this week:** on Dec 9, 2026 (21:43 UTC), Nikkei reported that a leak of AI chat contents, including personal information, has affected about 20 Japanese companies. Nikkei's Japanese edition says these are listed companies that announced a leak or a possible leak by Dec 10 (sources 4 and 5).
- **Do this now:** treat every AI prompt as if it could be stored by a supplier you have never heard of. Do not paste passwords, API keys, or other people's personal details into an AI chat. If your workspace received a notice, review the affected chats and rotate any credential in them (source 2).
- **The contrast:** people assume a vendor's "zero data retention" promise means nothing is kept. Notion says Fireworks had contractually committed to zero data retention for Notion's use, but "during our investigation we learned that data was retained from the Fireworks endpoints that we used" (source 2).

| <1% | Oct 5 to 24, 2026 | About 20 |
| --- | --- | --- |
| Notion workspaces impacted | Notion AI usage covered by company notices in Japan | Listed companies in Japan that announced a leak or possible leak, per Nikkei |

## Am I affected?

Notion says it has contacted the customers affected by the Fireworks incident. If neither you nor your workspace owner has heard from Notion, the company says it has not identified your workspace as affected, and no action is needed right now (sources 1 and 2).

If your workspace was affected, Notion lets you download the affected data securely inside the workspace, through the help menu in the sidebar and then "Security incident review" (source 2). The affected data included the full text of what users typed into Notion AI, including any names, email addresses, API tokens, or other sensitive information, and the full text of the AI's answers (source 2).

People who never used Notion AI can still be involved. Company notices in Japan list customers, business partners, job applicants, and employees whose details appeared in chats that staff typed (sources 6, 7, 8 and 9).

## What happened

The short version: Notion sent stored Notion AI requests and responses to Fireworks AI to run the analysis behind Insights. Fireworks was breached. On Nov 2, 2026, Fireworks first told Notion that a small set of data had been accessed, which Notion found was synthetic test data. On Nov 6, 2026, Fireworks said malicious actors may have accessed potential customer data, and on Nov 8, 2026, it confirmed the final impacted dataset. That dataset included the Insights chat transcripts (source 1).

Fireworks says the activity relates to two separate incidents. In the second, from Oct 23 to Oct 30, 2026, an unauthorized party gained access to Fireworks development machines hosted on a third-party cloud provider that had experienced a security incident (source 3). Notion does not say which of the two incidents exposed its transcripts.

In the weeks since, companies in Japan that use Notion for internal work have published their own notices. Nikkei reported on Dec 9, 2026 that about 20 listed companies in Japan have announced a leak or a possible leak, and that many involved HR or customer information that had gone through AI chat histories (sources 4 and 5).

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Oct 23, 2026 | Time of day not published. A third-party cloud provider hosting Fireworks R&D machines has a security incident. | Fireworks AI |
| Nov 2, 2026 | Time of day not published. Fireworks tells Notion a small set of data was accessed; it was synthetic test data only. | Notion |
| Nov 3, 2026 | Time of day not published. Notion disconnects its systems from Fireworks. | Notion |
| Nov 4, 2026 | Time of day not published. Notion deletes all its data in the Fireworks system. | Notion |
| Nov 6, 2026 | Time of day not published. Fireworks tells Notion that malicious actors may have accessed potential customer data. | Notion |
| Nov 8, 2026 | Time of day not published. Fireworks confirms the final impacted dataset, which includes Insights chat transcripts. | Notion |
| Nov 9, 2026 | Time of day not published. Notion reaches out to impacted customers. | Notion |
| Nov 11, 2026 | Time of day not published. Notion revokes exposed Notion API keys found in affected user messages. | Notion |
| Nov 12, 2026 | Time of day not published. Notion publishes its advisory and reports exposed third-party API keys to their issuers. | Notion |
| Nov 17, 2026 | Time of day not published. Kirin confirms a leak of 260 people's information from its Notion AI conversations. | Kirin Holdings |
| Nov 17, 2026 | Time of day not published. Fireworks says the activity relates to two separate incidents, both contained and remediated. | Fireworks AI |
| Nov 20, 2026 | Time of day not published. Mercari says Notion AI prompts and responses may have leaked. | Mercari |
| Dec 1, 2026 | Time of day not published. Epson says some Notion AI inputs and responses may have leaked. | Seiko Epson |
| Dec 2, 2026 | Time of day not published. Raksul says Notion AI records involving 3,929 people may have leaked. | Raksul |
| Dec 9, 2026, 21:43 | Nikkei Asia reports the leak has affected about 20 Japanese companies. | Nikkei Asia |

Where no time of day is published, we do not invent one. Company notice dates are the dates printed on each notice.

## What was taken, and what it means

Notion says the affected data was Notion AI chat transcripts used for the Insights feature. For the vast majority of impacted workspaces, the chats were "unattributable": they were not labeled with who wrote them or which workspace they came from, and they did not contain tool call results (source 1). Unattributable does not mean harmless. Names, contact details, or order numbers typed into the chat can still identify people.

| Item | State | Who says so |
| --- | --- | --- |
| Notion AI chat transcripts used for Insights | Included in the impacted dataset | Notion |
| Share of Notion workspaces | Fewer than 1% | Notion |
| User chat messages | Full text included, including names, emails, API tokens typed by the user | Notion Help Center |
| AI assistant output | Full text included; may contain fragments of referenced pages | Notion Help Center |
| Notion Notetaker audio, transcripts, summaries | Not affected unless typed in a chat or referenced in AI output | Notion Help Center |
| Other Notion features | Not affected | Notion |
| Kirin | 260 people: 230 group employees, 22 graduate job applicants, 8 business-partner employees | Kirin Holdings |
| Raksul (Notion AI portion) | 3,929 people: customers, partner contacts, job applicants, employees | Raksul |
| Mercari | Users, business partners, job applicants, employees; business-system credentials found in records were invalidated and reissued | Mercari |

## Technical breakdown

Notion used Fireworks in two ways: for classification jobs behind Insights, and as an inference provider to serve open-weight models (source 1). The Insights analysis needed stored requests and responses. Notion says its zero data retention commitments for enterprise customers cover the API requests it sends to model vendors to generate responses, but are not intended to cover features like chat history and Insights that require storing them (source 2).

Notion says that, as part of its data minimization efforts, Fireworks gave it a contractual commitment to zero data retention, and that the investigation found data had been retained from the Fireworks endpoints Notion used (source 2). Notion says it is auditing critical vendors, such as inference providers and data processors, to verify data minimization and zero data retention (source 2).

| Question | What is known | What is not |
| --- | --- | --- |
| Where the data sat | At Fireworks AI, a Notion vendor | Exactly how the unauthorized party reached it |
| How Fireworks was breached | Two incidents; the second came through a third-party cloud provider hosting Fireworks development machines | Which incident exposed the Notion transcripts |
| Notion's own systems | Notion says this was not a breach of its systems | Nothing further disclosed |
| Who did it | Not named by Notion | We do not attribute |

## Detection and indicators

No indicators of compromise have been published for this incident. For affected users and companies, the practical risks are misuse of credentials pasted into chats, and phishing that uses the news.

**Checks and lure themes to flag** (not confirmed campaigns):

- Passwords, API keys, tokens, or other credentials typed into Notion AI chats between Oct 5 and Oct 24, 2026.
- Personal details of customers, job applicants, or employees pasted into AI chats for summarizing, drafting, or analysis.
- An email claiming to be from Notion or from a company that published a notice, asking you to "review" or "download" affected data through a link.
- A message asking you to confirm account details after hearing about the leak.

> **Official path.** Affected customers can retrieve the affected data inside their Notion workspace: open the help menu in the sidebar, then choose "Security incident review" (source 2). Reach Notion through its own site or app rather than through links in messages.

## Protect yourself roadmap

### Individuals and families

1. Do not paste passwords, API keys, ID numbers, or other people's personal details into any AI chat.
2. If you or your workspace owner received a notice from Notion, download the affected data, review it, and rotate any credential found in it (source 2).
3. If you are a customer, job applicant, or employee of a company that published a notice, watch for messages that mention the incident and ask for details.

### Small business

1. List the AI tools your team uses and ask each vendor which sub-processors handle prompts and responses.
2. Rotate any secret that may have been pasted into an AI tool.
3. Turn "no personal data in AI" from a written rule into a control, for example by limiting which data AI features can see.

### Enterprise

1. Inventory every AI sub-processor and what each one receives, including data sent for analytics features such as Insights.
2. Verify zero data retention commitments technically and contractually, and ask vendors how they check their own suppliers.
3. Review admin features that analyze AI usage, and decide whether they need to store prompts and responses at all.

### What not to panic about

- **"Notion itself was hacked."** Notion says this was not a breach of its systems. The affected data was at a vendor, Fireworks AI (source 1).
- **"Every Notion user is affected."** Notion says fewer than 1% of workspaces are impacted and that it has contacted affected customers (source 1).
- **"A named group did it."** Notion has not named an attacker, and we do not attribute.

## Broader context and lessons learned

This is a supply chain story about AI data: the company you type into may pass your words to another company you have never heard of. Here, the supplier was used for a feature that analyzed how teams used AI, not for answering the user's question (source 2).

The Japanese company notices show a second pattern. The people whose details appeared in the chats were often not the people typing: customers, job applicants, and business partners (sources 6, 7 and 9). Nikkei reports that companies are moving to update or better enforce internal rules on AI tool use, and quotes one saying it had a rule against entering personal information but the rule was not thoroughly followed (sources 4 and 5).

The lesson: a retention promise is only as strong as the checks behind it. We will add a dated addendum if Notion, Fireworks AI, or Nikkei publishes a new scope figure, a root cause, or a regulator action.

## Free tools, trainings, and runbooks

- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework). A framework for managing risks from AI systems, including third-party components.
- [CISA Secure by Design](https://www.cisa.gov/securebydesign). Guidance on building and buying technology with security built in, including supply chain questions.
- [FTC: How to protect your personal information](https://consumer.ftc.gov/articles/how-protect-your-personal-information). Basic steps for limiting where your personal data goes.
- [Have I Been Pwned](https://haveibeenpwned.com/). Check whether an email address appears in known breaches.
- [Notion Trust Center](https://www.notion.com/trust). Notion's security and privacy documentation.

## Sources

### Cited and authoritative

1. [Notion, "Fireworks AI incident" security advisory (published Nov 12, 2026; updated version Nov 12, 2026)](https://www.notion.com/security/advisories/security-incident-involving-a-third-party-ai-vendor). Used for: Fireworks AI named as the vendor; fewer than 1% of workspaces; Notion's timeline from Nov 2 to Nov 9; Insights chat transcripts, unattributable for the vast majority; Insights disabled; Nov 11 and Nov 13 updates on API keys; "not a breach of our systems."
2. [Notion Help Center, "Notice about the Fireworks AI incident that may impact some Notion workspaces"](https://www.notion.com/help/security-incident-involving-a-third-party-ai-vendor). Used for: what the affected data did and did not include; Security incident review; Fireworks' contractual zero data retention commitment and the finding that data was retained; Notion's vendor audit.
3. [Fireworks AI, security bulletins (Oct 10, Nov 9 and Nov 17, 2026)](https://fireworks.ai/security-bulletins). Used for: two separate incidents; the second (Oct 23 to Oct 30, 2026) through development machines hosted on a third-party cloud provider; contained and remediated.
4. [Nikkei Asia, "Japan's Kirin, Mercari hit by leak of AI chats from US platform Notion" (Dec 10, 2026, 06:43 JST; Dec 9, 2026, 21:43 UTC)](https://asia.nikkei.com/business/technology/artificial-intelligence/japan-s-kirin-mercari-hit-by-leak-of-ai-chats-from-us-platform-notion). Used for: about 20 Japanese companies affected; push to update or improve enforcement of internal rules on AI tools.
5. [Nikkei (Japanese), report on the Notion AI chat leak and about 20 listed companies (Dec 10, 2026, 05:00 JST)](https://www.nikkei.com/article/DGXZQOUC087LV0Y6A201C2000000/). Used for: the count is of listed companies that announced a leak or a possible leak; HR and customer information; the quote that a rule against entering personal information was not thoroughly followed.
6. [Kirin Holdings, notice and apology (Nov 17, 2026, Japanese)](https://info.kirinholdings.com/faq_detail.html?id=122842). Used for: Kirin's own confirmation; 260 people and breakdown; Oct 5 to Oct 24, 2026 window; Notion AI use suspended.
7. [Mercari, notice regarding potential data leakage (Nov 20, 2026)](https://about.mercari.com/en/press/news/articles/20261120_incidentreport/). Used for: Mercari's own confirmation; categories of people; credentials invalidated and reissued; records sent to Fireworks for usage analysis.
8. [Seiko Epson, notice (Dec 1, 2026)](https://corporate.epson/en/news/info-261201.html). Used for: Epson's own confirmation; Oct 5 to Oct 24, 2026 window; possible customer and business-partner personal information.
9. [Raksul, notice (Dec 2, 2026, Japanese)](https://corp.raksul.com/news/press/20261202_raksul_karte_notion/). Used for: Raksul's own confirmation of the Notion AI portion, 3,929 people; Oct 5 to Oct 24, 2026 window.

### Research and inspiration

- [BleepingComputer, "Notion says Fireworks breach exposed customer AI chat transcripts" (Nov 11, 2026)](https://www.bleepingcomputer.com/news/security/notion-says-fireworks-breach-exposed-customer-ai-chat-transcripts/). Background on the disclosure and the zero data retention commitment.
- [The Hacker News, "Fireworks AI Confirms Wider Breach Affecting Customer Datasets, Model Weights and Notion AI Chats" (Nov 10, 2026)](https://thehackernews.com/2026/11/fireworks-ai-breach-widens-to-expose.html). The Fireworks side of the incident.
- [CyberWatch.jp, incident 2026-1038 (Japanese)](https://cyberwatch.jp/incidents/2026-1038/). Tracker of downstream organizations that published notices.
- [iPCRiME, "Japan's Notion AI customer notices after the Fireworks AI incident" (Dec 2, 2026)](https://www.ipcrime.com/cyber-incident/notion-ai-fireworks-epson-takuma-nec-chat-data-2026/). Takuma and NEC notices.
- [iPCRiME, Raksul KARTE and Notion AI (Dec 3, 2026)](https://www.ipcrime.com/2026/12/03/raksul-karte-exposure-danball-one-peraichi-notion-ai-december-2026/). Raksul follow-up.
- [Yomiuri Shimbun, Kirin (Nov 17, 2026, Japanese)](https://www.yomiuri.co.jp/economy/20261117-GYT1T00332/). Employees entered personal information against an internal rule.
- [TECH+, Kirin (Nov 17, 2026, Japanese)](https://news.mynavi.jp/techplus/article/20261118-5350261/). Kirin breakdown.
- [CNET Japan, Mercari (Nov 20, 2026, Japanese)](https://japan.cnet.com/article/35255231/). Mercari summary.
- [CNET Japan, Raksul (Dec 3, 2026, Japanese)](https://japan.cnet.com/article/35255788/). Raksul Notion AI portion.
- [Joho no Todai, Raksul KARTE and Notion AI chat leak](https://joho-todai.com/en/raksul-karte-customer-data-leak-notion-ai/). English summary; people who never used Notion AI can be affected.
- [Zawakabu, summary of the Nikkei report (Dec 10, 2026, Japanese)](https://zawakabu.com/s/20261210-notion-ai-chat-leak-20-listed-firms-kirin/). Secondary summary.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 10, 2026 | Page created for Short IA-046. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-046. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with Notion, Fireworks AI, Nikkei, or any organization named here.

Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice.
