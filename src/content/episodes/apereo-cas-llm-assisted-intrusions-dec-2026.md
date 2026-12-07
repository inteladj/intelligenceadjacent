---
title: "CrowdStrike says an AI-assisted attacker stole about 9,000 MFA secrets through Apereo CAS: what is confirmed, and what is not"
date: 2026-12-07
slug: apereo-cas-llm-assisted-intrusions-dec-2026
summary: "CrowdStrike says one attacker, working with a human-guided AI agent, broke into Apereo CAS single sign-on servers at three organizations over five days in October 2026. The likely way in was an unauthenticated flaw patched on Sep 8, 2026 that still has no CVE. At one insurer the attacker took about 9,000 TOTP seeds and the keys that sign logins. Victims are not named, and no group is blamed."
youtube: "https://youtu.be/2hIClFfCFNU"
tags:
  - apereo-cas
  - single-sign-on
  - mfa
  - ai-assisted-attacks
  - crowdstrike
  - no-cve
cve: []
severity: Critical
status: researcher report
episode: "IA-025"
pillar: AI and security
updated: 2026-12-07
draft: false
corrections:
  - date: 2026-12-07
    change: Page created for breaking Short IA-025.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against CrowdStrike's report, the Apereo CAS project's own disclosures, and the outlets that covered them. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** CrowdStrike published a report on Dec 7, 2026. It says one attacker, using a human-guided AI agent, broke into Apereo CAS single sign-on servers at three organizations between Oct 4 and Oct 9, 2026. Each intrusion was faster and more complex than the one before.
- **The way in (likely):** an unauthenticated flaw in how CAS picks its login-page theme, which turns a crafted request into commands on the server. The CAS project fixed it on Sep 8, 2026 in version 7.3.8.3. CrowdStrike says it has no CVE, so scanners and patch programs that track CVEs may not flag it.
- **What was taken:** at one multinational insurer, about 9,000 TOTP seeds (the secrets behind one-time codes), Kerberos keytabs, SAML signing keys, and OAuth and JWT signing material. CrowdStrike says that is enough to forge logins and bypass MFA across every app that CAS signs people into.
- **Do this now:** if you run CAS, move to the newest patch for your line: 7.3.9 or 8.0.5, released Dec 4, 2026 for separate flaws. 7.3.8.3 fixes the login-page flaw, but it is no longer the newest. If a server sat unpatched after Sep 8, treat its secrets as exposed.
- **The contrast:** headlines say "AI hacker." CrowdStrike says a person steered the agent and paused to plan between bursts, and its own intelligence lead says the AI is "just doing what we already know."

| ~9,000 | 3 | 0 |
| --- | --- | --- |
| TOTP seeds taken at one insurer, per CrowdStrike | Organizations breached in five days | CVE IDs assigned to the likely entry flaw so far |

## Am I affected?

You may be affected if any of these are true:

- You run Apereo CAS 7.3.x older than 7.3.8.3. The project says you are affected "if you simply run CAS," with no special module or custom theme needed.
- You run CAS 7.3.x or 8.0.x as a SAML2 identity provider, or as an OAuth or OpenID Connect provider, and have not moved to 7.3.9 or 8.0.5. That is a separate set of flaws the project patched on Dec 4, 2026.
- You sign in to work apps through a CAS server your employer, university or a vendor runs. You cannot patch it yourself, but you can ask whether it is current.

You are probably unaffected if you do not run CAS and no app you use signs you in through it. CAS is common in higher education and in some enterprises, so it is worth asking rather than assuming.

Patching now does not undo a past intrusion. If an unpatched CAS server faced the internet after Sep 8, 2026, the safe assumption is that its keys and seeds could have been read.

## What happened

The short version: CrowdStrike's Counter Adversary Operations team says it watched one operator compromise CAS deployments at three organizations in five days. A U.S. logistics company came first, then a multinational insurer, then a U.S. insurer. CrowdStrike does not name them, and neither do we.

CrowdStrike did not directly see the first break-in at any of the three. It says every attacker command ran as a child of the Java CAS process, and in one case the attacker came back in through a SpEL injection in CAS theme handling. That closely matches the flaw the CAS project disclosed on Sep 8, 2026. CrowdStrike calls it the likely entry for all three intrusions and says it asked the project to request a CVE.

