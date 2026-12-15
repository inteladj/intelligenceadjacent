---
title: "Palo Alto Networks says attackers are trying a PAN-OS login flaw that can crash its firewalls"
date: 2026-12-10
slug: palo-alto-panos-saml-flaw-dec-2026
summary: "On Dec 9, 2026, Palo Alto Networks published CVE-2026-0342, a flaw in how PAN-OS checks the signature on SAML sign-in messages. Someone with no account can send a crafted message that causes a denial of service, and repeated attempts reboot the firewall into maintenance mode; the flaw can also make the firewall send requests to internal services. It affects PA-Series and VM-Series firewalls and Panorama, only where a SAML authentication profile is in use. Cloud NGFW is not affected. The company says it is aware of exploit attempts on unpatched devices without mitigations. CISA added it to the Known Exploited Vulnerabilities catalog on Dec 10, 2026, with a Dec 24, 2026 due date. Several fixed builds are not due until about Dec 16, 2026, so the mitigations matter. No source names an attacker or says whether any attempt succeeded."
youtube: "https://youtu.be/-njG9I_xoMk"
tags:
  - palo-alto-networks
  - pan-os
  - saml
  - denial-of-service
  - exploited-in-the-wild
  - cisa-kev
cve:
  - CVE-2026-0342
severity: High
status: actively exploited
episode: "IA-051"
pillar: Exploited vulnerabilities and patches
updated: 2026-12-15
draft: false
corrections:
  - date: 2026-12-10
    change: Page created for breaking Short IA-051.
    reason: Initial publication
  - date: 2026-12-15
    change: "Added a Dec 15, 2026 update: the advisory for CVE-2026-0342 now shows Updated 2026-12-14 and no expected-date notes, and lists a fixed version for every branch, including the builds this page showed as due about Dec 16, 2026. Added a timeline row and a dated note on the Do this now line. Earlier text is unchanged."
    reason: "New information, re-verified against primary sources on Dec 15, 2026"
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against Palo Alto Networks' own advisory and its machine-readable version, the CVE record, CISA's Known Exploited Vulnerabilities catalog, national cyber agency alerts, and the security news sites that reported on them. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** a flaw in how PAN-OS, the software on Palo Alto Networks firewalls, checks the cryptographic signature on SAML sign-in messages (CWE-347). The company says an unauthenticated user can cause a denial of service "by sending a specially crafted SAML response" or make "unauthorized requests from the firewall to internal services" (source 1).
- **Status:** exploit attempts seen. The company says it "has become aware of exploit attempts on unpatched PAN-OS devices without mitigations applied," and rates exploit maturity as Attacked (source 1). CISA added CVE-2026-0342 to its Known Exploited Vulnerabilities (KEV) catalog on Dec 10, 2026, with a due date of Dec 24, 2026 (source 4).
- **Who:** PA-Series and VM-Series firewalls and Panorama (virtual and M-Series), but only where a SAML authentication profile is configured and in active use. Cloud NGFW is not affected (source 1).
- **Do this now:** check whether any service on the device uses a SAML authentication profile. If one does, upgrade to the fixed build for your branch. If your build is not out yet (several are due about Dec 16, 2026), move those services to a non-SAML profile or turn on the company's Threat Prevention signatures, and limit the management interface and Captive Portal to trusted internal addresses (source 1). (Update Dec 15, 2026: the advisory no longer lists expected dates, so the builds said to be due about Dec 16 are now listed as fixed versions. See the Dec 15, 2026 update under Broader context and lessons learned.)
- **The contrast:** people hear "firewall flaw under attack" and assume a takeover. The advisory describes a crash and forced maintenance mode, plus requests sent to internal services. It does not describe a way to log in to the firewall or run code on it (sources 1, 4).
- **Not said:** who is behind the attempts, when they started, how many devices were targeted, or whether any attempt succeeded. We do not guess.

