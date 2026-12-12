---
title: "PostHog says an attacker took 329 AI provider keys that were stored in plain text"
date: 2026-12-12
slug: posthog-ai-provider-keys-attack-dec-2026
summary: "PostHog says an attacker chained several bugs to reach its internal systems between Dec 6 and Dec 8, 2026, searched them for secrets, and took 329 third-party AI provider keys that customers and their users had sent to PostHog in plain text, in AI chats, traces and queries. The attacker also viewed names and emails for 321 customers. PostHog says fewer than 0.5% of its organizations were affected, it has no evidence that analytics events or session recordings were downloaded, every bug it knows of is fixed, and the keys were revoked with the providers. This is PostHog's own account; we found no independent investigation yet. Never paste a secret into a prompt, and rotate any key you did."
youtube: "https://youtu.be/oAFscj-Ye-E"
tags:
  - posthog
  - ai-keys
  - api-keys
  - mcp
  - llm-traces
  - sql-injection
  - breach
  - plain-text-secrets
cve: []
severity: High
status: disclosed by the company; bugs fixed per the company; no independent confirmation yet
episode: "IA-059"
pillar: Incidents and breaches
updated: 2026-12-12
draft: false
corrections:
  - date: 2026-12-12
    change: Page created for breaking Short IA-059.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against PostHog's own write-up, status page and security advisory, the AI providers' key-safety guidance, and the outlets that repeated the story. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** PostHog, an open-source analytics company, says an attacker chained several bugs to get into its internal systems and took 329 third-party AI provider keys. The keys had been sent to PostHog in plain text, in AI chats, traces and queries (sources 1, 2, 3).
- **Status:** PostHog says the attacker's first successful request was on Dec 6, 2026 and the last on Dec 8, that it has fixed every bug it knows the attacker used, and that it worked with each provider to revoke the keys (sources 1, 2, 3).
- **Also seen:** the attacker viewed names and email addresses for 321 customers. PostHog says fewer than 0.5% of its organizations were affected and it has no evidence that analytics events or session recordings were downloaded (sources 1, 2, 3).
- **Not known:** PostHog does not name the attacker, and its post does not say whether any of the 329 keys was used before it was revoked. We found no independent investigation yet. The numbers on this page are PostHog's own (sources 1, 3).
- **Do this now:** never paste a secret into a prompt, a chat, a query or a trace. If you did, make a new key at the provider, switch your apps to it, then revoke the old one. If PostHog emailed you, follow that email first (sources 1, 4, 5).
- **The contrast:** the keys were not in a vault or in a customer's settings. They were in the stored text of AI chats, logs and queries. The attacker only had to search that text (sources 1, 2).

| 329 | 321 | Under 0.5% |
| --- | --- | --- |
| AI provider keys taken, all sent in plain text | Customers whose names and emails were viewed | Share of PostHog organizations affected, per PostHog |

## Am I affected?

**You may be if you use PostHog, or if your product sends prompts or traces to it.** PostHog says it emailed everyone who must act, so check your inbox first (sources 1, 2).

- **If PostHog emailed you:** follow the steps in that email. PostHog says it emailed 760 people whose projects sent an exposed key (the email lists the provider and the last 4 characters of each key), 2,365 owners and admins of organizations that saved AI provider keys in AI Observability settings, and the 321 customers whose names and emails were viewed (source 1).
- **If you saved a key in AI Observability settings:** PostHog says those keys are encrypted and it has no evidence the attacker reached them, but it treats them as exposed. It cannot revoke them for you, so replace them at the provider (source 1).
- **If you pasted a key anywhere PostHog stores text:** this includes the setup wizard, a query, a prompt, an AI chat, or a trace your own product sent. Replace it. A key you do not recognize in a trace may belong to one of your users (source 1).
- **If you do not use PostHog:** nothing in this story needs action from you, beyond the habit of keeping keys out of prompts and logs.

## What happened

PostHog published its write-up on Dec 11, 2026, after it had emailed affected people and closed every route it knows the attacker used. It says it waited to disclose until the routes were closed (sources 1, 2, 3).