The CAS project's own disclosure says the flaw was reported on Sep 4, 2026 by anonymous researchers, whose report was "almost entirely driven by AI analysis," and fixed on Sep 8. So the flaw was public and patched almost four weeks before the first intrusion.

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Sep 4, 2026 | Time of day not published. Anonymous researchers report the login-page flaw to the CAS project. | Apereo CAS project |
| Sep 8, 2026 | Time of day not published. The project ships 7.3.8.3 and posts its disclosure. No CVE is listed. | Apereo CAS project |
| Oct 4, 2026, 02:26 | The attacker starts on a containerized CAS server at a U.S. logistics company. | CrowdStrike |
| Oct 4, 2026, 04:02 | First of three container escape attempts, through 04:13. No sign any worked. | CrowdStrike |
| Oct 5, 2026, 03:48 | Activity begins at a multinational insurer. About 9,000 TOTP seeds go within about 10 minutes. | CrowdStrike |
| Oct 5, 2026, 04:53 | The attacker starts a long cleanup. Last activity at 04:57. | CrowdStrike |
| Oct 9, 2026, 01:22 | One 74-minute session starts on three load-balanced CAS servers at a U.S. insurer. | CrowdStrike |
| Oct 9, 2026, 02:36 | Session ends after credential decryption, Kerberoasting and theft of a TLS private key. | CrowdStrike |
| Nov 24, 2026 | Time of day not published. New reports on SAML and OAuth provider flaws begin to reach the project. | Apereo CAS project |
| Dec 4, 2026 | Time of day not published. The project ships 7.3.9 and 8.0.5 for those newer flaws. | Apereo CAS project |
| Dec 5, 2026, 00:12 | 8.0.5 appears on Maven Central. 7.3.9 follows at 02:42. | Maven Central |
| Dec 7, 2026 | Time of day not published. CrowdStrike publishes its report. CyberScoop and The Hacker News cover it. | CrowdStrike; CyberScoop |

The project's posts give dates without a time zone, so the UTC date could differ by a day. The listing times on Maven Central come from the repository directory index.

## What was taken, and what it means

CrowdStrike describes each case separately. The haul was different in each one.

| Item | Case | State | Who says so |
| --- | --- | --- | --- |
| LDAP directory dumped, four account passwords overwritten, login tickets made for six downstream apps | 1, logistics company | Reported by CrowdStrike | CrowdStrike |
| Container escape through a Linux kernel flaw (CVE-2026-52910), tried three times | 1 | No evidence it worked | CrowdStrike |
| About 9,000 TOTP seeds from an Oracle MFA database | 2, multinational insurer | Reported by CrowdStrike | CrowdStrike |
| Kerberos keytabs, SAML signing keys, OAuth and JWT signing material | 2 | Reported by CrowdStrike | CrowdStrike |
| SSH key planted for persistence, then removed in cleanup | 2 | Reported by CrowdStrike | CrowdStrike |
| Stored credentials decrypted by reusing the target's own encryption code | 3, U.S. insurer | Reported by CrowdStrike | CrowdStrike |
| Six service accounts Kerberoasted, a LAPS password and a wildcard TLS private key taken | 3 | Reported by CrowdStrike | CrowdStrike |
| Attempted VMware vCenter login | 3 | Attempt only | CrowdStrike |
| Names of the three organizations | All | Not published | CrowdStrike; CyberScoop |
| Who is behind it | All | No named group | CrowdStrike |

Why the seeds and keys matter: a TOTP seed is the shared secret an authenticator app uses to make its six-digit codes. Whoever holds the seed can make the same codes. Signing keys are how CAS vouches for a login to every connected app. With both, CrowdStrike says, an attacker could forge authentication tokens and skip MFA "across every system that CAS federates."

That is a statement of what the material allows. CrowdStrike does not say the seeds or keys were later used, and no source reports forged logins at the victims.

## Technical breakdown

We do not give an exploit walkthrough. This is what the public record says, at the level a defender needs.

**The entry flaw.** The CAS project says an unauthenticated attacker can run commands on a CAS server by sending a crafted theme header to the public login endpoint. The value reaches the Thymeleaf template engine as part of a view name and ends up as unrestricted Spring Expression Language (SpEL) evaluation, running with the CAS service account's rights. It needs no credentials, no user action, no optional module and no outbound connection. It affects 7.3.x and is fixed in 7.3.8.3.