| 8.3 | Dec 24, 2026 | Dec 16, 2026 |
| --- | --- | --- |
| CVSS 4.0 score, rated High, with the company's highest urgency | CISA KEV due date for US federal agencies | Expected date for several fixed builds still missing |

## Am I affected?

**Palo Alto Networks firewalls and Panorama.** The company says a device is exposed only when both of these are true (source 1):

- At least one SAML authentication profile is configured on the firewall or Panorama.
- That profile is actively used by a service, such as the GlobalProtect portal or gateway (including Clientless VPN), the firewall management interface, Captive Portal, authentication policy rules, or Panorama management login.

Affected versions run across PAN-OS 12.2, 12.1, 11.2, 11.1, and 10.2, plus older unsupported versions. Prisma Access is listed as affected, but the company says its customers get threat-signature profiles by default that mitigate the flaw. Cloud NGFW is not affected (source 1).

The trap is the second condition. A firewall whose VPN uses another login method can still be exposed if an old Captive Portal or management setting on the same device points at a SAML profile.

Home users do not run these products. If your employer, school, or a supplier does, the steps below are theirs to take.

## What happened

The short version: Palo Alto Networks published the advisory on Dec 9, 2026, and said in it that it already knew of exploit attempts. CISA listed the flaw as exploited the next day.

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Dec 5, 2026 | Time of day not published. Customers with Frontier Virtual Patching on PAN-OS 12.2.4 and later get advance coverage. | Palo Alto Networks |
| Dec 9, 2026, 22:20 | Advisory CVE-2026-0342 published, with exploit maturity rated Attacked. | Palo Alto Networks |
| Dec 9, 2026, 22:39 | The CVE record for CVE-2026-0342 is published, with Palo Alto Networks as the numbering authority. | CVE.org |
| Dec 10, 2026, 10:52 | heise online reports attacks on the flaw and says their extent is not known. | heise online |
| Dec 10, 2026, 14:54 | NHS England's cyber team publishes alert CC-4916 and assesses further exploitation as likely. | NHS England Digital |
| Dec 10, 2026 | Time of day not published. The company updates the advisory: fixed build 11.1.6-h43 is released. | Palo Alto Networks |
| Dec 10, 2026 | Time of day not published. Advisory clarifies Threat IDs need SSL decryption only for management-interface SAML. | Palo Alto Networks |
| Dec 10, 2026 | Time of day not published. CISA adds CVE-2026-0342 to KEV, catalog 2026.12.10, due Dec 24, 2026. | CISA |
| Dec 10, 2026, 17:25 | Our check: the KEV feed for catalog 2026.12.10, released at this time, lists CVE-2026-0342. | Our check of CISA's feed |
| Dec 13, 2026, 20:45 | Advisory revision 6 (the advisory page dates it Dec 14): expected dates removed for the remaining versions. | Palo Alto Networks (advisory record) |
| Dec 16, 2026 | Time of day not published. Expected date for several remaining fixed builds, per the advisory. | Palo Alto Networks |
| Dec 24, 2026 | Time of day not published. KEV due date for US federal civilian agencies. | CISA |

Where no time of day is published, we do not invent one. The advisory's machine-readable version gives the initial release as 22:20 on Dec 9, 2026 (source 2). The company has not said when the attempts started.

## Scope and impact

This table keeps what is confirmed apart from what is not known.

| Item | State | Who says so |
| --- | --- | --- |
| No account needed to trigger it | Confirmed by the vendor | Palo Alto Networks; CISA |
| Denial of service; repeated attempts reboot into maintenance mode | Confirmed by the vendor | Palo Alto Networks |
| Firewall can be made to send requests to internal services | Confirmed by the vendor | Palo Alto Networks |
| Login to the firewall or code execution | Not described in the advisory | None |
| Exploit attempts in the wild | Confirmed by the vendor | Palo Alto Networks |
| Any successful attack | Not published | None |
| In CISA KEV | Yes, added Dec 10, 2026, due Dec 24, 2026 | CISA |
| Used in ransomware | Unknown | CISA |
| Attribution | Not known; we do not guess | None |

