---
title: "5.7 million Payco users exposed: how the NHN Cloud breach reached a payment app"
date: 2026-12-11
slug: nhn-cloud-payco-breach-dec-2026
summary: "NHN Payco says personal data on about 5.7 million individual members and about 360,000 merchant members left its servers on Dec 5, 2026, after an attack on the infrastructure service it uses. An NHN official ties the leak to the NHN Cloud breach that began with a GPU driver flaw in Gwangju. Logins, payment passwords and card data were not taken. Other NHN Cloud customers have since disclosed leaks that Korean outlets tie to the same breach. The flaw, the full path, the total scope and the attacker are not public."
youtube: "https://youtu.be/un54ZOiLfsI"
tags:
  - nhn-payco
  - nhn-cloud
  - nvidia
  - gpu-driver
  - cloud-provider-breach
  - data-breach
  - south-korea
cve: []
severity: High
status: under investigation
episode: "IA-029"
pillar: Breaches and incidents
updated: 2026-12-11
draft: false
corrections:
  - date: 2026-12-11
    change: Page created for long-form episode IA-029.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, Korean-to-English translation checks, timeline cross-checking, and claim checking against both companies' notices and the outlets that reported them. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice. This page expands the IA-024 breaking Short and its notes page.

## TL;DR

- **What:** NHN Payco, which runs the Payco payment app in South Korea, says personal data on about 5.7 million individual members and about 360,000 merchant members left its servers on Dec 5, 2026. Its notice says the attack hit "the infrastructure service the company uses." An NHN official told Yonhap the leak happened as a result of the NHN Cloud breach, which NHN Cloud says began with vulnerabilities in some NVIDIA GPU drivers in its Gwangju region.
- **Status:** Under investigation. The Financial Supervisory Service began an on-site inspection of NHN Payco on Dec 8, 2026. The science ministry is investigating NHN Cloud. Nobody has named the flaw, the full path, or the attacker. Since Dec 8, two other NHN Cloud customers have disclosed leaks that Korean outlets tie to the same breach: a shopping service run for SK Telecom, and Kia's online shop. No source gives a total across the provider's customers.
- **Do this now:** If you use Payco, expect convincing scam texts and calls that know your birth date and that you are a customer. Payco says it never asks for passwords, verification codes or account details by phone or text, and its notices about this leak contain no links. If you run workloads on NHN Cloud, search your logs for the two addresses under Detection. If you use the Kia online shop or SK Telecom's T deal service, read the notice you received. If you run GPU hosts anywhere, patch drivers and container toolkits on a deadline.
- **The contrast:** people assume a payment app breach means its app or login system was cracked. The record points one layer down, at the cloud it runs on, and a driver underneath that. Payco says logins, payment passwords and card data were not taken.

| 5.7M | 360,000 | ~2,000 |
| --- | --- | --- |
| Individual members whose data leaked, per NHN Payco | Merchant members whose data leaked (a separate count, not added to the first) | People whose workplace, source-of-funds and encrypted ID data also leaked |

## Am I affected?

You may be affected if any of these are true:

- You have a Payco account as an individual. Payco is sending text notices from Dec 8, 2026 and has a lookup page you can reach after logging in on its own site or app.
- You accept payments through Payco as a merchant. Representative and settlement account details are in the merchant data.
- You run servers, containers or storage on NHN Cloud. Other customers have since disclosed leaks that Korean outlets tie to the same breach, and the provider says it is still working out the scope. As of Dec 8, 2026, the company said no impact was confirmed at two of its other Korean data centers.
- You have an account on the Kia online shop, or you used SK Telecom's T deal shopping service. Their operators have disclosed leaks (see What happened). Check the notice you received for the items that apply to you.
- You run GPU servers or GPU containers on your own infrastructure. You are not named in this incident, but the stated entry point is a GPU driver flaw.

You are probably unaffected if you have never used Payco, the Kia online shop or T deal, and do not run workloads on NHN Cloud.

Not getting a text is not proof you are clear. Use the lookup on Payco's own site or app, typed in yourself, rather than a link in any message.

## What happened

The short version, in UTC: NHN Cloud logged a first intrusion attempt at about 20:25 on Nov 28, 2026. NHN Payco's notice gives the same minute for the start of the attack on its infrastructure service. Data on Payco's servers left over about four hours on Dec 5. Payco says it found out at about 07:00 on Dec 6, and disclosed on Dec 8.