**Why "no CVE" matters.** Many patch programs, scanners and the CISA Known Exploited Vulnerabilities catalog key on CVE IDs. A fix that ships without one can sit unranked in a queue, or never show up in a scan report. CrowdStrike says this made the flaw harder to detect or prioritize. As of Dec 7, 2026 we found no CVE for it.

**How CrowdStrike reads the AI involvement.** The evidence is behavioral, and CrowdStrike frames it with care:

- Commands came in tight bursts at machine speed, often within seconds, with environment-specific fallbacks tried one after another.
- Pauses of 8 to 21 minutes came before complete changes of objective, which CrowdStrike reads as a human reviewing stolen data and re-tasking the agent.
- The tooling differed in all three cases, and each intrusion was more refined, which CrowdStrike says suggests a setup built to learn from one attack to the next.
- CrowdStrike assesses with moderate confidence that the model was custom or fine-tuned, with abilities comparable to two openly available models it names. It saw no refusals in the commands, and says that does not rule out a mainstream model.

| Case | Date (UTC) | Length | Notable step |
| --- | --- | --- | --- |
| 1, logistics company | Oct 4, 2026 | About 3 hours | Reverse shell, custom Java toolkit, failed container escape |
| 2, multinational insurer | Oct 5, 2026 | About 70 minutes | Main goal reached in about 10 minutes; seeds and signing keys taken |
| 3, U.S. insurer | Oct 9, 2026 | 74 minutes | No C2 and no persistence; target's own encryption code reused in memory |

**Living off the land.** In case 3 the attacker used only tools already on the server: `jar`, `unzip`, `python3` and `jshell`. CrowdStrike says that left signature- and IOC-based detection "largely ineffective." Behavior is the better signal.

## Detection and indicators

CrowdStrike published two indicators. They are shown defanged, as published. The attacker changed tooling between cases, so the absence of these does not mean you are clear.

| Type | Value | Who published it |
| --- | --- | --- |
| C2 server IP address | `84.75.40[.]95` | CrowdStrike |
| Exploit binary SHA256 | `a69d65015a03d12c92875baf311ff000f7937089aeda55165d17fc1208dacc6b` | CrowdStrike |

```bash
# Example: search exported plain-text logs for the published C2 address.
# Adjust the path and format to your own logging setup.
grep -rE '84\.75\.40\.95' /path/to/exported-logs/
```