PostHog says an AI-driven log investigation tool alerted it to the attack. It says its logs do not show every action the attacker took, and that wherever it is unsure it treats the data as exposed (source 1).

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Dec 6, 2026, 19:35 | Attacker's first successful request, through a bug in PostHog's MCP server. | PostHog |
| Dec 7, 2026, 15:20 | Attacker reads internal system metrics and logs through the MCP server, until 19:30. | PostHog |
| Dec 7, 2026, 17:30 | Attacker reaches a deprecated endpoint with a SQL injection bug; 32 US queries until 23:50. | PostHog |
| Dec 8, 2026, 05:56 | Attacker's last successful signed-in request, a probe of whether credentials still worked. | PostHog |
| Dec 8, 2026, 13:16 | PostHog limits elevated account access to PostHog email addresses. | PostHog |
| Dec 8, 2026, 13:53 | PostHog closes the deprecated endpoint. | PostHog |
| Dec 8, 2026, 14:28 | PostHog blocks the MCP server from reaching internal systems. | PostHog |
| Dec 8, 2026, 15:28 | PostHog signs everyone out of PostHog in the US and the EU. | PostHog |
| Dec 8, 2026, 16:35 | PostHog revokes connected app tokens in the US; 5,000 EU tokens follow at 20:41. | PostHog |
| Dec 9, 2026, 01:08 | PostHog ends elevated sessions at the first sign of theft and says known routes are closed. | PostHog, status page |
| Dec 11, 2026, 11:41 | PostHog's status page says it has started emailing the people who need to act. | PostHog status page |
| Dec 11, 2026 | Time of day not published. PostHog posts its write-up and advisory PSA-2026-00003. | PostHog |
| Dec 11, 2026, 22:46 | The write-up is posted on Hacker News. | Hacker News |

**What people assume versus what PostHog says.**

- **Assumed:** stolen AI keys come from a customer's own settings or a misconfigured app.
- **PostHog's account:** the keys were inside stored text. They had been pasted into the setup wizard or queries, carried in traces that customers' products sent, or copied into PostHog's own internal project when its AI features summarized those traces (source 1).

## Scope and impact

This table keeps what PostHog says apart from what is not known. Every number is PostHog's.

| Item | State | Who says so |
| --- | --- | --- |
| AI provider keys taken | 329: Google 250, OpenAI 26, Anthropic 25, Groq 13, OpenRouter 12, xAI 3 | PostHog |
| Where the keys sat | Plain text in AI chats, LLM traces and SQL queries, and in PostHog's own copies of traces | PostHog |
| Key revocation | PostHog says it worked with each provider to revoke the 329 keys | PostHog |
| Names and emails viewed | 321 customers; no secrets or keys in that data | PostHog |
| Organizations affected | Fewer than 0.5% | PostHog |
| Analytics events, session recordings | No evidence of download | PostHog |
| Keys saved in AI Observability settings | Encrypted; treated as exposed; owners and admins emailed | PostHog |
| US sessions and app tokens, Dec 7, 17:30 to 23:50 | Potentially accessed, no evidence; signed out and revoked on Dec 8 | PostHog |
| Whether any exposed key was used before revocation | Not stated | Not stated |
| Attacker | Not named by PostHog; we do not guess | Not stated |
| Independent confirmation of the numbers | None found yet | Us |

## Technical breakdown

**The chain, as PostHog describes it.** PostHog says each bug gave access to the next one. It does not publish exploit details, and neither do we.

| Step | What PostHog says | Source |
| --- | --- | --- |
| 1. A bug in the MCP server | Let the attacker send requests to PostHog's internal services | 1 |
| 2. A deprecated internal endpoint | Reached through the MCP server; it had a SQL injection bug; 32 queries on the US database | 1 |
| 3. A validation bug | Raised the elevated account's access level; the attacker then queried PostHog's internal project | 1 |
| 4. A data warehouse server | The attacker connected, searched 14 days of query logs and internal AI traces for secrets, ran commands, and read the server's settings and credentials | 1 |

MCP is the Model Context Protocol, a standard way for AI tools to call other software. PostHog runs an MCP server so AI tools can use PostHog. The protocol's own security guidance covers risks when a server makes requests on a user's behalf (source 7). We do not know more about this particular bug than PostHog's post says.

**Why plain-text keys were there.** When customers use PostHog AI or AI Observability, PostHog stores the full text of prompts and responses. PostHog says that if a key was pasted into a prompt, or a product sent a trace that contained a key, the key is in that data. It names three sources of the stolen keys: customers who pasted keys into the setup wizard or queries, customers' own users whose keys were in traces, and PostHog's own AI features, which record their work in an internal project (source 1).

**How the attacker found the bugs.** PostHog says the attacker read its public source code and probed the application over an extended period. Most probes failed. PostHog says it is more exposed than most to chained attacks because its code is open source (source 1). That is the company's view, not a finding.

**What PostHog is changing.** A new step will remove keys and passwords from AI data before it is stored. LLM traces are now redacted and query logs scrubbed. Each service will connect only to the systems it needs, and every internal service gets a database credential limited to the tables it needs. PostHog has also paused feature work to harden its systems (source 1).

**No exploit details here.** This page does not describe how to exploit any flaw.

## Detection and indicators

PostHog has not published indicators of compromise, such as the attacker's network addresses, and neither have we. Do not treat any list circulating on social media as official.

For people who sent keys, prompts or traces to PostHog, these checks help whatever the final facts turn out to be:

- **Check your email.** PostHog says its security emails come only from security@posthog.com and that it will never ask you for a key or a password. Treat any message that asks for either as phishing (sources 1, 2).
- **Check the provider dashboards.** Look at usage and billing for the providers whose keys you used, and at which keys exist. Google's and OpenAI's own guidance asks for usage monitoring and for deleting keys you do not need (sources 4, 5).
- **Check what you sent.** Search your prompts, event properties and traces for strings that look like keys, and replace any you find (source 1).
- **Review PostHog access.** PostHog suggests removing personal API keys, organization members and connected services that are no longer in use (source 1).

> Official updates for this incident come from PostHog's blog, its status page and its security advisories page. If a message links somewhere else and asks you to log in or send a key, go to PostHog directly instead.

## Protect yourself roadmap

### Individuals and families

1. Never paste an API key, password or token into an AI chat, a prompt or a support form. Assume that anything you paste may be stored in full (sources 1, 6).
2. If you did paste one, make a new key at the provider, update whatever uses it, then revoke the old key (sources 4, 5).
3. Set monthly spend limits at the provider where it offers them, and check the usage page now and then, so a stolen key shows up early. OpenAI's guidance recommends both (source 4).
4. If PostHog emailed you, follow that email. Do not click links in messages that only claim to be from PostHog.

### Small business

1. Ask each analytics or AI vendor you use whether it stores prompts and traces, and whether it removes secrets before storing them. PostHog says it is adding that step now (source 1).
2. Give each app or team member its own key, with an expiry date where the provider allows it, and keep keys in environment variables or a secrets manager, never in code or prompts (sources 4, 5).
3. Rotate keys on a schedule, so a leaked key stops working on its own (sources 4, 5).

### Enterprise

1. **Redact before you store:** scan prompts, traces and logs for secrets as they arrive, and drop or mask them before they are written. PostHog is doing this after the attack (sources 1, 6).
2. **Limit what internal tools can reach:** PostHog is now blocking internal traffic by default, so each service reaches only the systems it needs, including its MCP server (source 1).
3. **Use least privilege:** give each internal service its own database credential limited to the tables it needs. PostHog says the compromised service had full read access to every table (source 1).
4. **Prefer short-lived credentials:** where the provider supports it, use short-lived tokens or workload identity instead of long-lived keys (sources 4, 5).
5. **Watch usage:** alert on unexpected model usage or spend per key, and test the revoke path before you need it (sources 4, 5).

### What not to panic about

- **"Everyone's analytics data was stolen."** PostHog says it has no evidence that analytics events or session recordings were downloaded. The logs do not show everything the attacker did, so that is an absence of evidence, not proof (source 1).
- **"Every PostHog user was hit."** PostHog says fewer than 0.5% of organizations were affected. Everyone was signed out as a precaution, so you may need to sign in again (sources 1, 2).
- **"The keys were hacked out of the AI providers."** PostHog says the keys came from text that had been sent to PostHog. The providers' own systems are not described as affected (source 1).
- **"It was an AI agent."** PostHog does not say that. It says an attacker, and it was alerted by an AI-driven log tool. One commenter on Hacker News speculated otherwise. That is opinion (sources 1, 8).
- **"A named group did it."** PostHog names no one, and neither do we.

## Broader context and lessons learned

The stolen keys were useful because they could be used right away. PostHog says attackers can use AI provider keys to run models on the owner's account without paying the bill (source 1).

The weak point was not one clever break-in. It was a pile of stored text. A prompt box, a setup wizard and a query editor all invite people to paste a key, and a tool that stores the full text keeps that key as long as it keeps the text. The OWASP list of risks for AI applications names credentials among the sensitive information an AI application can expose (source 6).

PostHog says attacks like this are common right now and that several organizations are dealing with similar situations. It does not name them, so we do not either (source 1).

**Independent coverage.** The story reached the Hacker News front page, where the post had 95 points and 61 comments as of Dec 12, 2026 around 02:49 UTC. The outlets we found were short rewrites of PostHog's post, several labeled as written with AI help, and none reported an independent investigation. That is why this is a Short and not a long-form (sources 8, 9, 10, 11, 12, 13).

We will add a dated update if PostHog or an independent investigator says whether any key was used before revocation, changes a number, or names how the attacker was found.

## Free tools, trainings, and runbooks

