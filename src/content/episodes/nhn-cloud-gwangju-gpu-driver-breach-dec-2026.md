---
title: "NHN Cloud says a GPU driver flaw let attackers into its Gwangju region: what is confirmed, and what is not"
date: 2026-12-07
slug: nhn-cloud-gwangju-gpu-driver-breach-dec-2026
summary: "NHN Cloud says an outsider reached a container in its Gwangju region through a vulnerability in Nvidia GPU drivers and installed malware. Some customer instances on the affected hypervisor showed traces of outside communication. No personal data leak is confirmed, and the flaw, patch status and customer count are not public."
youtube: "https://youtu.be/N3kRuXg_Uvk"
tags:
  - nhn-cloud
  - nvidia
  - gpu-driver
  - hypervisor
  - cloud-provider-breach
  - data-center
cve: []
severity: High
status: under investigation
episode: "IA-024"
pillar: Breaches and incidents
updated: 2026-12-08
draft: false
corrections:
  - date: 2026-12-07
    change: Page created for breaking Short IA-024.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against the company's own notice and the outlets that reported it. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** NHN Cloud, a South Korean cloud provider, posted a notice dated Dec 6, 2026. It says an outsider gained unauthorized access to a container in its Gwangju region through a vulnerability in Nvidia GPU drivers, and installed malware. The Gwangju region is home to South Korea's National AI Data Center.
- **Status:** Under investigation. The company says some customer instances on the affected hypervisor showed traces of communication with outside systems, and that no personal data leak has been confirmed so far. It says it blocked the entry path, isolated the node used in the attack, deleted permissions it judged to have leaked, and reported the breach to the Korea Internet & Security Agency (KISA).
- **Exploited?** Yes, by the company's own account of an intrusion, though the flaw itself is unnamed. It has not named the flaw, said whether a fix was in place, or said how many customers were affected.
- **Do this now:** If you run anything in NHN Cloud's Gwangju region, search your logs for the two addresses in the Detection section and contact the company on a match. If you run GPU hosts, compare your driver and container toolkit versions with NVIDIA's bulletins.
- **The contrast:** headlines say the National AI Data Center was hacked. The company's notice says a container in its Gwangju region was compromised, in what the city government calls the private service area. The record does not show a break into public-sector systems.

| Nov 28 | 2 | 0 |
| --- | --- | --- |
| First intrusion attempt, about 20:25 UTC, per NHN Cloud (exact start still under investigation) | Addresses the company asks customers to check | Personal data leaks confirmed so far, per the company |

## Am I affected?

You may be affected if any of these are true:

- You are an NHN Cloud customer with servers, containers or storage in its Gwangju region. The company says it is notifying affected customers individually.
- A vendor, SaaS provider or contractor runs your service on NHN Cloud's Gwangju region. You may not know this, so ask.
- You run GPU servers or GPU containers on your own infrastructure. You are not named in this incident, but the company points at a GPU driver flaw, so your patch level is worth checking.

You are probably unaffected if you do not use NHN Cloud and do not run Nvidia GPU hosts. Gwangju's city government says the public service zone it uses is separated from the private service area where the container sat, and that no public services or citizen data were hit (source 7). That is the city's statement, not the result of an independent test.

Not hearing from the company is not proof that you are clear. The notice says affected customers get separate, individual guidance, and it has not published a count.

## What happened

The short version: NHN Cloud says the first intrusion attempt came at about 05:25 on Nov 29 by the notice's own clock, which converts to about 20:25 on Nov 28 in UTC. Through a vulnerability in some Nvidia GPU drivers, an outsider got into a container in the Gwangju region and installed malware. Some customer instances on the affected hypervisor then showed traces of outside communication.

The company posted its notice on Dec 6 and says it filed the required breach report with KISA. A company official told The Elec that the incident was detected on Dec 5 and reported the next day, which is the company's account of the gap of about a week between the first attempt and the notice (source 3). One outlet, News1, says the company recognized the breach on Dec 6 (source 7). We note the conflict and do not resolve it.