Maintenance mode matters because a firewall in that state stops doing its normal job. The Centre for Cybersecurity Belgium warns this could mean "significant disruption of network connectivity, VPN services and security operations" (source 7).

## Technical breakdown

**What SAML is, in plain words.** SAML (Security Assertion Markup Language) is a single sign-on standard. Instead of the firewall checking your password itself, a separate identity provider does the login and sends back a signed message, called a SAML response, that vouches for who you are. The firewall is supposed to check that signature before trusting the message.

**What goes wrong.** Palo Alto Networks classes CVE-2026-0342 as CWE-347, improper verification of a cryptographic signature (sources 1, 3). The advisory says a specially crafted SAML response sent by an unauthenticated user can cause a denial of service or unauthorized requests from the firewall to internal services. CISA's KEV entry uses the same description (source 4). Neither explains how the response is crafted, and we do not publish exploit details.

**Why requests to internal services matter.** Those requests come from the firewall itself, and internal systems often trust traffic from it. The advisory does not say which internal services can be reached this way.

```text
CVE:            CVE-2026-0342
Product:        PAN-OS (PA-Series, VM-Series, Panorama virtual and M-Series)
Type:           CWE-347, improper verification of cryptographic signature (SAML)
Rating:         High, CVSS 4.0 8.3; vendor urgency Highest; exploit maturity Attacked
Precondition:   a SAML authentication profile configured and in active use
Not affected:   Cloud NGFW
CISA KEV:       added Dec 10, 2026 (catalog 2026.12.10); due Dec 24, 2026
Credit:         Rotem Bar (internal reporter), Hadrian and OpenAI (per the vendor)
```

**Fixed builds.** The full table is in the advisory (source 1). A few examples by branch:

| Branch | Fixed build (examples) | Still due about Dec 16, 2026 |
| --- | --- | --- |
| PAN-OS 12.2 | 12.2.4-h5 | None listed |
| PAN-OS 12.1 | 12.1.10-h7, 12.1.11-h1 | 12.1.4-h16, 12.1.7-h16 |
| PAN-OS 11.2 | 11.2.7-h26, 11.2.16-h4 | 11.2.4-h26, 11.2.10-h20, 11.2.13-h7 |
| PAN-OS 11.1 | 11.1.6-h43, 11.1.16-h8 | 11.1.4-h41, 11.1.7-h15, 11.1.10-h39, 11.1.13-h19 |
| PAN-OS 10.2 | 10.2.10-h46, 10.2.18-h16 | 10.2.7-h42, 10.2.13-h30, 10.2.16-h15 |

The advisory also lists upgrade paths to a later fixed build on the same branch (for example, 11.1.16-h8 for most 11.1 releases) when your own hotfix is not out yet (source 1).

## Detection and indicators

Palo Alto Networks has not published indicators of compromise for this flaw. These are defensive checks, not proof of an attack:

- **Inventory SAML use.** Check every authentication profile of type SAML, then every place one is assigned: GlobalProtect portals and gateways, the management interface, Captive Portal, authentication policy rules, and Panorama management (source 1).
- **Look for unexplained reboots.** A firewall or Panorama that restarted unexpectedly, or came up in maintenance mode, deserves a closer look, given what the advisory says repeated attempts do (source 1).
- **Watch traffic from the firewall.** Look for requests from the firewall's own addresses to internal services it does not normally contact.
- **Threat Prevention hits.** If you enabled the company's Threat IDs 510056, 510059, and 510060, review their alerts. The company's Dec 10, 2026 update says SSL decryption is needed for them only when inspecting SAML traffic to a management interface (including a management profile on a dataplane interface), not for GlobalProtect portal, gateway, or Clientless VPN traffic (source 1).

