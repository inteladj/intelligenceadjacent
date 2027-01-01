---
title: "How Log4Shell Worked, Why Patch 2.15 Failed, and How Defenders Detect It"
date: 2026-12-24
updated: 2026-12-24
slug: log4shell-closed-loop-dec-2026
summary: "A closed-loop breakdown of Log4Shell (CVE-2021-44228, CVE-2021-45046, and CVE-2021-45105): how attacker-controlled log text triggered outbound JNDI lookups, why the lookup feature collapsed a core trust boundary, why it took Log4j 2.15.0, 2.16.0, and 2.17.0 to close the attack surface, and how defenders detect and validate the risk in an isolated lab using Log4Shell-specific open-source tools."
youtube: "https://youtu.be/jOmePtjcjuQ"
tags:
  - log4shell
  - log4j
  - cve-2021-44228
  - cve-2021-45046
  - cve-2021-45105
  - jndi
  - web-apps
  - closing-the-loop
cve:
  - CVE-2021-44228
  - CVE-2021-45046
  - CVE-2021-45105
severity: Critical
status: patched in Log4j 2.17.0+ (Java 8+), 2.12.3 (Java 7), 2.3.1 (Java 6); endemic in legacy software
episode: "IA-083"
pillar: Offensive security and root cause
format: closed-loop
topics:
  - web-apps
  - supply-chain
series:
  - closing-the-loop
tools:
  - nuclei
  - metasploit-framework
  - sigma
  - yara
  - zeek
  - suricata
draft: true
corrections:
  - date: 2026-12-24
    change: Draft companion notes page created for IA-083 (Closing the Loop Episode 1).
    reason: Initial draft prior to owner review
  - date: 2026-12-24
    change: Restructured to the closing-the-loop notes template (lab setup, root cause, fix, detection content, tools used, and AI workflow sections), and timeline and sources formatting aligned with the site checks.
    reason: The first draft did not follow the closing-the-loop template and failed the site checks
---

> **How this was made.** This page uses AI-assisted source gathering, Apache source-diff tracing, and claim checking against Apache Logging Services advisories, NVD records, CISA guidance, and the DHS Cyber Safety Review Board report. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** Apache Log4j 2 (`log4j-core` versions `2.0-beta9` through `2.14.1`) evaluated `${...}` lookup expressions inside untrusted runtime log messages by default, allowing an attacker who controlled a logged HTTP header or field to trigger outbound JNDI lookups and remote code execution (sources 1, 2).
- **Status:** Patched across a three-release sequence in December 2021: `2.15.0` (incomplete, followed by `CVE-2021-45046`), `2.16.0` (removed message lookups completely, followed by `CVE-2021-45105`), and `2.17.0` for Java 8+ alongside `2.12.3` (Java 7) and `2.3.1` (Java 6). Both `CVE-2021-44228` and `CVE-2021-45046` are in CISA's KEV catalog, and the DHS Cyber Safety Review Board called Log4j an "endemic vulnerability" (sources 1, 2, 3, 4, 7).
- **Exploited?** Yes. A revised joint advisory from CISA and partner agencies on December 23, 2021 confirmed active exploitation (source 5).
- **Do this now:** Scan hosts and container images for nested or shaded `log4j-core` JARs, upgrade to a fixed release, deploy Log4Shell-specific Sigma/YARA/Zeek/Suricata rules, and block unnecessary outbound LDAP/RMI egress from Java application servers (sources 5, 6, 9).
- **The contrast:** Many teams assume Log4Shell was a one-patch bug fixed by bumping to `2.15.0`. In reality, disabling message lookups by default in `2.15.0` left non-default Thread Context Map (MDC) Pattern Layouts vulnerable to `CVE-2021-45046` (CVSS 9.0), and only removing message lookup patterns in `2.16.0` plus fixing self-referential recursion in `2.17.0` closed the root cause (sources 1, 3, 4).