The notice does not say how the attacker got from the container to the hypervisor. The company told one outlet it is still investigating "the specific method of intrusion, the cause, and the extent of the damage" (source 6).

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Nov 28, 2026, 20:25 | First intrusion attempt, about this time. The company says the exact start is still under investigation. | NHN Cloud notice |
| Dec 5, 2026 | Time of day not published. Company detects the incident, per a company official. One outlet says Dec 6. | The Elec; News1 |
| Dec 5, 2026, 05:00 | NHN Payco says personal data on its servers was leaked from about 05:00 to 09:00. | NHN Payco notice |
| Dec 6, 2026 | Time of day not published. Company reports to KISA and posts its notice. | NHN Cloud notice; The Elec |
| Dec 6, 2026, 07:00 | NHN Payco says it recognized the security incident at about this time. | NHN Payco notice |
| Dec 6, 2026, 23:05 | Yonhap publishes the first report of the notice. | Yonhap News |
| Dec 7, 2026, 08:25 | Science ministry says it received the report and is looking into the cause. | Newsis |
| Dec 7, 2026, 09:51 | Gwangju city says its public service zone is separate and not hit. | News1 |
| Dec 8, 2026 | Time of day not published. NHN Payco notice: data on about 5.7 million individual and 360,000 merchant members leaked. | NHN Payco notice |
| Dec 8, 2026, 05:41 | Yonhap quotes an NHN official: NHN Payco's data leak occurred as a result of the NHN Cloud breach. | Yonhap News |

Dates in the Korean sources are local dates. Where no time of day is published, the UTC date could differ by up to a day. We have not found a primary source for the exact time of the notice.

## Scope and impact

This table keeps what is confirmed apart from what is not.

| Item | State | Who says so |
| --- | --- | --- |
| Unauthorized access and malware installation in the Gwangju region | Confirmed by the company | NHN Cloud notice |
| Container compromised through Nvidia GPU driver vulnerabilities | Company's stated cause | NHN Cloud notice |
| Malware on some hypervisors | Company statement, as quoted by one outlet | Asia Business Daily |
| Some customer instances on the affected hypervisor show outside communication | Confirmed by the company | NHN Cloud notice |
| Personal data leak | Not confirmed so far, per the company | NHN Cloud notice |
| Public-sector services and citizen data | Not affected, per the city government | News1 |
| Which flaw (CVE), driver version, or whether a fix was in place | Not disclosed; company declined to say | The Elec |
| Number of affected customers or instances | Not disclosed | The Elec |
| How the attacker moved from container to hypervisor | Not stated | NHN Cloud notice |
| Who is behind it | No source says | None |
| Link to the NHN Techorus incident in Japan | Not established | None |

One report adds context the company did not state: Hankyoreh says the Gwangju center is run for the science ministry and the city under a 10-year contract, with customers roughly half public sector and half private (source 5). We treat that as reported, not confirmed.

### Separate incident: NHN Techorus and Cygames in Japan

On the same weekend, a different company with the NHN name posted a notice about its own incident. NHN Techorus, a Japan-based hosting company, says it found traces of unauthorized access in a management server inside its data center (source 9). We did not verify how the two companies are related, and neither notice mentions the other.

| Item | State | Who says so |
| --- | --- | --- |
| Unauthorized access traces in a management server | Confirmed by NHN Techorus | NHN Techorus notice |
| Occurred Dec 6, 2026, 09:05 UTC; response began Dec 7, 2026, 04:19 UTC | Company's stated times, converted to UTC | NHN Techorus notice |
| Some customer monitoring and communication services stopped | Confirmed by the company | NHN Techorus notice |
| Entry route identified and blocked | Company says done | NHN Techorus notice |
| Cygames put several games into emergency maintenance, from about 04:20 UTC on Dec 7, 2026 | Cygames says it is checking impact | Game*Spark |
| Any link to NHN Cloud's Gwangju breach, in either Techorus notice | Not established | None |

Later, NHN Techorus posted a second notice. It says it found traces of unauthorized access on a server it uses for operations management, and that it is temporarily stopping all services of its MMDS mail delivery service, starting from 22:00 on Dec 7, 2026 (the notice gives no time zone), with restart timing undecided. The notice does not say whether this is the same access as its first notice, and it does not mention NHN Cloud or the Gwangju region. We keep this out of the video so the two stories do not blur. If a source ties them together, we will add an update here.

## Technical breakdown

The company has not published a CVE, a driver version, an exploit path or a malware sample. We do not guess any of them. We do not attribute the intrusion to any group, and we do not claim it was a "container escape", because the company has not said how the attacker crossed from the container to the hypervisor.

What the record supports, in the order the notice gives it:

| Step | What the company says | What it does not say |
| --- | --- | --- |
| 1. Entry | A container in the Gwangju region was compromised through vulnerabilities in some Nvidia GPU drivers | Which flaw, which driver version, and whether it had a public fix |
| 2. Foothold | An outsider installed malware | What the malware does |
| 3. Reach | Some customer instances on the targeted hypervisor show traces of outside communication | How many, and what was sent |
| 4. Control | An operations management tool had a compromised API, which the company stopped; some permissions were judged to have leaked and were deleted | Which permissions, and what they could reach |