> The official reference for every fixed build, mitigation, and Threat ID is the advisory at security.paloaltonetworks.com/CVE-2026-0342. US federal agencies follow the KEV entry and CISA's BOD 26-04 guidance.

## Protect yourself roadmap

### Individuals and families

1. You do not need to do anything on your own devices. These are business firewalls.
2. If your work VPN suddenly stops connecting, it may be an outage on your employer's side. Report it to your IT team instead of trying workarounds.

### Small business

1. Ask your IT provider or managed service provider in writing whether you run a Palo Alto Networks firewall or Panorama, and whether any login on it uses SAML.
2. If it does, ask them to confirm the fixed build or, until it ships, the mitigation they applied.

### Enterprise

1. Find every PA-Series and VM-Series firewall and Panorama, including lab and standby units, and record the PAN-OS version and every SAML authentication profile in use (source 1).
2. Upgrade to the fixed build for your branch, or to the later fixed build the advisory lists for your branch when yours is not out yet (source 1).
3. Until then, the company's mitigations are: move GlobalProtect portals and gateways, management login, Captive Portal, and authentication policy rules to a non-SAML profile; or enable Threat IDs 510056, 510059, and 510060. Per the company's Dec 10, 2026 update, SSL decryption is required for them only on SAML traffic to a management interface, not for GlobalProtect or Clientless VPN (source 1).
4. Restrict the management interface and Captive Portal to trusted internal IP addresses. The company and the Centre for Cybersecurity Belgium both say this is only a partial fix (sources 1, 7).
5. Prisma Access customers who still need an update should contact the company's support or account team (source 1).

### What not to panic about

- **"Attackers can take over the firewall."** The advisory describes a crash, forced maintenance mode, and requests to internal services. It does not describe logging in or running code.
- **"Every Palo Alto Networks device is hit."** Only devices with a SAML profile in active use are exposed, and Cloud NGFW is not affected.
- **"A named company was breached."** No victim has been named, and no source says any attempt succeeded.

## Broader context and lessons learned

Sign-in features sit on the edge of the network by design. A VPN portal has to accept messages from strangers before it knows who they are, so any flaw in how those messages are checked is reachable by anyone who can see the portal.

This is not the first SAML problem in PAN-OS. In 2020, Palo Alto Networks fixed CVE-2020-2021, an authentication bypass in PAN-OS SAML login under certain settings (source 11). The 2026 flaw is a different weakness with a different effect, but the lesson is the same: the code that checks a signature is security-critical.

Edge devices are a steady target. Help Net Security reported this flaw alongside exploited flaws in other vendors' network gear in the same week (source 8). Patching closes this flaw, but it does not show what happened before the patch, so reviewing reboots and outbound traffic belongs next to upgrading. We will add a dated update if the company publishes more about the attempts or confirms a successful attack.

> **Update Dec 15, 2026 (the advisory no longer lists expected dates):** Palo Alto Networks' [advisory for CVE-2026-0342](https://security.paloaltonetworks.com/CVE-2026-0342) now shows "Updated 2026-12-14," and its change timeline ends with "2026-12-14: Remove ETA for remaining versions." The advisory's machine-readable record logs that revision at Dec 13, 2026, 20:45 UTC, and gives a current release date of Dec 14, 2026, 04:42 UTC. Earlier revisions removed expected dates as builds were released (for example "Removed ETA for 11.1.6-h43 as the version is released" on Dec 10).
>
> The advisory now lists a fixed version for every branch with no expected-date notes, including the builds our table above shows as "still due about Dec 16, 2026": 12.1.4-h16 and 12.1.7-h16, 11.2.4-h26, 11.2.10-h20 and 11.2.13-h7, 11.1.4-h41, 11.1.7-h15, 11.1.10-h39 and 11.1.13-h19, and 10.2.7-h42, 10.2.13-h30 and 10.2.16-h15. We read the advisory only. We did not check the company's software download portal. The rest is unchanged: exploit attempts are reported, the KEV due date is Dec 24, 2026, and the SAML profile exposure conditions and mitigations still apply.