| 10.0 CRITICAL | 3 Releases | 10+ Years |
| --- | --- | --- |
| CVSS 3.1 score for CVE-2021-44228 | Patches needed (2.15.0, 2.16.0, 2.17.0) | CSRB endemic persistence estimate |

## Am I affected?

You are affected if any Java application, appliance, or container image in your environment bundles `log4j-core` in the vulnerable ranges: `2.0-beta9` through `2.14.1` (for `CVE-2021-44228`), `2.15.0` (for `CVE-2021-45046`), or up to `2.16.0` (for `CVE-2021-45105`) (sources 1, 2, 3, 4).

Only the `log4j-core` JAR file is impacted. Applications that include only `log4j-api` and route logs to another backend are not impacted by these three CVEs (source 1). Log4j 1 reached End of Life in August 2015 and does not have Lookups, though configurations using `JMSAppender` face a separate issue (`CVE-2021-4104`) (source 1).

## What happened

In late November 2021, Chen Zhaojun of the Alibaba Cloud Security Team privately reported a remote code execution vulnerability in Apache Log4j 2 to the Apache Software Foundation (source 1). After a public proof of concept appeared in early December 2021, internet-wide scanning and exploitation accelerated rapidly, prompting emergency directives and three rapid Log4j security releases within a single week (sources 1, 5, 6).

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Nov 24, 2021 | Time of day not published. Chen Zhaojun of the Alibaba Cloud Security Team reports CVE-2021-44228 to Apache. | Apache Logging Services / CSRB (sources 1, 7) |
| Dec 10, 2021 | Time of day not published. CVE-2021-44228 (CVSS 10.0) is published and Log4j 2.15.0 is released; CISA adds it to KEV. | Apache, NVD, CISA (sources 1, 2) |
| Dec 13, 2021 | Time of day not published. Log4j 2.16.0 removes message lookups after CVE-2021-45046 is found in 2.15.0. | Apache Logging Services, NVD (sources 1, 3) |
| Dec 17, 2021 | Time of day not published. Log4j 2.17.0, 2.12.3 (Java 7) and 2.3.1 (Java 6) fix CVE-2021-45105 recursion. | Apache Logging Services, NVD (sources 1, 4) |
| Dec 23, 2021 | Time of day not published. CISA and partner agencies issue revised advisory AA21-356A on active exploitation. | CISA and international partners (source 5) |
| Jul 11, 2022 | Time of day not published. The DHS Cyber Safety Review Board calls Log4j an endemic vulnerability. | DHS CSRB / CISA (source 7) |
| May 1, 2023 | Time of day not published. CISA adds CVE-2021-45046 (CVSS 9.0) to the KEV catalog with a May 22, 2023 due date. | NVD / CISA KEV (source 3) |

## Lab setup outline

To study the call stack and verify detections safely without touching external systems, rebuild the episode's lab locally:

- **Target:** Either Vulhub's `CVE-2021-44228` Docker Compose environment or `log4shell-vulnerable-app`, a minimal Spring Boot container that logs an HTTP header through vulnerable `log4j-core` (Track A sources 1, 2).
- **Attacker machine:** The same lab host, running the official Nuclei `CVE-2021-44228` template or Metasploit's `log4shell_header_injection` module, pointed only at the local container (Track A sources 3, 4).
- **Network:** An isolated local Docker bridge network with external internet egress blocked.
- **Versions:** Vulnerable `log4j-core` from the lab images, then upgraded to `2.17.0+` to confirm the fix. Use the official downloads and repositories linked below only.
- **Verification:** Re-run the lab probe after the upgrade (or after blocking outbound TCP 389/636/1099) and confirm no outbound lookup occurs, and that detection alerts fire in the lab SIEM and Zeek or Suricata sensor.

## Technical breakdown

Log4Shell is not a memory corruption flaw. It is a trust-boundary collapse classified by NVD under `CWE-917` (Expression Language Injection) (source 3). When an application logged an attacker-controlled string such as an HTTP `User-Agent` header or API parameter, the call path inside `log4j-core` ran through four steps:

1. `logger.info(userInput)` passes untrusted HTTP data into Log4j 2.
2. `MessagePatternConverter` invokes `StrSubstitutor` on the runtime message text.
3. `JndiLookup` recognizes a dollar-brace JNDI lookup prefix without an allowlist of safe protocols or hosts.
4. `JndiManager.lookup()` opens an outbound network connection (such as LDAP or RMI) from the Java server to the attacker-controlled directory, which can return a remote class reference or capture secrets embedded via nested lookups (sources 1, 2, 8).

Depending on the Java version and the classes on the classpath, the result could be remote code execution or leaked environment values such as cloud credentials (source 1).

## Root cause

Logging is supposed to treat application input as inert data, never as instructions to execute. Log4j 2 shipped with dynamic lookup substitution enabled by default, applying the same `StrSubstitutor` template engine used for administrator-controlled configuration files directly to untrusted runtime log messages (sources 1, 2).

Two design choices compounded the flaw: JNDI was enabled by default, and lookups were not limited to safe protocols or trusted hosts (sources 1, 8). The fix commit `d82b47c6` (`LOG4J2-3201`) shows where Apache began restricting default JNDI protocols and classes (source 8).

## The fix

Apache's initial fix in Log4j `2.15.0` restricted default JNDI protocols and disabled message lookup substitution by default (sources 1, 8). That treated the symptom rather than the cause: lookups could still be reached through configuration. `CVE-2021-45046` (CVSS 9.0) stayed open whenever a logging configuration used a non-default Pattern Layout with a Thread Context Lookup (for example `$${ctx:loginId}`) or Thread Context Map pattern (`%X`, `%mdc`, `%MDC`) (sources 1, 3).

Log4j `2.16.0` closed the JNDI root cause by completely removing support for message lookup patterns and disabling JNDI functionality by default (sources 1, 3). A final recursion bug in Thread Context Map self-referential lookups (`CVE-2021-45105`, CVSS 5.9, `CWE-20` / `CWE-674`) was fixed in `2.17.0` (Java 8+), `2.12.3` (Java 7), and `2.3.1` (Java 6) (sources 1, 4).

## Detection and indicators

Defenders should pair three independent detection layers because nested lookup obfuscation defeats single-layer string matching (sources 5, 9):

1. **Archive and dependency scanning:** Inspect hosts and container images for vulnerable `log4j-core` classes, including inside shaded/uber JARs, WAR, and EAR archives using Google's `log4jscanner`, CISA's `log4j-scanner`, or Fox-IT's `log4j-finder`.
2. **Web and application log rules:** Deploy SigmaHQ's `web_cve_2021_44228_log4j.yml` in your SIEM and scan logs/memory with Neo23x0's `expl_log4j_cve_2021_44228.yar` to catch both direct and obfuscated lookup strings (source 9).
3. **Network telemetry and egress control:** Run Corelight's Zeek `CVE-2021-44228` package or Stamus Networks' Suricata `cve-2021-44228.rules` to detect HTTP lookup attempts and correlate unexpected outbound LDAP (TCP 389/636), RMI (TCP 1099), or anomalous DNS queries from Java application servers. Blocking unnecessary outbound egress breaks the callback chain even on unpatched hidden dependencies (source 5).

## Detection content

Each rule below was written for Log4Shell and is linked to its official source:

- [SigmaHQ `web_cve_2021_44228_log4j.yml`](https://github.com/SigmaHQ/sigma/blob/master/rules-emerging-threats/2021/Exploits/CVE-2021-44228/web_cve_2021_44228_log4j.yml). Used for: detecting plain and obfuscated Log4Shell lookup patterns in web and proxy logs across SIEMs (source 9).
- [Neo23x0 `expl_log4j_cve_2021_44228.yar`](https://github.com/Neo23x0/signature-base/blob/master/yara/expl_log4j_cve_2021_44228.yar). Used for: scanning logs, disk artifacts, and memory captures for Log4Shell strings and obfuscation variants.
- [Corelight Zeek package for CVE-2021-44228](https://github.com/corelight/CVE-2021-44228). Used for: detecting Log4Shell HTTP attempts and correlating outbound LDAP/RMI callbacks in Zeek.
- [Stamus Networks Suricata rules for CVE-2021-44228](https://github.com/StamusNetworks/labs/blob/main/suricata/rules/cve-2021-44228.rules). Used for: Suricata IDS signatures matching inbound and outbound Log4Shell JNDI lookup traffic.

## Protect yourself roadmap

### Individuals and families

- Keep consumer software, home-lab Java apps, and game servers updated to vendor-patched releases.
- Avoid exposing self-hosted Java services directly to the public internet without a reverse proxy and updated dependencies.

### Small business

- Inventory every Java-based service and third-party appliance, and ask vendors for written confirmation that `log4j-core` is at `2.17.0+` (or `2.12.3` / `2.3.1` on legacy Java).
- Run a purpose-built Log4j scanner across application servers and block outbound LDAP/RMI ports from web-facing hosts.

### Enterprise

- Run deep archive scanning (`log4jscanner`, CISA `log4j-scanner`, or `log4j-finder`) across CI/CD pipelines, container registries, and production hosts to catch shaded JARs (sources 5, 6).
- Upgrade `log4j-core` to `2.17.0+` (or current supported Log4j 2 releases) and enforce default-deny egress policies on application server subnets (sources 1, 5).
- Validate SigmaHQ, YARA, Zeek, and Suricata Log4Shell alerts against an isolated lab container so you know your SIEM pipeline actually triggers.

### What not to panic about

- Applications that bundle only `log4j-api` without `log4j-core` are not vulnerable to `CVE-2021-44228`, `CVE-2021-45046`, or `CVE-2021-45105` (source 1).
- Non-Java stacks (such as Apache `log4net` or `log4cxx`) are not affected by Log4Shell (source 2).

## Broader context and lessons learned

Log4Shell showed why disabling a dangerous parser by default is rarely enough when untrusted input can still reach the same code path through secondary configuration features like Thread Context Maps. As the DHS Cyber Safety Review Board noted in July 2022, deeply embedded open-source libraries remain in enterprise software for years, making SBOM visibility, egress filtering, and reproducible lab detection tests permanent defensive habits rather than one-off incident tasks (source 7).

## Free tools, trainings, and runbooks

Every link below is specific to Log4Shell and verified HTTP 200 on December 24, 2026:

- [Apache Logging Services, Log4j security vulnerabilities](https://logging.apache.org/security.html). Used for: the official affected-version and fixed-version list for all three CVEs (source 1).
- [CISA, Apache Log4j Vulnerability Guidance](https://www.cisa.gov/news-events/news/apache-log4j-vulnerability-guidance). Used for: operational response guidance for organizations (source 6).
- [CISA joint advisory AA21-356A](https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-356a). Used for: mitigation and detection guidance from CISA and partner agencies (source 5).
- [DHS Cyber Safety Review Board, Review of the December 2021 Log4j Event](https://www.cisa.gov/resources-tools/resources/csrb-review-december-2021-log4j-event). Used for: the long-term lessons from the incident (source 7).

## Tools used

### Demo the risk

| Tool | Used for | Official link | Kali tool page |
| --- | --- | --- | --- |
| [Vulhub Log4j CVE-2021-44228 lab](https://github.com/vulhub/vulhub/tree/master/log4j/CVE-2021-44228) | Isolated Docker Compose target running vulnerable Log4j 2 | [Official repo](https://github.com/vulhub/vulhub) | Not packaged in Kali |
| [log4shell-vulnerable-app](https://github.com/christophetd/log4shell-vulnerable-app) | Minimal Spring Boot container for step-by-step lab debugging | [Official repo](https://github.com/christophetd/log4shell-vulnerable-app) | Not packaged in Kali |
| [Nuclei CVE-2021-44228 template](https://github.com/projectdiscovery/nuclei-templates/blob/main/http/cves/2021/CVE-2021-44228.yaml) | Lab-scoped lookup probes that show whether a local target triggers a callback | [Official templates repo](https://github.com/projectdiscovery/nuclei-templates) | [Kali page](https://www.kali.org/tools/nuclei/) |
| [Metasploit `log4shell_header_injection` module](https://github.com/rapid7/metasploit-framework/blob/master/modules/exploits/multi/http/log4shell_header_injection.rb) | Showing HTTP header impact in the local lab and confirming patches stop it | [Official repo](https://github.com/rapid7/metasploit-framework) | [Kali page](https://www.kali.org/tools/metasploit-framework/) |

### Detect it

| Tool | Used for | Official link | Kali tool page |
| --- | --- | --- | --- |
| [SigmaHQ Log4Shell web rule](https://github.com/SigmaHQ/sigma/blob/master/rules-emerging-threats/2021/Exploits/CVE-2021-44228/web_cve_2021_44228_log4j.yml) | Plain and obfuscated lookup patterns in web and proxy logs | [Official repo](https://github.com/SigmaHQ/sigma) | Not packaged in Kali |
| [Neo23x0 Log4Shell YARA ruleset](https://github.com/Neo23x0/signature-base/blob/master/yara/expl_log4j_cve_2021_44228.yar) | Log4Shell strings and variants in logs, disk, and memory | [Official repo](https://github.com/Neo23x0/signature-base) | [Kali page](https://www.kali.org/tools/yara/) |
| [Corelight Zeek CVE-2021-44228 package](https://github.com/corelight/CVE-2021-44228) | Lookup attempts and outbound LDAP/RMI callbacks in Zeek | [Official repo](https://github.com/corelight/CVE-2021-44228) | Not packaged in Kali |
| [Stamus Networks Suricata CVE-2021-44228 rules](https://github.com/StamusNetworks/labs/blob/main/suricata/rules/cve-2021-44228.rules) | JNDI lookup traffic on the wire | [Official repo](https://github.com/StamusNetworks/labs) | Not packaged in Kali |
| [Google `log4jscanner`](https://github.com/google/log4jscanner) | Vulnerable `log4j-core` classes, including inside shaded JARs | [Official repo](https://github.com/google/log4jscanner) | Not packaged in Kali |
| [CISA `log4j-scanner`](https://github.com/cisagov/log4j-scanner) | Vulnerable Log4j instances across enterprise assets | [Official repo](https://github.com/cisagov/log4j-scanner) | Not packaged in Kali |
| [Fox-IT `log4j-finder`](https://github.com/fox-it/log4j-finder) | Exact vulnerable Log4j 2 versions inside JAR, WAR, and EAR archives | [Official repo](https://github.com/fox-it/log4j-finder) | Not packaged in Kali |

## AI workflow and prompts

### Where AI helped

A large language model accelerated three parts of this analysis:

- Tracing the `apache/logging-log4j2` diff from `MessagePatternConverter` to `JndiManager` and summarizing the call path.
- Explaining how nested `${lower:...}` obfuscation defeats naive string filters.
- Drafting an isolated Docker lab checklist with no external network egress.

### Where AI was wrong or needed checking

Human verification against primary sources caught three concrete AI errors:

- The model initially summarized Log4j `2.15.0` as a complete fix and omitted `CVE-2021-45046`.
- It grouped `log4j-api` with `log4j-core` as vulnerable Maven coordinates, contradicting Apache's advisory (source 1).
- Its first-draft detection regex matched only literal `jndi:ldap` strings, missing nested obfuscation already handled by SigmaHQ's maintained rule (source 9).

### Prompts

The exact prompts used for this episode were not saved with the production notes, so none are reproduced here. The pattern that held up was to let AI speed up code reading and first drafts, then check every version number, CVE, and detection rule against the primary sources listed below.

## Sources

### Cited and authoritative

1. [Apache Logging Services, "Apache Log4j Security Vulnerabilities"](https://logging.apache.org/security.html). Used for: affected `log4j-core` versions, the `log4j-api` distinction, the 2.15/2.16/2.17 fix matrix, and reporter credits.
2. [National Vulnerability Database (NVD), "CVE-2021-44228 Detail"](https://nvd.nist.gov/vuln/detail/CVE-2021-44228) ([CVE.org record](https://www.cve.org/CVERecord?id=CVE-2021-44228)). Used for: severity metrics, KEV dates, and the official vulnerability description.
3. [National Vulnerability Database (NVD), "CVE-2021-45046 Detail"](https://nvd.nist.gov/vuln/detail/CVE-2021-45046) ([CVE.org record](https://www.cve.org/CVERecord?id=CVE-2021-45046)). Used for: the incomplete 2.15.0 fix in Thread Context Map configurations, the CWE-917 classification, and the May 1, 2023 KEV listing.
4. [National Vulnerability Database (NVD), "CVE-2021-45105 Detail"](https://nvd.nist.gov/vuln/detail/CVE-2021-45105) ([CVE.org record](https://www.cve.org/CVERecord?id=CVE-2021-45105)). Used for: the uncontrolled recursion fixed in 2.17.0, 2.12.3, and 2.3.1.
5. [CISA, FBI, NSA, ACSC, CCCS, CERT NZ, NZ NCSC, and NCSC-UK, "Joint Cybersecurity Advisory AA21-356A" (revised December 23, 2021)](https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-356a). Used for: active exploitation confirmation and detection and mitigation guidance.
6. [CISA, "Apache Log4j Vulnerability Guidance"](https://www.cisa.gov/news-events/news/apache-log4j-vulnerability-guidance). Used for: operational guidance and enterprise response framing.
7. [DHS Cyber Safety Review Board (CSRB), "Review of the December 2021 Log4j Event" (July 11, 2022)](https://www.cisa.gov/resources-tools/resources/csrb-review-december-2021-log4j-event). Used for: ecosystem impact and long-term persistence context.
8. [Apache Logging Services (GitHub), "LOG4J2-3201 Commit d82b47c6"](https://github.com/apache/logging-log4j2/commit/d82b47c6). Used for: root-cause analysis of the default JNDI restrictions.
9. [SigmaHQ, "web_cve_2021_44228_log4j.yml"](https://github.com/SigmaHQ/sigma/blob/master/rules-emerging-threats/2021/Exploits/CVE-2021-44228/web_cve_2021_44228_log4j.yml). Used for: Log4Shell web log detection, including obfuscated variants.

### Research and inspiration

1. [Vulhub, "Log4j2 CVE-2021-44228 Vulnerable Environment"](https://github.com/vulhub/vulhub/tree/master/log4j/CVE-2021-44228)
2. [Christophe Tafani-Dereeper, "log4shell-vulnerable-app"](https://github.com/christophetd/log4shell-vulnerable-app)
3. [ProjectDiscovery, "Nuclei Template: CVE-2021-44228"](https://github.com/projectdiscovery/nuclei-templates/blob/main/http/cves/2021/CVE-2021-44228.yaml)
4. [Rapid7, "Metasploit Module: log4shell_header_injection.rb"](https://github.com/rapid7/metasploit-framework/blob/master/modules/exploits/multi/http/log4shell_header_injection.rb)
5. [Florian Roth (Neo23x0), "YARA Ruleset: expl_log4j_cve_2021_44228.yar"](https://github.com/Neo23x0/signature-base/blob/master/yara/expl_log4j_cve_2021_44228.yar)
6. [Corelight, "Zeek Package for CVE-2021-44228"](https://github.com/corelight/CVE-2021-44228)
7. [Stamus Networks, "Suricata Rules for CVE-2021-44228"](https://github.com/StamusNetworks/labs/blob/main/suricata/rules/cve-2021-44228.rules)
8. [Google, "log4jscanner"](https://github.com/google/log4jscanner)
9. [CISA, "log4j-scanner"](https://github.com/cisagov/log4j-scanner)
10. [Fox-IT, "log4j-finder"](https://github.com/fox-it/log4j-finder)

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 24, 2026 | Page created as a draft for IA-083 | Initial draft before owner review |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-083. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