**What to look for** (behavior first; the first three follow CrowdStrike's recommendations):

- Shells, `python3`, `jshell`, `openssl`, `nc` or `ssh` started as child processes of the Java CAS process or its Tomcat service account.
- Outbound connections from CAS hosts to anything outside an allowlist, including TLS on unusual ports such as 8443 and 8444.
- Unexpected login-page requests carrying a theme header, in web server or proxy logs from Sep 8, 2026 onward.
- New lines in `authorized_keys` for the CAS or Tomcat user, including a key comment of `root@blackfyre`, which CrowdStrike reports.
- Bulk reads of the MFA device database, CAS properties files, keytabs or SAML metadata outside change windows.

A match is a lead, not proof. Keep the logs before you change anything.

> **Official path.** For the fix, use the CAS project's own disclosures and release notes, linked under Sources. Apereo members with a support subscription can contact the CAS subscriptions working group, as the disclosure says.

## Protect yourself roadmap

### Individuals and families

1. Nothing on your phone or laptop needs to change because of this report. The seeds were taken from a company server, not from users' devices.
2. If your employer or school tells you to re-enroll your authenticator app, do it through the official sign-in page you already use, typed by hand.
3. Ignore messages that use this news to ask for your one-time code. A real IT team never needs it.

### Small business

1. Find out whether you, or a vendor that signs your staff in, runs Apereo CAS. Ask in writing.
2. If you run it, move to 7.3.9 or 8.0.5 now, following the project's upgrade steps.
3. If it faced the internet unpatched after Sep 8, 2026, plan to rotate signing keys and have users re-enroll MFA. Our recommendation, not the project's.

### Enterprise

1. Patch to 7.3.9 or 8.0.5, and confirm the running version on every node behind the load balancer.
2. Hunt across CAS hosts for the behaviors listed under Detection, back to at least Sep 8, 2026.
3. If any host was exposed and unpatched, treat its secrets as compromised: rotate SAML signing keys, OAuth and JWT signing keys, Kerberos keytabs and service account passwords, re-seed TOTP devices, and replace TLS keys stored on the host.
4. Restrict outbound access from CAS hosts with an egress allowlist, as CrowdStrike recommends.
5. Run CAS in a minimal container, and remove or block interpreters such as JShell and Python where you do not need them.
6. Track fixes that arrive without a CVE. Watch the CAS disclosure page directly instead of waiting for a scanner signature.

### What not to panic about

- **"AI can now hack anything on its own."** CrowdStrike describes a person steering an agent, with pauses to plan. Its intelligence lead told CyberScoop it is "not an undefendable situation."
- **"MFA is broken."** The seeds were stolen from one server that held them. Phishing-resistant methods and patched servers still work.
- **"Every CAS server was hit."** CrowdStrike reports three organizations. It does not say how many others exist.
- **"7.3.8.3 is not enough, so the fix failed."** 7.3.8.3 fixes the login-page flaw. 7.3.9 and 8.0.5 fix different flaws found later.

## Broader context and lessons learned

This is the pattern from our [AI-assisted intrusions episode](https://intelligenceadjacent.com/episodes/ai-assisted-intrusions/): AI tooling is speeding up attacks, but it walks through old doors. Here the door was a known, patched flaw on an internet-facing login server.

The new part is the gap between a fix and its label. The CAS project says AI is now driving much of the vulnerability research reaching it. Both of its 2026 disclosures in this story credit AI-heavy reports. When fixes arrive faster than CVEs, teams that patch only from scanner output fall behind.

Single sign-on servers are high-value targets because one server vouches for many apps. CrowdStrike says the follow-on activity looks like an initial access broker setting up access for later ransomware, though it attributes the activity to no one.

We will add an update here if a CVE is assigned, if the flaw is added to CISA's exploited catalog, if a victim confirms, or if CrowdStrike updates its report.

## Free tools, trainings, and runbooks

- [Apereo CAS, Vulnerability Response Process](https://apereo.github.io/cas/developer/Sec-Vuln-Response.html). How the project handles and announces security fixes.
- [Apereo CAS, Maintenance Policy](https://apereo.github.io/cas/developer/Maintenance-Policy.html). Which release lines still get patches.
- [CISA, Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog). Check whether a CVE for this flaw is later listed.
- [MITRE ATT&CK, Kerberoasting (T1558.003)](https://attack.mitre.org/techniques/T1558/003/). Detection ideas for service-ticket theft.
- [MITRE ATT&CK, Forge Web Credentials: SAML Tokens (T1606.002)](https://attack.mitre.org/techniques/T1606/002/). What stolen signing keys allow, and how to spot forged tokens.
- [NIST SP 800-63B, Authentication guidelines](https://pages.nist.gov/800-63-4/sp800-63b.html). Why phishing-resistant authenticators matter.
- [CISA, Require multifactor authentication](https://www.cisa.gov/secure-our-world/require-multifactor-authentication). A plain guide for staff and families.
- [Microsoft, Windows LAPS overview](https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-overview). How local administrator passwords are stored, and why to protect them.

## Sources

### Cited and authoritative

1. [CrowdStrike, "LLM-Assisted Campaign Against Apereo CAS Demonstrates Iterative AI Capabilities" (Dec 7, 2026)](https://www.crowdstrike.com/en-us/blog/crowdstrike-observed-llm-assisted-campaign-against-apereo-cas/). Used for: the three cases, dates and UTC times, the likely SpEL entry, no CVE, the stolen material, the AI assessment, the indicators and the recommendations.
2. [Apereo CAS project, "CAS Vulnerability Disclosure" (Sep 8, 2026)](https://apereo.github.io/2026/09/08/vuln/). Used for: the unauthenticated theme-header flaw, the affected 7.3.x line, the 7.3.8.3 fix, the Sep 4 and Sep 8 dates and the AI-driven report.
3. [Apereo CAS project, "CAS Vulnerability Disclosure" (Dec 4, 2026)](https://apereo.github.io/2026/12/04/vuln/). Used for: the separate SAML2 and OAuth or OpenID Connect provider flaws, the Nov 24 to Dec 4 dates, and the 7.3.9 and 8.0.5 releases.
4. [The Hacker News, "AI-Assisted Hacker Breaches Apereo CAS Servers, Steals About 9,000 MFA Secrets" (Dec 7, 2026)](https://thehackernews.com/2026/12/ai-assisted-hacker-breaches-apereo-cas.html). Used for: independent summary of the report, the three sectors and the no-CVE point.
5. [CyberScoop, "Apereo hacks show how hard an experienced hacker can go with open-source AI tools" (Dec 7, 2026)](https://cyberscoop.com/crowdstrike-apereo-hacks-open-source-ai-tools/). Used for: the CrowdStrike intelligence lead's quotes, that the victims are not named, and that no formal attribution was made.
6. [Maven Central, Apereo CAS cas-server-core release index](https://repo1.maven.org/maven2/org/apereo/cas/cas-server-core/maven-metadata.xml). Used for: that 7.3.8.3, 7.3.9 and 8.0.5 are published, and the Dec 5, 2026 listing times.
7. [Apereo CAS project, Vulnerability Response Process](https://apereo.github.io/cas/developer/Sec-Vuln-Response.html). Used for: how the project discloses fixes and the grace window before details.
8. [CVE Program, CVE-2026-52910](https://www.cve.org/CVERecord?id=CVE-2026-52910). Used for: the Linux kernel flaw named in the failed container escape attempt.
9. [IETF, RFC 6238, TOTP: Time-Based One-Time Password Algorithm](https://www.rfc-editor.org/rfc/rfc6238). Used for: what a TOTP seed is and why holding it lets someone make valid codes.
10. [MITRE ATT&CK, Steal or Forge Kerberos Tickets: Kerberoasting (T1558.003)](https://attack.mitre.org/techniques/T1558/003/). Used for: what Kerberoasting is.
11. [MITRE ATT&CK, Forge Web Credentials: SAML Tokens (T1606.002)](https://attack.mitre.org/techniques/T1606/002/). Used for: what stolen SAML signing keys allow.

### Research and inspiration

- [SecNews, "AI-guided attacker breached three Apereo CAS sites in five days"](https://secnews.co.uk/2026/12/ai-guided-attacker-apereo-cas-three-breaches/). Secondary summary of the three cases.
- [SecQuill, "CrowdStrike says AI-assisted attacker hit three Apereo CAS login systems in five days"](https://secquill.com/articles/crowdstrike-says-ai-assisted-attacker-hit-three-apereo-cas-login-systems-in-five-days/). Plain-language summary.
- [Kyberkit, Apereo CAS AI-assisted intrusions](https://kyberkit.com/en/articles/apereo-cas-llm-assisted-intrusions-crowdstrike). Notes that no CVE means no KEV listing yet.
- [ZeroHunt, Apereo CAS: AI-guided hacker steals 9,000 MFA secrets](https://zerohunt.ai/blog/apereo-cas-llm-guided-attack-9000-mfa-secrets/). Pointed us to the Dec 4 disclosure.
- [CrowdStrike, What is Kerberoasting?](https://www.crowdstrike.com/en-us/cybersecurity-101/cyberattacks/kerberoasting/). Background explainer.
- [Spring Framework, Spring Expression Language](https://docs.spring.io/spring-framework/reference/core/expressions.html). What SpEL is.
- [OWASP, Expression Language Injection](https://owasp.org/www-community/vulnerabilities/Expression_Language_Injection). The general class of bug.
- [Apereo CAS, Google Authenticator MFA docs (7.3.x)](https://apereo.github.io/cas/7.3.x/mfa/GoogleAuthenticator-Authentication.html). How CAS stores TOTP device records.
- [Apereo, CAS project page](https://www.apereo.org/programs/software/cas). What CAS is and who uses it.
- [Apereo CAS on GitHub](https://github.com/apereo/cas). Source and release tags.
- [Apereo CAS project, security grace window post (Jun 23, 2026)](https://apereo.github.io/2026/06/23/sec-grace-window/). Why details can lag a fix.
- [Intelligence Adjacent, AI-assisted intrusions are here, and they walk through old doors](https://intelligenceadjacent.com/episodes/ai-assisted-intrusions/). Our earlier episode on the same pattern.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 7, 2026 | Page created for breaking Short episode IA-025. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-025. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