## Free tools, trainings, and runbooks

- [Palo Alto Networks security advisory CVE-2026-0342](https://security.paloaltonetworks.com/CVE-2026-0342). Affected and fixed builds, exposure conditions, mitigations, and Threat IDs.
- [Palo Alto Networks CSAF for CVE-2026-0342](https://security.paloaltonetworks.com/csaf/CVE-2026-0342). Machine-readable advisory for patch tooling.
- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog). The listing and due date.
- [OWASP SAML Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SAML_Security_Cheat_Sheet.html). Why SAML signature checks matter, for defenders and developers.
- [OASIS SAML 2.0 Technical Overview](https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html). How SAML single sign-on works.

## Sources

### Cited and authoritative

1. [Palo Alto Networks, "CVE-2026-0342 PAN-OS: Improper Signature Validation Vulnerability" (published Dec 9, 2026, updated Dec 10, 2026)](https://security.paloaltonetworks.com/CVE-2026-0342). Used for: the unauthenticated denial of service and requests to internal services; repeated attempts reboot into maintenance mode; "aware of exploit attempts on unpatched PAN-OS devices without mitigations applied"; exploit maturity Attacked; CVSS 4.0 8.3, urgency Highest; affected products and the SAML exposure conditions; Cloud NGFW not affected; Prisma Access note; fixed builds and ETAs of Dec 16; mitigations and Threat IDs; Frontier Virtual Patching coverage from Dec 5; credits.
2. [Palo Alto Networks, CSAF for CVE-2026-0342](https://security.paloaltonetworks.com/csaf/CVE-2026-0342). Used for: initial release Dec 9, 2026, 22:20 UTC; revision history.
3. [CVE.org, CVE-2026-0342 record](https://www.cve.org/CVERecord?id=CVE-2026-0342). Used for: published Dec 9, 2026, 22:39 UTC; CWE-347; CVSS 4.0 8.3.
4. [CISA, Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog). Used for: CVE-2026-0342 added Dec 10, 2026 in catalog 2026.12.10; due Dec 24, 2026; ransomware use Unknown; forensic triage No; the KEV description (checked in the feed released Dec 10, 2026, 17:25 UTC).
5. [NVD, CVE-2026-0342](https://nvd.nist.gov/vuln/detail/CVE-2026-0342). Used for: the NVD record linked from the KEV entry.
6. [NHS England Digital, "Active Exploitation of Vulnerability CVE-2026-0342 in Palo Alto Network's PAN-OS," CC-4916 (Dec 10, 2026)](https://digital.nhs.uk/cyber-alerts/2026/cc-4916). Used for: published Dec 10, 2026, 14:54 UTC; the national CSOC assesses further exploitation as likely.
7. [Centre for Cybersecurity Belgium, "Warning: High-Severity Denial of Service Vulnerability in Palo Alto Networks PAN-OS Under Active Exploitation Attempts" (Dec 10, 2026)](https://ccb.belgium.be/advisories/warning-high-severity-denial-service-vulnerability-palo-alto-networks-pan-os-under). Used for: possible disruption of connectivity, VPN services and security operations; restricting access is only a partial mitigation.
8. [Help Net Security, "Fortinet, F5 and Palo Alto Networks confirm attacks on their products" (Dec 10, 2026)](https://www.helpnetsecurity.com/2026/12/10/fortinet-f5-palo-alto-attacks-confirmed/). Used for: the company has not said whether any attempt succeeded; same-week context of exploited network gear.
9. [heise online, "Patch now! Attacks targeting Palo Alto firewalls observed" (Dec 10, 2026)](https://www.heise.de/en/news/Patch-now-Attacks-targeting-Palo-Alto-firewalls-observed-11555899.html). Used for: published 10:52 UTC; extent of the attacks and how many succeeded not known; more hotfixes scheduled for Dec 16.
10. [Cyber Security News, "Palo Alto Networks Warns of Active PAN-OS Exploit Attempts That Could Crash Firewalls" (Dec 10, 2026)](https://cybersecuritynews.com/pan-os-exploit-crash-firewalls/). Used for: maintenance mode interrupts the network services the firewall handles; no count of successful attempts.
11. [Palo Alto Networks, "CVE-2020-2021 PAN-OS: Authentication Bypass in SAML Authentication"](https://security.paloaltonetworks.com/CVE-2020-2021). Used for: the 2020 PAN-OS SAML authentication bypass in Broader context.

### Research and inspiration

- [hol.org, "Palo Alto PAN-OS CVE-2026-0342 SAML flaw is exploited, on CISA KEV" (Dec 10, 2026)](https://hol.org/blog/cve-2026-0342-pan-os-saml). Why requests from the firewall are trusted internally; the leftover Captive Portal trap.
- [TSN, "PAN-OS CVE-2026-0342 SAML flaw added to CISA KEV" (Dec 10, 2026)](https://tsnmedia.org/pan-os-saml-cve-2026-0342-kev/). KEV entry wording.
- [CIRCL Vulnerability-Lookup, KEV entry for CVE-2026-0342](https://vulnerability.circl.lu/known-exploited-vulnerabilities-catalog/ba470eb3-db8d-4be8-a2a1-25f1e441ca14). Independent mirror of the KEV entry.
- [AZ Pentest, "Palo Alto PAN-OS SAML Vulnerability: CVE-2026-0342" (Dec 9, 2026)](https://azpentest.com/blog/palo-alto-pan-os-vulnerability-cve-2026-0342/). Plain-language SAML explanation.
- [Daily Security Review, "Palo Alto Warns PAN-OS SAML Flaw CVE-2026-0342 Is Under Attack" (Dec 10, 2026)](https://dailysecurityreview.com/resources/palo-alto-warns-pan-os-saml-flaw-cve-2026-0342-is-under-attack/). Maintenance mode as a loss of traffic handling.
- [exfil.tv, KEV listing coverage (Dec 10, 2026)](https://exfil.tv/story/116964/palo-alto-cloud-ngfw-flaw-exploited-added-to-kev-list). Coverage; its headline names Cloud NGFW, which the advisory lists as not affected.
- [CISA, BOD 26-04 Prioritizing Security Updates Based on Risk](https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk). The directive the KEV entry cites.
- [CISA, BOD 26-04 implementation guidance](https://www.cisa.gov/news-events/directives/bod-26-04-implementation-guidance-prioritizing-security-updates-based-risk). Forensic triage requirements cited in the KEV entry.
- [MITRE CWE-347, Improper Verification of Cryptographic Signature](https://cwe.mitre.org/data/definitions/347.html). The weakness class.
- [OWASP SAML Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SAML_Security_Cheat_Sheet.html). Signature validation background.
- [OASIS SAML 2.0 Technical Overview](https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html). How SAML responses work.
- [Palo Alto Networks, CVE-2024-3400 advisory](https://security.paloaltonetworks.com/CVE-2024-3400). Earlier exploited GlobalProtect flaw, for context on edge-device targeting.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 10, 2026 | Page created for breaking Short IA-051. | Initial publication |
| Dec 15, 2026 | Added a Dec 15, 2026 update: the advisory for CVE-2026-0342 now shows Updated 2026-12-14 and no expected-date notes, and lists a fixed version for every branch, including the builds this page showed as due about Dec 16, 2026. Added a timeline row and a dated note on the Do this now line. Earlier text is unchanged. | New information, re-verified against primary sources on Dec 15, 2026 |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-051. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with Palo Alto Networks, CISA, or any organization named here.

Times on this page are UTC only. Update Dec 15, 2026: added a dated update on the advisory removing its remaining expected dates, plus one timeline row, checked on Dec 15, 2026. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