- [OpenAI: best practices for API key safety](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety). Unique keys, expiry dates, rotation and environment variables.
- [Google Cloud: best practices for managing API keys](https://cloud.google.com/docs/authentication/api-keys-best-practices). Restrictions, deleting unused keys, monitoring and rotation.
- [OWASP: LLM02, Sensitive Information Disclosure](https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/). How AI applications expose credentials and other secrets.
- [Model Context Protocol: security best practices](https://modelcontextprotocol.io/specification/draft/basic/security_best_practices). Risks for servers that act on a user's behalf.
- [PostHog: advisory PSA-2026-00003](https://posthog.com/handbook/company/security-advisories). The company's own summary and resolution steps.

## Sources

### Cited and authoritative

1. [PostHog Security Team, "PostHog got attacked. Here's what we're doing about it" (Dec 11, 2026)](https://posthog.com/blog/posthog-attack-dec-2026). Used for: the timeline, the 329 keys and provider table, the 321 customers, the fewer-than-0.5% figure, the three sources of the keys, the fixes, the emails sent, and the guidance.
2. [PostHog status page, "Security incident: unauthorized access to PostHog systems, December 6-8" (Dec 6 to Dec 11, 2026)](https://www.posthogstatus.com/incidents/01M9JEK736G9Y583Q7R9ZYK38Q). Used for: the Dec 9, 01:08 UTC and Dec 11, 11:41 UTC updates, the last-request time, and the affected-data summary.
3. [PostHog handbook, security advisory PSA-2026-00003 (Dec 11, 2026)](https://posthog.com/handbook/company/security-advisories). Used for: the advisory's Critical rating and Fixed status, the description, and the resolution and timeline entries.
4. [OpenAI Help Center, "Best practices for API key safety"](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety). Used for: unique keys, expiry dates, rotation and environment variables.
5. [Google Cloud, "Best practices for managing API keys"](https://cloud.google.com/docs/authentication/api-keys-best-practices). Used for: restricting and deleting keys, monitoring, rotation, and short-lived credentials.
6. [OWASP GenAI, LLM02:2025 Sensitive Information Disclosure](https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/). Used for: credentials as sensitive information an AI application can expose.
7. [Model Context Protocol, "Security Best Practices"](https://modelcontextprotocol.io/specification/draft/basic/security_best_practices). Used for: general background on MCP server risks; it says nothing about PostHog's specific bug.

### Research and inspiration

8. [Hacker News, "PostHog got attacked and what we're doing about it"](https://news.ycombinator.com/item?id=50860362). Front-page standing, score and public reaction; comments are opinion.
9. [HOL, "PostHog attacker took 329 AI provider keys from plain-text traces" (Dec 12, 2026)](https://hol.org/blog/posthog-attack-dec-2026). A rewrite of PostHog's post; cross-check of the numbers.
10. [audiotale.net, "PostHog breach: attacker took 329 AI provider keys, what to do" (Dec 12, 2026)](https://audiotale.net/articles/posthog-breach-attacker-took-329-ai-provider-keys-what-to-do). Says it is written by AI and found no independent investigation.
11. [AI Matter, "An attacker took 329 AI provider keys from PostHog" (Dec 11, 2026)](https://aimatter.in/2026/12/11/an-attacker-took-329-ai-provider-keys-from-posthog/). Short summary of PostHog's post.
12. [Resilience Intel, "PostHog discloses multi-bug chain breach" (Dec 11, 2026)](https://news.resiliencesecurities.com/story/posthog-discloses-multi-bug-chain-breach-exposing-329-ai-provider-keys-and-321-c-4bd05a44d4). Brief written with AI help; calls the 321 "customer organizations", while PostHog says customers.
13. [ZeroHour, "PostHog says attacker chained bugs and took AI keys"](https://zerohour.day/item/1205aa897c621154d8635ac8949ac49f47c5fcea). Summary of the Hacker News post.
14. [El Ecosistema Startup, "PostHog: ataque expone 329 claves de IA de clientes" (Dec 11, 2026)](https://ecosistemastartup.com/posthog-ataque-expone-329-claves-de-ia-de-clientes/). Spanish-language rewrite; same numbers.
15. [PostHog GitHub pull request 150114, "redact credentials in captured ai properties"](https://github.com/PostHog/posthog/pull/150114). An open change from Dec 8 that replaces recognized credentials in new AI events; not described by PostHog as the attack fix.
16. [PostHog handbook commit adding PSA-2026-00003](https://github.com/PostHog/posthog.com/commit/960f4624ddaac0c31dda4b246efc5943e7978288). Shows when the advisory entry was added.
17. [OpenAI, "Production best practices"](https://platform.openai.com/docs/guides/production-best-practices). Background on running AI applications in production.
18. [Google Cloud, "Manage API keys"](https://cloud.google.com/docs/authentication/api-keys). How to create, restrict and rotate keys.
19. [Hacktron, "Breaking into PostHog" (Jul 15, 2026)](https://www.hacktron.ai/blog/posthog-rce). An earlier researcher write-up about a different PostHog issue; not connected to this incident.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 12, 2026 | Page created for breaking Short IA-059. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-059. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with PostHog, OpenAI, Google, Anthropic or any organization named here. Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