Korean notices give clock times with no time zone label. We treat them as Korea Standard Time (UTC+9) and convert. Where only a date is published, the UTC date could differ by up to a day.

The link between the two companies rests on statements to reporters, not on Payco's notice. Payco's notice never names NHN Cloud. An NHN official told Yonhap, "We understand that NHN Payco's personal data leak also occurred as a result of the NHN Cloud breach" (source 3). An NHN Cloud official told The Asia Business Daily the same thing in different words (source 5).

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Nov 25, 2026 | Time of day not published. NVIDIA updates its GPU display driver bulletin. No source ties it to this flaw. | NVIDIA; SBS (report) |
| Nov 28, 2026, 20:25 | First intrusion attempt at NHN Cloud; same minute Payco gives for the attack on its provider. | NHN Cloud; NHN Payco |
| Dec 4, 2026 | Time of day not published. Incross (SK Telecom's T deal) says unauthorized commands ran on a server Dec 4 and 5. | Incross, via Chosun Biz |
| Dec 4, 2026, 09:54 | Outsiders reach the Kia online shop's servers through its cloud provider's equipment. Access ends Dec 5 at 10:36. | NHN Commerce notice to customers, as reported |
| Dec 4, 2026, 10:16 | Kia online shop customer data is pulled from its database. It leaves between about 14:29 and 22:31. | NHN Commerce notice to customers, as reported |
| Dec 5, 2026 | Time of day not published. NHN Cloud says it detected the breach. | Hankyoreh |
| Dec 5, 2026, 05:00 | Payco customer data leaves its servers, from about 05:00 to about 09:00. | NHN Payco notice |
| Dec 6, 2026 | Time of day not published. NHN Cloud posts its notice and reports to KISA. | NHN Cloud notice |
| Dec 6, 2026, 07:00 | NHN Payco says it recognized the incident at about this time. | NHN Payco notice |
| Dec 6, 2026, 13:09 | NHN Commerce says its cloud provider told it of the breach. | NHN Commerce notice to customers, as reported |
| Dec 7, 2026 | Time of day not published. Incross says NHN Cloud told it of the breach; it reports to KISA the same day. | Incross, via Chosun Biz |
| Dec 7, 2026, 08:25 | Science ministry says it received NHN Cloud's report and is investigating. | Newsis |
| Dec 8, 2026 | Time of day not published. NHN Payco posts its notice and starts text notices. | NHN Payco notice |
| Dec 8, 2026, 05:41 | Yonhap quotes an NHN official linking the Payco leak to the NHN Cloud breach. | Yonhap News |
| Dec 8, 2026 | Time of day not published. Financial Supervisory Service begins an on-site inspection through Dec 14. | News1 via Financial News |
| Dec 8, 2026, 11:17 | Hankyoreh reports the breach spread from Gwangju to the Pangyo data center. | Hankyoreh |
| Dec 9, 2026, 00:15 | NHN Commerce confirms the Kia online shop data leak. | NHN Commerce notice to customers, as reported |
| Dec 10, 2026, 00:57 | Korean press reports the Incross leak: internal customer identifiers and points records, scale not disclosed. | Chosun Biz |
| Dec 11, 2026 | Time of day not published. NHN Commerce texts Kia shop customers. Two outlets say about 900,000; no official count. | NHN Commerce, via IT Chosun; Newsis; MoneyToday |

**Other customers.** Since Dec 8, two more NHN Cloud customers have disclosed leaks that Korean outlets tie to the same breach. Incross, which runs SK Telecom's T deal shopping service, says that after NHN Cloud told it of the breach on Dec 7, it found unauthorized commands had run on one of its servers on Dec 4 and 5 and that data had left the company. The data was internal customer identifiers and points records (source 17). NHN Commerce, which runs the Kia online shop, told customers on Dec 11 that outsiders got in through its cloud provider's server operations equipment. Exposed were member and login IDs, names, CI, membership numbers, and vehicle data such as vehicle identification and plate numbers. Login passwords, resident registration numbers, bank and card numbers, phone numbers and addresses were not, per the notice (sources 18 and 19).

Two cautions. The notice does not name NHN Cloud, so the tie to this breach is the press's reading and the timing. The 900,000 figure comes from Newsis and MoneyToday (source 20); IT Chosun and other outlets say the scale was not disclosed, so treat the number as reported, not confirmed. No source gives a total across NHN Cloud's customers. NHN told Newsway it is focused on working out the exact damage range (source 22). The Financial Supervisory Service has asked NHN Cloud's financial customers to check themselves and, as of Dec 11, had found no further damage there (source 21).

## What was taken, and what it means

Payco's notice shows a table of "common items" and a row of extra items for about 2,000 people. The table is an image in the notice and does not split individual and merchant members. Korean outlets add a separate merchant list from the company's statement (sources 6 and 13).

| Group | Left unencrypted | Left encrypted | Who says so |
| --- | --- | --- | --- |
| Common items | Date of birth, gender, nationality, CI | Name, address, mobile number, bank account number | NHN Payco notice |
| About 2,000 people | Workplace details (company, department, position, workplace address and phone), source of funds, purpose of transactions | Resident registration number, ID card image | NHN Payco notice |
| Merchants | Representative name, settlement bank and account holder name, business registration number and business name for sole proprietors | Contact phone and email, settlement account number; for some, home address and resident registration number | Digital Daily; Chosun Biz |
| Not taken, per the company | Payco login ID and password, payment password, card data | Decryption keys "confirmed not leaked" | NHN Payco notice |

What the unencrypted items mean:

- **CI (connecting information):** a unique value identity-verification agencies create from a person's resident registration number. Korean services use it to recognize the same person across sites. It cannot log in by itself, but it does not change the way a password can (source 6).
- **Birth date, gender, nationality:** enough to make a scam text feel personal. Combined with the fact that you are a Payco customer, they are the raw material for a convincing message.
- **Workplace, source of funds, transaction purpose:** details financial firms collect for anti-money-laundering customer checks (source 6). They matter most for the about 2,000 people in that row.

Encrypted is not the same as gone. If the keys really stayed safe, the encrypted fields should be unreadable. That depends on the company's statement that the keys were not taken, which we cannot test.

## Technical breakdown

Neither company has published a CVE, a driver version, an exploit path or a malware sample. We do not guess any of them, and we do not attribute the intrusion to anyone.

What the record supports, step by step:

| Step | What the record says | Who says so | What is not said |
| --- | --- | --- | --- |
| 1. Entry | A Gwangju-region container compromised through vulnerabilities in some NVIDIA GPU drivers | NHN Cloud notice | Which flaw, which driver version |
| 2. Host layer | Malware on some hypervisors; traces of outside communication from some customer instances on the affected hypervisor | NHN Cloud notice; Asia Business Daily | How the attacker crossed from container to hypervisor |
| 3. Control | Administrator rights taken through a software vulnerability; malware in the server management area | NHN Payco notice | Which system, and in what order relative to step 2 |
| 4. Spread | The breach spread over the network to the Pangyo data center, where Payco's data sat | Hankyoreh and Asia Business Daily, citing the company | How the network was crossed |
| 5. Exfiltration | Payco data left over about four hours on Dec 5 | NHN Payco notice | Where it went |

Why a GPU driver matters, as general background: a container is meant to isolate a workload, but machine learning workloads need the GPU, so code in the container talks to a driver on the host. That driver runs with deep access to the host kernel. A flaw there can turn a container boundary into a door. The NIST container guide covers the shared-kernel risk in general terms.

**Patch status is reported, not confirmed.** Hankyoreh reports that NHN Cloud had not properly applied the security patch for the exploited driver flaw (source 4). An SBS TV report says NVIDIA released a fix on Nov 25, 2026, and that the provider had not applied it before the attack began days later (source 8). The Register reads the notice the same way, as an inference (source 12). Neither company has said so publicly, and with the flaw unnamed nobody can match it to a specific fix.

The containment steps Payco attributes to the provider: blocked communication with the attackers' outside servers, stopped the compromised management function, isolated the equipment the attack passed through, removed the malware, deleted permissions judged leaked, replaced management accounts and credentials, and patched the exploited vulnerability (source 1).

## Detection and indicators

NHN Cloud published two addresses and asks customers to check for communication with them (source 2). They are the only published indicators.

| Type | Value | Who published it |
| --- | --- | --- |
| IP address | `84.32.70.155` | NHN Cloud notice |
| IP address | `66.165.226.43` | NHN Cloud notice |

**What to check** (defensive steps):

- Search flow, firewall, proxy and DNS logs for both addresses from Nov 28, 2026, 20:25 UTC on, or earlier where retention allows.
- Look for large outbound transfers from database or storage hosts on Dec 5, 2026, between about 05:00 and 09:00 UTC, if you run on NHN Cloud.
- Ask the company in writing whether your workloads shared a host or hypervisor with the affected systems, and whether you are on its notified list.
- Inventory GPU driver and container toolkit versions on your own hosts and compare them with NVIDIA's bulletins.

```bash
# Example: search exported plain-text logs for the two published addresses.
# Adjust the path and format to your own logging setup.
grep -rE '84\.32\.70\.155|66\.165\.226\.43' /path/to/exported-logs/
```

> **Lures to expect.** Texts or calls that mention the Payco leak and ask you to tap a link, install an app, confirm a verification code, or "move money to a safe account." Payco says its notices about this incident contain no links, and that it never asks for passwords, verification codes or account details by phone or text.

> **Official path.** Payco's dedicated help line for this incident is 1599-6361 and privacy@payco.com, as published in its notice. Korea's personal information report center can be reached at 118. Use contact details from the official notice or site, never from a message that reached you unasked.

## Protect yourself roadmap

### Individuals and families

1. Check whether you are affected through Payco's own app or site, typed in yourself.
2. Treat any text or call that mentions the leak as suspect. Do not tap links, install apps, or read out codes. Hang up and call the official number yourself.
3. Watch your Payco account and linked bank account for payments, top-ups or transfers you did not make, and report them to the help line.
4. If you are among the about 2,000 people whose ID data was in the extra-items row, be extra careful with anyone claiming to be a bank, an investigator or a regulator.
5. If you have a Kia online shop account, expect messages that mention your car or an order. Do not tap links in them. Use the contact details in the shop operator's own notice.

### Small business

1. If you take payments through Payco, expect fake invoices and fake settlement-change notices that use your real business details. Confirm any change to bank details by calling a number you already have.
2. Tell staff who handle payments that a convincing message may know your business registration number and representative name.
3. If you run anything on NHN Cloud, search your logs for the two addresses and keep what you find.

### Enterprise

1. Search flow, proxy, DNS and firewall logs for both addresses from Nov 28, 2026 on.
2. Ask NHN Cloud which hosts, hypervisors and data centers your workloads shared, and what the "leaked permissions" were. Incross and NHN Commerce both say NHN Cloud told them of the breach, on Dec 7 and Dec 6, so ask whether you are on its notified list rather than waiting.
3. Rotate long-lived API keys, service credentials and database passwords for NHN Cloud resources.
4. Patch GPU drivers and container toolkits on a deadline, the way you patch browsers. Track them separately from operating system updates.
5. Map your provider's providers: which cloud, which region, which data centers, and which shared management planes your critical vendors depend on.

### What not to panic about

- **"Payco passwords and cards were stolen."** The company says login IDs, passwords, payment passwords and card data were not taken.
- **"Every NVIDIA driver is compromised."** No flaw or driver version is named. Patch, but do not assume every GPU host is breached.
- **"6 million people had their ID cards leaked."** Resident registration numbers and ID card images, encrypted, apply to about 2,000 people per the notice.
- **"Everything on NHN Cloud was hit."** Other customers have disclosed leaks, but no source gives a total. As of Dec 8, no impact was confirmed at two of the company's other Korean data centers, and as of Dec 11 the Financial Supervisory Service had found no damage at the provider's financial customers. Ask your provider rather than assume either way.

## Broader context and lessons learned

A breach at a cloud provider is a breach at every customer who trusted it. Payco's users never chose NHN Cloud. They chose a payment app. The lesson is simple to say and hard to do: your data is only as safe as your provider's provider.

By Dec 11 it was no longer one customer. A shopping service run for SK Telecom and the Kia online shop, whose operators the press says use the same cloud provider, have disclosed leaks that the press ties to the same breach. The pattern is the one the lesson predicts: people who never chose the cloud provider learn about the breach from a text.

GPU infrastructure adds a newer layer to that old problem. Drivers and container toolkits often patch on their own schedule, separate from the operating system. If the reported patch gap holds, the window between a fix and an attack was days, not months.

Detection took about a week. NHN Cloud logged the first attempt on Nov 28 and says it detected the breach on Dec 5, the same day the data left. Neither company has explained the gap.

Same group, separate incidents: Yonhap notes that NHN Dooray had a hacking incident in November and that NHN KCP saw unauthorized viewing of 160 sales records on Nov 17 (source 3). No source links them to this breach. LG Energy Solution disclosed a separate cyber incident in Korea the same week; no source links it to NHN Cloud or Payco either. Whether AI tools played any role is not confirmed by any official source.

## Free tools, trainings, and runbooks

- [KISA Personal Information Infringement Report Center](https://privacy.kisa.or.kr/). Report privacy harm in Korea, or call 118.
- [Personal Information Dispute Mediation Committee](https://www.kopico.go.kr/). Where Payco's notice says customers can seek mediation.
- [NVIDIA, GPU Display Driver security bulletins](https://nvidia.custhelp.com/app/answers/detail/a_id/5821/~/security-bulletin%3A-nvidia-gpu-display-drivers---may-2026). Fixed driver versions to compare with your own.
- [NVIDIA, Container Toolkit security bulletin (June 2026)](https://nvidia.custhelp.com/app/answers/detail/a_id/5850/~/security-bulletin%3A-nvidia-container-toolkit---june-2026). The container-side bulletin to check.
- [NIST SP 800-190, Application Container Security Guide](https://csrc.nist.gov/pubs/sp/800/190/final). Containers, hosts and shared kernels, and what to harden.
- [CISA, Cloud Security Technical Reference Architecture](https://www.cisa.gov/resources-tools/resources/cloud-security-technical-reference-architecture). Shared responsibility in cloud services.
- [CISA, Recognize and report phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing). Confirming an unexpected message through another channel.
- [CISA, Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog). Check whether a related CVE is later listed.

## Sources

### Cited and authoritative

1. [NHN Payco, "Notice of personal information leak and apology" (Dec 8, 2026; Korean; full notice at oc.payco.com, notice 5631)](https://www.payco.com/noti/personal-info-leakage.nhn). Used for: the attack start, administrator rights and malware in the server management area, the Dec 5 exfiltration window, the Dec 6 recognition time, the counts, the item table, what was not taken, the decryption key statement, containment steps, text notices without links, the help line and regulator reports.
2. [NHN Cloud, "[NHN Cloud] Notice on security breach incident and damage" (notice 10363, dated Dec 6, 2026; Korean)](https://www.nhncloud.com/kr/support/notice/10363). Used for: the first intrusion attempt, the GPU driver and Gwangju container statement, hypervisor customer-instance traces, the two addresses.
3. [Yonhap News, "NHN Payco hack leaks 5.7 million personal records" (Dec 8, 2026, 05:41 UTC; Korean)](https://www.yna.co.kr/view/AKR20261208112051017). Used for: the NHN official's statement linking the leak to the NHN Cloud breach, the matching start times, the NHN Dooray and NHN KCP incidents.
4. [Hankyoreh, "NHN Payco 6.06 million records leaked... to Pangyo" (updated Dec 8, 2026, 11:17 UTC; Korean)](https://www.hani.co.kr/arti/economy/it/1291093.html). Used for: the company's account that the breach spread from Gwangju to the Pangyo data center; the report that the driver patch was not properly applied; no confirmed impact at two other data centers; other customers being checked; NHN Cloud detecting the breach on Dec 5.
5. [The Asia Business Daily, "Aftershock of the NHN Cloud data center hack... Payco breached too" (Dec 8, 2026, 07:56 UTC; Korean)](https://view.asiae.co.kr/article/2026120816461645201). Used for: an NHN Cloud official linking the Payco leak to the Gwangju breach; Payco reportedly using the Pangyo data center; other customers and affiliates being checked.
6. [Digital Daily, "NHN Payco 5.7 million members' data leaked" (Dec 8, 2026, 04:58 UTC; Korean)](https://www.ddaily.co.kr/page/view/2026120813560004451). Used for: what CI is; workplace, source of funds and transaction purpose as anti-money-laundering checks; the merchant item list.
7. [SBS News, "NHN Payco Hacked, 5.7 Million Personal Information Records Leaked" (Dec 8, 2026, 05:53 UTC)](https://news.sbs.co.kr/english/article.do?news_id=N1008882862). Used for: an English rendering of the notice's timeline, items and statements.
8. [SBS News, TV report on the national data center breach and Payco (Dec 8, 2026, 11:08 UTC; Korean)](https://news.sbs.co.kr/news/endPage.do?news_id=N1008883514). Used for: the report that the provider did not notice the attack for about a week, and the report that an NVIDIA fix from Nov 25 had not been applied (reported, not confirmed).
9. [News1 via Financial News, "Financial Supervisory Service begins on-site inspection" (Dec 8, 2026, 06:17 UTC; Korean)](https://www.fnnews.com/news/202612081517298997). Used for: the on-site inspection of NHN Payco from Dec 8 through Dec 14, 2026.
10. [YTN, "NHN Payco 5.7 million members' data leaked... fallout from the NHN Cloud hack" (Dec 8, 2026, 06:22 UTC; Korean)](https://www.ytn.co.kr/_ln/0102_202612081522121024). Used for: Payco's explanation that access came through NVIDIA GPU driver vulnerabilities in the cloud infrastructure, and from overseas addresses.
11. [BleepingComputer, "Hackers exploit NVIDIA driver flaws in NHN Cloud hypervisor breach" (Dec 7, 2026)](https://www.bleepingcomputer.com/news/security/hackers-exploit-nvidia-driver-flaws-in-nhn-cloud-hypervisor-breach/). Used for: an English summary of NHN Cloud's notice, and that the exploited flaws remain unknown.
12. [The Register, "Korea's national AI datacenter cracked through an insecure Nvidia driver" (Dec 8, 2026, 01:44 UTC)](https://www.theregister.com/security/2026/12/08/koreas-national-ai-datacenter-cracked-through-an-insecure-nvidia-driver/5315179). Used for: National AI Data Center context, "attack relay points", and its inference about unpatched drivers.
13. [Chosun Biz, "NHN Payco breach exposes data of 5.7 million users and 360,000 merchants" (Dec 8, 2026)](https://biz.chosun.com/en/en-it/2026/12/08/UW5H2GZC2BBKLKL7ZVWJYMVZ7E/). Used for: English item lists for individuals and merchants, and regulator reports.
14. [Newsis, "Science ministry investigates LG Energy Solution, LG CNS, NHN Cloud breaches" (Dec 7, 2026, 08:25 UTC; Korean)](https://www.newsis.com/view/NISX20261207_0003899180). Used for: the science ministry's investigation of NHN Cloud and the possible joint investigation team. The LG incidents are separate.
15. [NVIDIA, "Security Bulletin: NVIDIA GPU Display Drivers - May 2026" (updated Nov 25, 2026)](https://nvidia.custhelp.com/app/answers/detail/a_id/5821/~/security-bulletin%3A-nvidia-gpu-display-drivers---may-2026). Used for: where to check driver patch levels. No source ties a listed CVE to this incident.
16. [NVIDIA, "Security Bulletin: NVIDIA Container Toolkit - June 2026"](https://nvidia.custhelp.com/app/answers/detail/a_id/5850/~/security-bulletin%3A-nvidia-container-toolkit---june-2026). Used for: a container-to-host patch-check pointer. No source ties it to this incident.

17. [Chosun Biz, "T deal customer data leaks in fallout from NHN Cloud breach" (Dec 10, 2026, 00:57 UTC)](https://biz.chosun.com/en/en-it/2026/12/10/MIHVK326MZEJTCIQUGTPMTDV2A/). Used for: Incross finding the hack after NHN Cloud told it of the breach on Dec 7; unauthorized commands on Dec 4 and 5; data leaving the company; the customer identifier and points records; KISA and privacy regulator reports; scale not disclosed.
18. [IT Chosun, "NHN Cloud hack widens: damage reaches Kia through NHN Commerce" (Dec 11, 2026, 08:35 UTC; Korean)](https://it.chosun.com/news/articleView.html?idxno=3000000003219). Used for: the NHN Commerce customer notice, its times, the items exposed and not exposed, and that the scale was not disclosed.
19. [eDaily, "NHN Cloud hack fallout: Kia online shop customer data also leaked" (Dec 11, 2026; Korean)](https://www.edaily.co.kr/News/Read?mediaCodeNo=257&newsId=03929446645677536). Used for: a second outlet's reading of the same NHN Commerce notice and its statement that the scale was not disclosed.
20. [Newsis, "NHN Cloud hack fallout: 900,000 Kia online shop customers' data leaked" (Dec 11, 2026, 09:37 UTC; Korean)](https://www.newsis.com/view/NISX20261211_0003906068) and [MoneyToday, "Personal information of 900,000 Kia Shop customers leaked in cyberattack" (Dec 11, 2026, 08:41 UTC)](https://www.mt.co.kr/en/industry/2026/12/11/2026121117270828822). Used for: the reported figure of about 900,000 customers, which the company's own notice does not give.
21. [MTN, "Financial Supervisory Service checks NHN Cloud's financial customers" (Dec 11, 2026, 02:30 UTC; Korean)](https://news.mtn.co.kr/article/2026121110154998898). Used for: the regulator's check of the provider's financial customers and the finding of no further damage there so far.
22. [Newsway, "NHN pushes cloud while the platform recovers: security incidents add pressure" (Dec 10, 2026, 05:15 UTC; Korean)](https://www.newsway.co.kr/news/view?ud=2026121010282907898). Used for: NHN saying it is focused on working out the exact damage range; a second outlet on the Incross leak.

### Research and inspiration

- [Yonhap News Agency (English), urgent report on the Payco leak (Dec 8, 2026)](https://en.yna.co.kr/view/AEN20261208005300320). First English wire alert.
- [Seoul Economic Daily, "Payco Leaks 6.06 Million Records"](https://en.sedaily.com/business/2026/12/08/nhn-payco-says-hacking-leaked-data-of-606-million-members). English summary of the notice.
- [Aju Press, "NHN Payco Reports Data Breach Affecting 5.7 Million Users and 360,000 Merchants"](https://www.ajupress.com/view/20261208143670799). English summary with merchant items.
- [The Kukmin Daily, "Gwangju National AI Data Center Hacked Through GPU Driver Vulnerability"](https://www.kmib.co.kr/en/article/20261207501029). English report on the NHN Cloud notice.
- [The Asia Business Daily (English), "NHN Cloud's Jeonnam Gwangju Data Center Hacked"](https://view.asiae.co.kr/en/article/IT/2026120708571755172). The company's statement on hypervisor malware.
- [The Chosun Daily, "Cloud Vendor Hacks Spread Damage to Client Companies"](https://www.chosun.com/english/industry-en/2026/12/07/665AHBIQB5C53ASSBJEAXDIBMM/). The concentration-risk angle.
- [Chosun Biz, IT infrastructure concentration and chain damage (Korean)](https://biz.chosun.com/it-science/ict/2026/12/08/QXJD4KSORJDNFD3CU3NF7TXQ3I/). Commentary on chain damage across customers.
- [Techtaek, NHN Cloud hypervisor breach fact check (Korean)](https://techtaek.com/nhn-cloud-gwangju-hypervisor-breach-fact-check-openstack-kvm/). Plain explanation of the GPU driver path.
- [Zerowiz Magazine, NHN Cloud Gwangju region breach (Korean)](https://zerowiz.com/magazine/news/2026-12-08-nhn-cloud-hypervisor-nvidia-driver). A list of what is still unknown.
- [NVIDIA Product Security, 2026 bulletin index](https://github.com/NVIDIA/product-security/blob/main/2026/README.md). All 2026 NVIDIA bulletins.
- [NIST SP 800-190](https://csrc.nist.gov/pubs/sp/800/190/final). Background on container isolation.
- [CISA, Cloud Security Technical Reference Architecture](https://www.cisa.gov/resources-tools/resources/cloud-security-technical-reference-architecture). Background on shared responsibility.
- [Personal Information Dispute Mediation Committee](https://www.kopico.go.kr/). Mediation path named in Payco's notice.
- [KISA Personal Information Infringement Report Center](https://privacy.kisa.or.kr/). Korea's privacy report channel.
- [Intelligence Adjacent, IA-024: NHN Cloud's Gwangju GPU driver breach](https://intelligenceadjacent.com/episodes/nhn-cloud-gwangju-gpu-driver-breach-dec-2026/). Our earlier breaking Short and notes on the same breach.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 11, 2026 | Page created for long-form episode IA-029. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-029. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

Times on this page are UTC only. Sources were checked on Dec 8, 2026, and re-checked on Dec 11, 2026, before publication. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