Why a GPU driver matters, as general background and not as the company's account: GPU drivers run with deep access to the host, and containers share the host's kernel and drivers. A weakness at that layer can matter more than a bug in an ordinary app. The NIST container security guide, linked under Research and inspiration, describes this shared-kernel risk in general terms.

Two NVIDIA bulletins are worth reading for your own patch hygiene: the GPU Display Driver bulletin (updated Nov 25, 2026) and the Container Toolkit bulletin from June 2026, which covers a container-to-host boundary issue (sources 11 and 12). No source ties any CVE in either bulletin to this incident.

## Detection and indicators

NHN Cloud published two addresses and asks customers to check for communication with them. These are the only published indicators. They are shown here as the company gave them, and they are not on screen in the video.

| Type | Value | Who published it |
| --- | --- | --- |
| IP address | `84.32.70.155` | NHN Cloud notice |
| IP address | `66.165.226.43` | NHN Cloud notice |

**What to check** (defensive steps; the first two come from the company's notice):

- Search flow logs, firewall logs, proxy logs and DNS logs for the two addresses. Start at or before Nov 28, 2026, 20:25 UTC, because the company says the exact start is still under investigation.
- If you find a match, keep the logs and contact the company. It says it will help analyze the communication history.
- Ask the company in writing whether any of your instances ran on the affected hypervisor, and what guidance applies to you.
- Review recent use of long-lived API keys, instance keys and database passwords for your NHN Cloud resources.
- Inventory GPU driver and container toolkit versions on your own hosts and compare them with NVIDIA's bulletins.

A match is a lead, not proof of data theft. The company says it has not confirmed a personal data leak.

```bash
# Example: search exported plain-text logs for the two published addresses.
# Adjust the path and format to your own logging setup.
grep -rE '84\.32\.70\.155|66\.165\.226\.43' /path/to/exported-logs/
```

**Lure themes to flag** (not confirmed campaigns; expected based on the record): emails or texts saying "your data was leaked in the NHN Cloud breach" that ask you to log in or pay, and fake "security update" messages from a cloud provider.

> **Official path.** The company's notice lists its service operations team for damage reports and questions: support@nhncloud.com, or 1588-7967 (as published in the notice). Use contact details from the notice or the provider's own site, never from a message that reached you unasked.

## Protect yourself roadmap

### Individuals and families

1. Nothing on your own devices needs to change because of this incident. The company says no personal data leak is confirmed.
2. If a service you use says it was affected and sends you guidance, follow it, using only the contact details on that service's own site.
3. Ignore messages that use the news as a lure. Type the service's address yourself instead of clicking.
4. Use unique passwords and multi-factor authentication anyway. It limits the damage from any breach.

### Small business

1. Find out whether any vendor you depend on runs on NHN Cloud's Gwangju region. Ask each one in writing.
2. If you are a direct customer, search your logs for the two addresses and keep what you find.
3. Rotate long-lived keys and passwords for NHN Cloud resources as a precaution, starting with the oldest.
4. Keep records of what you asked and what the company answered.

### Enterprise

1. Search flow, proxy, DNS and firewall logs for both addresses, from before Nov 28, 2026, 20:25 UTC where your retention allows.
2. Ask the company which hosts and hypervisors your workloads shared, whether you are on the notified list, and what the "leaked permissions" were.
3. Rotate API keys, instance keys, service credentials and database passwords. Review identity and access policy changes since Nov 28.
4. Inventory GPU driver and container toolkit versions across every cluster. Check each against NVIDIA's bulletins and set a patch deadline.
5. Revisit isolation assumptions for shared GPU hosts. If a tenant's container can reach the host, treat the host as shared risk.
6. Watch for the science ministry's findings and for any update from the company naming the flaw.

### What not to panic about

- **"The national AI center's research data was stolen."** No source says that. The company reports no confirmed personal data leak, and the city says public services were not hit.
- **"Every Nvidia driver is compromised."** The company has not named the flaw or the driver version. A driver bug is not the same as every driver being unsafe.
- **"Customers' servers were taken over."** The company says some customer instances showed traces of outside communication. It has not said what that communication was.
- **"This is the same attack as the games outage in Japan."** Nothing in either notice says so. See the next section.

## Broader context and lessons learned

Cloud providers are a concentrated target. When a provider's own infrastructure is breached, customers inherit the risk without having made a mistake. The practical lesson is to know where your workloads run, and to be able to ask the provider specific questions.

GPU and AI infrastructure adds a newer layer to the old problem. GPU drivers and container toolkits update on their own schedule, often separate from operating system patching. Several outlets point out that these components are easy to leave behind. That is commentary, not a finding from this case.

The Elec counts this as the third incident involving NHN-affiliated companies since November: NHN Dooray detected an external hacking attempt on Nov 13, and NHN KCP reported unauthorized viewing of 160 sales transaction records after access to a customer inquiry page on Nov 17 (source 3). The Elec does not say they are connected, and neither do we.

The company stated plainly what it knows, listed two indicators, and asked customers to check. The gaps are the story now: the flaw, the fix status and the customer count. We will add an addendum here if the company names the flaw, publishes a count, or updates its notice, if the science ministry publishes findings, if a source links the Japan incident, or if CISA or another authority lists a related vulnerability.

> **Update Dec 8, 2026:** NHN Payco, which runs the Payco payment service, posted a notice dated Dec 8, 2026. It says it recognized a security incident caused by unauthorized access by an outsider on Dec 6, 2026, and that its investigation confirmed customer personal data had been leaked. According to the notice, an external attack on "the infrastructure service the company uses" began at about 05:25 on Nov 29 by the notice's own clock, which is about 20:25 UTC on Nov 28, 2026, the same minute NHN Cloud gave for the first intrusion attempt. The attacker used a software vulnerability to take administrator rights and installed a malicious program in the server management area. In that process, personal data stored on NHN Payco's servers was leaked between about 14:00 and 18:00 on Dec 5 by the notice's own clock, about 05:00 to 09:00 UTC on Dec 5, 2026. The company says it recognized the incident at about 16:00 on Dec 6 by the notice's own clock, about 07:00 UTC.
>
> The notice says the confirmed leak covers the personal data of about 5.7 million individual members and about 360,000 merchant members, and that the leaked items differ by customer. In the notice's table, the common items leaked unencrypted were date of birth, gender, nationality and CI (linking information, Korea's online identity key), and the common items leaked encrypted were name, address, mobile phone number and account number. For additional items covering about 2,000 people, workplace information (company name, department, position, workplace address and workplace phone), source of funds and purpose of transaction were leaked unencrypted, and resident registration numbers and ID-card copy images were leaked encrypted. The company says the encrypted information was leaked in encrypted form and that the key needed to decrypt it was not leaked. It says Payco login information (ID and password), payment passwords and card information were not included in the leaked items.
>
> NHN Payco's notice does not name the infrastructure provider. Yonhap, published at 05:41 UTC on Dec 8, 2026, quoted an NHN official: "We understand that NHN Payco's personal data leak also occurred as a result of the NHN Cloud breach." Yonhap also noted that the first intrusion attempt time NHN Cloud gave matches the start of the external attack in NHN Payco's notice. The wording earlier on this page, that no personal data leak was confirmed so far, was the position in NHN Cloud's notice when this page was published on Dec 7, 2026, and it stays as the record. No source names an attacker. ([NHN Payco notice](https://www.payco.com/noti/personal-info-leakage.nhn), [Yonhap](https://www.yna.co.kr/view/AKR20261208112051017))

## Free tools, trainings, and runbooks

- [NVIDIA, GPU Display Driver security bulletins](https://nvidia.custhelp.com/app/answers/detail/a_id/5821/~/security-bulletin%3A-nvidia-gpu-display-drivers---may-2026). The list of fixed driver versions to compare with your own.
- [NVIDIA, Container Toolkit security bulletin (June 2026)](https://nvidia.custhelp.com/app/answers/detail/a_id/5850/~/security-bulletin%3A-nvidia-container-toolkit---june-2026). The container-side bulletin to check.
- [NIST SP 800-190, Application Container Security Guide](https://csrc.nist.gov/pubs/sp/800/190/final). How containers, hosts and shared kernels fit together, and what to harden.
- [CISA, Cloud Security Technical Reference Architecture](https://www.cisa.gov/resources-tools/resources/cloud-security-technical-reference-architecture). A plain description of shared responsibility in cloud services.
- [CISA, Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog). Check whether a related CVE is later listed as exploited.
- [CISA, Update Software](https://www.cisa.gov/secure-our-world/update-software). Why to turn on automatic updates where you can.
- [CISA, Recognize and report phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing). Confirming an unexpected message through another channel.
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework). A general structure for asset inventory and patching.

## Sources

### Cited and authoritative

1. [NHN Cloud, "[NHN Cloud] Notice on security breach incident and damage" (notice 10363, dated Dec 6, 2026; Korean)](https://www.nhncloud.com/kr/support/notice/10363). Used for: the first intrusion attempt time, the Gwangju container and Nvidia GPU driver statement, the hypervisor customer-instance communication traces, no confirmed personal data leak, the four containment steps, the two addresses and the contact channel.
2. [Yonhap News, "NHN Cloud Gwangju data center hacked... personal data leak unconfirmed" (Dec 7, 2026, 08:05 local, Dec 6, 23:05 UTC; Korean)](https://www.yna.co.kr/view/AKR20261207016800017). Used for: independent confirmation of the notice contents and that it was public by Dec 6, 23:05 UTC.
3. [The Elec, "NHN Affiliates Hit by Series of Cyberattacks, Latest Targets National AI Data Center" (Dec 7, 2026)](https://www.thelec.net/news/articleView.html?idxno=16230). Used for: detection on Dec 5 and the agency report the next day, the company declining to say whether a CVE exists or whether patches were applied, no instance count, the National AI Data Center context, and the earlier NHN Dooray and NHN KCP incidents.
4. [The Kukmin Daily, "Gwangju National AI Data Center Hacked Through GPU Driver Vulnerability" (Dec 7, 2026, 16:29 local, 07:29 UTC; machine-translated English)](https://www.kmib.co.kr/en/article/20261207501029). Used for: the English statement of the hypervisor compromise, the two addresses, the agency report, customer notification and the quoted "no personal data leak" line.
5. [Hankyoreh, "Gwangju national AI data center hacked... GPU driver vulnerability breached" (updated Dec 7, 2026, 15:33 local, 06:33 UTC; Korean)](https://www.hani.co.kr/arti/economy/it/1290862.html). Used for: the Nov 29 to Dec 5 window in local dates, the contract and customer mix as reported, and that some hypervisors were infected.
6. [The Asia Business Daily, "NHN Cloud's Jeonnam Gwangju Data Center Hacked... Customer Services Exposed" (Dec 7, 2026, 09:01 local, 00:01 UTC)](https://view.asiae.co.kr/en/article/IT/2026120708571755172). Used for: the quoted company statement that malware infections in some hypervisors were confirmed and that the method, cause and extent are under investigation.
7. [News1 via Financial News, "Gwangju National AI Data Center hacking attempt... city says no damage to public services" (Dec 7, 2026, 18:51 local, 09:51 UTC; Korean)](https://www.fnnews.com/news/202612071851179435). Used for: the city government's statement that the public service zone is separated and not hit, that the container was in the private service area, and that the company recognized the breach on Dec 6.
8. [Newsis, "Science ministry investigates LG Energy Solution, LG CNS, NHN Cloud breaches" (Dec 7, 2026, 17:25 local, 08:25 UTC; Korean)](https://www.newsis.com/view/NISX20261207_0003899180). Used for: the science ministry receiving NHN Cloud's report, looking into the cause and facts, and possibly forming a joint investigation team.
9. [NHN Techorus, "Notice on unauthorized access to our servers" (Dec 7, 2026; Japanese)](https://nhn-techorus.com/support/detail/QsLiJWT9). Used for: the separate Japan incident: time of occurrence, response start, management server, stopped services and blocked entry route.
    - [NHN Techorus support page, "Notice on unauthorized access to our operations management server" (Japanese)](https://nhn-techorus-support.zendesk.com/hc/ja/articles/65139309710105-%E5%BC%8A%E7%A4%BE%E9%81%8B%E7%94%A8%E7%AE%A1%E7%90%86%E7%94%A8%E3%82%B5%E3%83%BC%E3%83%90%E3%83%BC%E3%81%B8%E3%81%AE%E4%B8%8D%E6%AD%A3%E3%82%A2%E3%82%AF%E3%82%BB%E3%82%B9%E3%81%AB%E9%96%A2%E3%81%99%E3%82%8B%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B). Used for: the later MMDS service stop in the separate Japan incident, starting 22:00 on Dec 7, 2026 (time zone not stated).
10. [Game*Spark, "Cygames titles in emergency maintenance after unauthorized access at the server operator" (Dec 7, 2026; Japanese)](https://www.gamespark.jp/article/2026/12/07/175775.html). Used for: the Cygames maintenance start time, its impact investigation, and that no information-leak status is published.
11. [NVIDIA, "Security Bulletin: NVIDIA GPU Display Drivers - May 2026" (updated Nov 25, 2026)](https://nvidia.custhelp.com/app/answers/detail/a_id/5821/~/security-bulletin%3A-nvidia-gpu-display-drivers---may-2026). Used for: what NVIDIA's driver bulletin lists, as a patch-check pointer. No source ties any listed CVE to this incident.
12. [NVIDIA, "Security Bulletin: NVIDIA Container Toolkit - June 2026"](https://nvidia.custhelp.com/app/answers/detail/a_id/5850/~/security-bulletin%3A-nvidia-container-toolkit---june-2026). Used for: the container-to-host bulletin, as a patch-check pointer only. No source ties it to this incident.
13. [NHN Payco, "Personal information leak notice and apology" (registered Dec 8, 2026; Korean)](https://www.payco.com/noti/personal-info-leakage.nhn). Used for: the Dec 8, 2026 update: the attack start on the infrastructure service it uses, admin rights taken through a software vulnerability and malware installed, the Dec 5, 2026 leak window, recognition on Dec 6, 2026, about 5.7 million individual and 360,000 merchant members, the unencrypted and encrypted leaked items, the encryption key not leaked, and login, payment password and card information not leaked.
14. [Yonhap News, "NHN Payco hack leaks personal data of 5.7 million... payment information not included" (Dec 8, 2026, 14:41 local, 05:41 UTC; Korean)](https://www.yna.co.kr/view/AKR20261208112051017). Used for: the Dec 8, 2026 update: the NHN official's statement that NHN Payco's personal data leak occurred as a result of the NHN Cloud breach, and that the two start times match.

### Research and inspiration

- [Chosun Biz, "Hackers breach NHN Cloud data center; personal data leak unconfirmed"](https://biz.chosun.com/en/en-it/2026/12/07/BEHFKES4TZHHHFL4YZSZWVYYKI/). English summary of the notice.
- [The Herald Business, "NHN Cloud's Gwangju data center hacked; extent of damage under investigation"](https://biz.heraldcorp.com/article/10961109). English summary of the notice.
- [ZDNet Korea, NHN Cloud Gwangju data center hack](https://zdnet.co.kr/view/?no=20261207090646). Korean trade press summary.
- [IT Chosun, NHN Cloud Gwangju region hack, GPU vulnerability exploited](https://it.chosun.com/news/articleView.html?idxno=3000000002711). Korean trade press summary.
- [Boancheck, NHN Cloud Gwangju region GPU driver breach](https://boancheck.com/news/nhn-cloud-gwangju-region-gpu-driver-breach). Checklist for customers and a timeline of the company's other notices that week.
- [GBHackers, "Hackers Exploit NVIDIA GPU Driver Vulnerability to Breach NHN Cloud Data Center"](https://gbhackers.com/hackers-exploit-nvidia-gpu-driver-vulnerability/). Secondary English summary.
- [Chip Dispatch, "Nvidia GPU Driver Flaw Hits NHN Cloud Data Center"](https://chipdispatch.com/articles/nvidia-gpu-driver-flaw-let-hackers-into-nhn-cloud-s-gwangju-data-center). Secondary English summary.
- [Automaton, Cygames emergency maintenance](https://automaton-media.com/articles/newsjp/20261207-483249/). Japanese gaming press on the maintenance.
- [SAVEPOINT, Cygames maintenance and the NHN Techorus incident](https://savepoint.news/news/cygames-maintenance-nhn-tecolas-breach-hwwb5f). Japanese press summary.
- [NVIDIA Product Security, 2026 bulletin index](https://github.com/NVIDIA/product-security/blob/main/2026/README.md). The full list of 2026 NVIDIA bulletins.
- [NIST SP 800-190, Application Container Security Guide](https://csrc.nist.gov/pubs/sp/800/190/final). Background on container isolation.
- [CISA, Cloud Security Technical Reference Architecture](https://www.cisa.gov/resources-tools/resources/cloud-security-technical-reference-architecture). Background on shared responsibility.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 7, 2026 | Page created for breaking Short episode IA-024. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-024. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

Times on this page are UTC only. Update Dec 8, 2026: added the NHN Payco personal data leak as a dated addendum, with timeline rows and two sources, checked against the NHN Payco notice of Dec 8, 2026 and Yonhap (published 05:41 UTC, Dec 8, 2026) at 13:55 UTC on Dec 8, 2026. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
