---
title: "Czech Interior Ministry cut its whole network after a cyberattack, and the cause is unconfirmed"
date: 2026-12-11
slug: czech-interior-ministry-network-shutdown-dec-2026
summary: "On Dec 10, 2026, the Czech Interior Ministry detected what it called a very serious and forceful cyberattack and disconnected all interconnected systems. The Citizen Portal, the Public Administration Portal and the eDoklady digital ID app went down, and on Dec 11 services that depend on the population register, ID card, travel document and driver's license systems were suspended for the day. The interior minister believes the quick disconnect prevented data theft, but forensics are ongoing and police, cyber authorities and intelligence services are investigating. The ministry says the cause and the originator are not confirmed, and officials gave no attack type. One Czech outlet reports, from one unnamed source, that the NemesIIS flaw (CVE-2026-142748) was used; that is not confirmed. A smaller attempted attack on the Citizen Portal on Nov 29, 2026 took the same three services offline for about two days."
youtube: "https://youtu.be/i5bTOtJQuQQ"
tags:
  - czech-republic
  - interior-ministry
  - government
  - digital-id
  - edoklady
  - outage
  - nemesiis
  - unconfirmed
cve: []
severity: High
status: ongoing; attack type, attacker and cause not confirmed
episode: "IA-058"
pillar: Incidents and breaches
updated: 2026-12-15
draft: false
corrections:
  - date: 2026-12-11
    change: Page created for breaking Short IA-058.
    reason: Initial publication
  - date: 2026-12-15
    change: "Added a Dec 15, 2026 update on the Dec 14, 2026 press conference, as reported by ČTK, Radio Prague International and ISVS.CZ: a probable entry point (a trade union's internet-facing application on police infrastructure, through an account whose password dated from 2014), an indicated link to an earlier undetected intrusion from October 2023 to February 2025, citizen services working, internal systems expected to take weeks, and NemesIIS use still unconfirmed. We found no ministry page. Added a timeline row. Earlier text is unchanged."
    reason: "New information, re-verified against primary sources on Dec 15, 2026"
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against the Czech Interior Ministry's own notices, the Digital and Information Agency's notices, the national cyber agency's alert, and the outlets that covered it. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** the Czech Interior Ministry says it detected a "very serious and forceful" cyberattack on Dec 10, 2026 and disconnected all interconnected systems as a precaution. The Citizen Portal, the Public Administration Portal and the eDoklady digital ID app went down (sources 2, 3, 4, 6, 7).
- **Impact on Dec 11:** services that depend on population registration, ID cards, travel documents and driver's licenses were suspended for the day. The ministry's, police and fire service websites were also down, while emergency phone lines kept working (sources 2, 4, 6, 8).
- **Status:** forensics are ongoing. The interior minister believes the quick disconnect prevented data theft and says the state kept control of its systems. He has not confirmed that no data was taken (sources 3, 7). Update Dec 15, 2026: on Dec 14 the deputy minister named a probable way in, a trade union's internet-facing application on police infrastructure, as reported by ČTK. See the Dec 15, 2026 update under Broader context and lessons learned.
- **Not confirmed:** the attack type, the attacker and the cause. The ministry's own Dec 11 update says the cause and the originator are not yet confirmed. Officials declined to say whether it was ransomware (sources 2, 10, 15).
- **One unconfirmed report:** Deník N reports, citing one unnamed source, that the NemesIIS flaw (CVE-2026-142748) was used. Other outlets say the ministry has not confirmed it (sources 11, 12).
- **Do this now:** if you run Windows web servers, make sure the .NET Framework update from Dec 8, 2026 is installed and the server was restarted. That is good practice whatever the cause turns out to be (sources 13, 16). If you live in Czechia, carry your physical ID card and do not rely only on the eDoklady app (sources 2, 9).
- **The contrast:** a shutdown this wide looks like proof of a data theft or a ransomware infection. Officials describe it as a precaution, and they have not named either (sources 2, 3, 10).

| Dec 11 | 0 | 2 |
| --- | --- | --- |
| Day the Citizen Portal, the Public Administration Portal and eDoklady were still down | Attackers or attack types officials have named | Outages of the same three services in 12 days |

## Am I affected?

**You may be if you live in Czechia or deal with its offices.** The ministry says services that depend on its population register, ID card, travel document and driver's license systems were suspended for Dec 11, offices for foreigners' matters were closed, and municipal offices in several regions limited their services (sources 2, 4, 8, 9).

- **Residents:** ID card and travel document applications are being accepted again, according to the ministry's Dec 11 update. Weddings can go ahead, and the entry in the registers is made once systems are back (source 2).
- **Driver's license matters:** the ministry points to an alternative procedure at municipal offices of extended competence, where the applicant is photographed on site (sources 2, 9).
- **Digital ID users:** the ministry advises carrying the physical ID card and not relying only on electronic documents (sources 2, 9).
- **Everyone else:** nothing in this story needs action from you, unless you run Windows web servers. The NemesIIS link is unconfirmed, but its fix is cheap to check (see Protect yourself).

## What happened

The ministry told the public on Dec 10 that an ongoing attack forced emergency security measures and the temporary disconnection of its systems (sources 1, 9). At a Dec 11 press conference the interior minister said the ministry detected the attack on Thursday afternoon, judged it very serious and forceful, and disconnected all interconnected systems. He said this was the only right procedure, and that the state kept control of the systems (sources 3, 6).

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Nov 29, 2026 | Time of day not published. DIA reports an attempted attack on the Citizen Portal and takes three services offline. | DIA |
| Dec 1, 2026 | Time of day not published. DIA restores the three services after security testing. | DIA |
| Dec 1, 2026 | Time of day not published. DIA's director cites an outdated portal part and a human error for the Nov 29 attack. | Czech Television |
| Dec 8, 2026 | Time of day not published. Microsoft releases the fix for NemesIIS (CVE-2026-142748). | Microsoft, NÚKIB |
| Dec 9, 2026 | Time of day not published. The ministry takes its forms portal offline over serious vulnerabilities, none named. | Ministry via hasici.cz |
| Dec 10, 2026 | Time of day not published. NÚKIB publishes its alert on actively exploited NemesIIS. | NÚKIB |
| Dec 10, 2026 | Time of day not published. The ministry detects the attack and disconnects all interconnected systems. | Interior minister |
| Dec 10, 2026 | Time of day not published. The ministry says on X that emergency measures forced it to disconnect systems. | Ministry via Czech Television |
| Dec 11, 2026 | Time of day not published. Basic registers are restored overnight, the identity authority NIA the next morning. | Interior minister |
| Dec 11, 2026 | Time of day not published. DIA says the Citizen Portal, PVS and eDoklady stay unavailable. | DIA |
| Dec 11, 2026, 10:16 | The ministry posts on X that the cause and the originator are not yet confirmed. | Ministry via ISVS.CZ |
| Dec 11, 2026, 18:20 | Deník N reports, from one unnamed source, that NemesIIS was used. Not confirmed. | Deník N |
| Dec 14, 2026 | Time of day not published. Deputy minister names a probable way in (reported by ČTK); no ministry page found. | ČTK via Deník; Radio Prague International; ISVS.CZ |

The Dec 10 post on X went out shortly before 17:00 UTC, according to Czech Television and hasici.cz. Time of day is not published for the other rows. The minister's phrase was Thursday afternoon, and we do not convert it (sources 9, 14).

**What people assume versus what officials say.**

- **Assumed:** a government that disconnects everything must have lost control or had data stolen.
- **Officials' account:** the shutdown was preventive, the state kept control, and the minister believes the quick disconnect prevented data theft. Forensics are not finished, so this is a belief, not a result (sources 3, 7).

## Scope and impact

This table keeps what is confirmed apart from what is not known.

| Item | State | Who says so |
| --- | --- | --- |
| Ministry network disconnected | Confirmed: all interconnected systems | Interior minister |
| Citizen Portal, Public Administration Portal (PVS), eDoklady | Confirmed unavailable on Dec 11 | DIA |
| Population registration, ID card, travel document and driver's license services | Confirmed suspended for Dec 11 | Ministry, DIA |
| Offices for foreigners' matters | Confirmed closed | Ministry |
| Basic registers and the identity authority NIA | Restored by the morning of Dec 11 | Ministry |
| Police and fire service emergency lines | Working | Police, fire service |
| Data theft | The minister believes none; not confirmed; forensics ongoing | Interior minister |
| Attack type, including ransomware | Not named; officials declined to say | Officials via Biometric Update, The Record |
| Attacker | Not named; "no concrete information" on the source | Interior minister via Reuters |
| Cause | Not confirmed | Ministry |
| NemesIIS as the entry point | Unconfirmed report from one unnamed source | Deník N; Around Prague says not confirmed |

## Technical breakdown

**What is known about how.** Nothing about the mechanism is confirmed. Officials said they are examining several possible attack vectors and gave no technical details, and the investigation has not disclosed how the attackers got in (source 15). The deputy minister said the attackers did not directly target the basic registers or the administrative registry systems. The attack was unusual in the number of operations made in a very short time (sources 3, 6, 7, 10). (Update Dec 15, 2026: a probable entry point was named on Dec 14, 2026, as reported by ČTK. See the Dec 15, 2026 update under Broader context and lessons learned.)

**Why one shutdown reached so far.** The ministry's network was not segmented in a way that could have contained the shutdown, and it still hosts systems that were legally moved to the Digital and Information Agency (DIA). Disconnecting it took out identity services run by another agency, and registers that local authorities rely on for document issuance (sources 3, 10).

**The unconfirmed NemesIIS report.** NemesIIS is the name for CVE-2026-142748, a remote code execution flaw in ASP.NET on .NET Framework that Microsoft fixed on Dec 8, 2026 and that is exploited in the wild. CISA added it to its Known Exploited Vulnerabilities catalog on Dec 9, and the Czech cyber agency NÚKIB warned of exploitation on Dec 10 (sources 13, 16). Deník N says one source well acquainted with public administration IT told it that this flaw was the primary cause. It quotes an outside analyst who reasons that internal systems being affected would suggest the attacker moved from a compromised web server into the internal network. That is the analyst's inference, not a finding (source 11).

What argues for caution: the ministry's own Dec 11 post says the cause is not confirmed, Around Prague reports the ministry is examining several ways the attack could have been carried out, and hasici.cz notes the ministry has not linked its Dec 9 forms-portal shutdown to the Dec 10 attack. The Check Point figure of more than 625,000 attempts to exploit the flaw in 30 hours is a worldwide count of attempts. It does not say how many systems were breached (sources 2, 12, 14).

**No exploit details here.** This page does not describe how to exploit any flaw.

## Detection and indicators

No indicators of compromise for this incident have been published, and the ministry has not said what to look for. Do not treat any list circulating on social media as official.

For administrators who run Windows web servers, these defensive checks apply whatever the cause turns out to be:

- **Check the update.** Confirm the .NET Framework security update released on Dec 8, 2026 is installed on every server that runs ASP.NET applications, and that the server was restarted. NÚKIB warns that in some Windows versions the OS update only offers the fix and the component packages install it, so verify the component packages (source 13).
- **Look for earlier compromise.** Installing the fix may not remove malicious code that arrived before it. Check internet-facing IIS servers for unexpected web shells or new files, and review who logged in since Dec 8 (sources 12, 16).
- **Rotate secrets in the right order.** Hunt for key theft first, then rotate ASP.NET machine keys, as in our notes for IA-036 (source 16).

> Official updates for this incident come from the ministry's X account and mv.gov.cz, and from DIA's notices. Be careful with messages that claim to restore a service or ask you to log in: none of the sources describe a phishing campaign, but outages are a common lure.

## Protect yourself roadmap

### Individuals and families

1. In Czechia, carry the physical ID card. The ministry advises against relying only on electronic documents (sources 2, 9).
2. Postpone non-urgent visits to municipal offices that handle ID cards, travel documents or driver's licenses. Local offices asked residents to put visits off (source 8).
3. Use the ministry's official crisis information line for questions about limited services. Find the number on the ministry's X account, not in a message.
4. Elsewhere, nothing to do. This story is about a government network.

### Small business

1. If you depend on Czech government e-services for filings or identity checks, expect delays and keep copies of the documents you need.
2. If you run Windows web servers, ask whoever manages them whether the Dec 8 .NET Framework update is installed and the servers were restarted.
3. If you use a managed provider, ask for the answer in writing.

### Enterprise

1. **Patch and restart:** install the Dec 8, 2026 .NET Framework security update on servers that run ASP.NET applications, verify the component packages, then restart. Mitigations such as web application firewall rules only reduce exposure (sources 13, 16).
2. **Check before you rotate:** look for earlier compromise on internet-facing IIS servers, then rotate ASP.NET machine keys and other secrets where exposure cannot be ruled out (source 16).
3. **Plan for the shutdown, not just the breach:** the ministry's decision to disconnect everything was the only safe move it had, and it took out services run by another agency. Map which of your systems share a network, and decide in advance which ones you can cut off without stopping essential services (sources 3, 10).
4. **Keep an offline path:** the ministry's workarounds (physical ID, on-site photos, entering weddings later) show what a manual fallback looks like (source 2).

### What not to panic about

- **"Everyone's data was stolen."** The minister believes none was and says forensics are ongoing. Neither claim is confirmed (sources 3, 7).
- **"It was ransomware."** Officials declined to say, and no sources report a ransom note or encryption (source 10).
- **"It was NemesIIS."** One outlet reports it from one unnamed source. The ministry has not confirmed it (sources 2, 11, 12).
- **"A named group or country did it."** No official source names an attacker.
- **"Emergency services were down."** Police and fire service emergency lines kept working (sources 6, 8, 14).

## Broader context and lessons learned

A precautionary shutdown trades availability for safety. It can limit damage while investigators work, but it also shows how much shares one network. Officials say the shutdown reached identity services run by another agency because the ministry network was not segmented and still hosts systems that moved to DIA (sources 3, 10).

This is the second time in 12 days that the Citizen Portal, the Public Administration Portal and eDoklady went offline. On Nov 29, DIA reported an attempted attack on the Citizen Portal and took the three services offline until Dec 1. DIA's director said an outdated part of the portal and a human error in access administration contributed, and that no personal data leaked. We do not connect that incident to this one, and officials have not (sources 5, 9, 10).

The NemesIIS flaw is covered in [IA-035](https://intelligenceadjacent.com/episodes/nemesiis-iis-cve-2026-142748-dec-2026/) and [IA-036](https://intelligenceadjacent.com/episodes/nemesiis-exploited-iis-aspnet-dec-2026/). We mention it here only as an unconfirmed report, and the advice to patch and restart stands on its own.

We will add a dated update if the ministry or NÚKIB names the attack vector or a CVE, an attacker or a data theft is confirmed, or the ministry changes what it has said.

> **Update Dec 15, 2026 (Dec 14 press conference, as reported):** On the evening of Dec 14, 2026, after an emergency meeting of the ministry's crisis team, Deputy Interior Minister Lukáš Klučka named a probable way in. The details below come from the Czech news agency ČTK and outlets that carry it. We found no page on the ministry's own site that describes them, so treat them as reported, not as a ministry document.
>
> - **Entry point.** An application used by a trade union that operates outside the ministry. It ran on a virtual server in police infrastructure and was connected to the public internet ([Radio Prague International](https://english.radio.cz/cyberattack-interior-ministry-systems-came-through-trade-union-app-8905264); [Deník, citing ČTK](https://www.denik.cz/cesko/kyberutok-na-ministerstvo-vnitra-lukas-klucka-odborovy-svaz/)).
> - **The account.** The attacker used an account whose password dated from 2014 and had not been changed until last week. The account was last active in August 2025, then sat idle until the attack ([ISVS.CZ technical summary](https://www.isvs.cz/kyberutok-na-ministerstvo-vnitra-technicky-souhrn/); Radio Prague says the account address dates from 2014).
> - **A link to an earlier intrusion.** Klučka said there are indications that the current attack is connected to an earlier intrusion in which an attacker moved through the ministry's network from October 2023 to February 2025 without being noticed, and which was confirmed in June 2025. ISVS.CZ says logs for most of that period do not exist.
> - **Where things stand.** Citizen services have worked since Monday morning, Dec 14. Internal systems, including the economic system, the case-file system, the personnel system and the secure internet connection, are still down, and the interior minister says rebuilding the internal network will take weeks rather than days (Deník; ISVS.CZ).
> - **Still not confirmed.** Who is behind the attack, whether data was taken (the minister said it probably was not), and whether NemesIIS (CVE-2026-142748) was used. ISVS.CZ also reports that Klučka said the investigation had not yet found traces of agentic AI tools.
> - **Pushback.** On Dec 15, 2026, Aktuálně.cz, citing ČTK, reported that union organizations objected to being linked to the attack, and that one union said police had told it that the protection of personal data may have been compromised ([Aktuálně.cz](https://zpravy.aktualne.cz/domaci/kyberutok-na-vnitro-vedl-pres-server-policejniho-odboroveho-svazu-uvedl-metnar/r~aaa297444013a1e47be702c2a22fb187/)). We do not name any union, and we do not guess at who is responsible.
>
> The sections above that say the way in was unknown describe the position through Dec 11, 2026. The advice to patch and restart IIS and .NET servers stands on its own and does not depend on NemesIIS being the cause.

## Free tools, trainings, and runbooks

- [NÚKIB alert on NemesIIS](https://nukib.gov.cz/cs/infoservis/aktuality/2496-upozorneni-na-nemesiis-aktivne-zneuzivanou-zranitelnost-v-asp-net/). Affected versions, the fix and the restart advice, in Czech.
- [Microsoft's CVE-2026-142748 entry](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748). Official fix and affected products.
- [CISA Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog). Check whether a flaw you run is listed.
- [Our NemesIIS notes, IA-036](https://intelligenceadjacent.com/episodes/nemesiis-exploited-iis-aspnet-dec-2026/). Patch, restart, check for compromise, then rotate keys.

## Sources

### Cited and authoritative

1. [Ministry of the Interior of the Czech Republic, outage notice on mv.gov.cz (Dec 11, 2026)](https://mv.gov.cz/). Used for: the ministry's own statement that emergency measures forced it to disconnect systems.
2. [Ministry of the Interior, update on X (Dec 11, 2026, 10:16 UTC)](https://x.com/vnitro/status/2131332372784177286). Used for: "cause and originator not yet confirmed", what works again, where limits remain, and the ministry's advice to carry a physical ID card.
3. [Ministry of the Interior, press conference on YouTube (Dec 11, 2026)](https://www.youtube.com/watch?v=Df3QDurmJew). Used for: "very serious and forceful", the preventive shutdown of all interconnected systems, state control, the attack not aimed at the basic registers, and the unsegmented network.
4. [Digital and Information Agency (DIA), notice on the Citizen Portal, PVS and eDoklady (Dec 11, 2026)](https://www.dia.gov.cz/cs/aktuality/docasna-nedostupnost-czechpoint-portalu-obcana-pvs-a-edokladu). Used for: the three unavailable services and the list of suspended services.
5. [DIA, notice on the attempted attack on the Citizen Portal (Nov 29, 2026, updated Dec 1)](https://www.dia.gov.cz/cs/aktuality/pokus-o-kyberneticky-utok-na-portal-obcana). Used for: the earlier incident and the restoration after security testing.
6. [Reuters, "Czech ministry pulls services after serious cyberattack, but retains control of systems" (Dec 11, 2026)](https://www.reuters.com/5f374b32b07b/technology/czech-interior-ministry-faces-cyberattack-takes-websites-offline-2026-12-10/). Used for: "very serious and forceful", no concrete information on the source, police investigating, the unusual number of operations, and websites down while emergency services worked.
7. [BleepingComputer, "Czech government shuts down IT systems to contain cyberattack" (Dec 11, 2026)](https://www.bleepingcomputer.com/news/security/czech-government-shuts-down-it-systems-to-contain-cyberattack/). Used for: "very serious and powerful", the named portals, suspended procedures, the minister's belief that the disconnect prevented data theft, and ongoing forensics.
8. [Radio Prague International, Czech service (Dec 11, 2026)](https://cesky.radio.cz/metnar-odstavka-webu-ministerstva-vnitra-je-preventivni-data-nejspis-neunikla-8904973). Used for: the minister's statements, no information on who is behind it, restricted municipal services, and emergency lines.
9. [Czech Television, ČT24, "Vnitro po kyberútoku zprovoznilo základní registry, nefunguje vydávání dokladů" (Dec 11, 2026)](https://ct24.ceskatelevize.cz/clanek/domaci/weby-resortu-vnitra-po-kyberutoku-stale-nefunguji-lide-si-nevyridi-prukazy-380392). Used for: who is investigating, the recovery order, practical advice, the Dec 10 X notice, and the Nov 29 cause given by DIA's director.
10. [Biometric Update, "Czech eDoklady goes offline again after cyberattack prompts network shutdown" (Dec 11, 2026)](https://www.biometricupdate.com/202612/czech-edoklady-goes-offline-again-after-cyberattack-prompts-network-shutdown). Used for: officials declining to give technical details or say whether it was ransomware, the unsegmented shared network, and the Nov 29 outage.
11. [Deník N, "Útočníci státní správu ochromili zřejmě pomocí předem známé chyby v systémech Microsoft" (Dec 11, 2026)](https://denikn.cz/2287574/utocnici-statni-spravu-ochromili-zrejme-pomoci-predem-zname-chyby-v-systemech-microsoft/). Used for: the unconfirmed NemesIIS report and the analyst's inference. Subscriber article; we read the part visible without a subscription.
12. [Around Prague, "NemesIIS flaw: what we know about attacks on Czech state systems" (Dec 11, 2026)](https://aroundprague.cz/en/news/technology/microsoft-patched-the-nemesiis-flaw-two-days-before-the-wave-of-cyberattacks-in). Used for: the statement that the use of NemesIIS has not been confirmed, the Dec 9 forms-portal shutdown, and Check Point's attempt count.
13. [NÚKIB, alert on NemesIIS (Dec 10, 2026)](https://nukib.gov.cz/cs/infoservis/aktuality/2496-upozorneni-na-nemesiis-aktivne-zneuzivanou-zranitelnost-v-asp-net/). Used for: the Dec 10 warning, the Dec 8 .NET Framework update as the fix, and install then restart.
14. [hasici.cz, relaying the ministry's Dec 9 and Dec 10 notices (Dec 11, 2026)](https://www.hasici.cz/zhave-aktuality/Dulezite-informace/Kyberneticky-utok-na-Ministerstvo-vnitra-Resort-pr). Used for: the Dec 9 forms-portal shutdown, its note that no link to Thursday's attack is confirmed, and the timing of the Dec 10 X notice.
15. [The Record from Recorded Future News, "Cyberattack on Czech Interior Ministry disrupts public services nationwide" (Dec 11, 2026)](https://therecord.media/cyberattack-hits-czech-interior-ministry). Used for: the whole network disconnected from the public internet, the early detection, the exceptional speed and volume, no perpetrators, motives or entry point disclosed, officials declining to confirm ransomware, and the second incident in under two weeks.
16. [Intelligence Adjacent, IA-036 notes on NemesIIS (Dec 9, 2026)](https://intelligenceadjacent.com/episodes/nemesiis-exploited-iis-aspnet-dec-2026/). Used for: the CISA listing, the patch-and-restart steps and the key-rotation order.

### Research and inspiration

- [Aktuálně.cz (ČTK), ministry and emergency-service statements](https://zpravy.aktualne.cz/domaci/ministerstvo-vnitra-resi-kyberutok-mimo-provoz-jsou-portaly-pro-obcany/r~aaa293e325c55c84afb4f8584000629e/). Cross-check of the ministry's Dec 11 wording.
- [Deník N, Minuta N, press conference summary](https://denikn.cz/minuta/2286678/). Cross-check of the minister's statements.
- [Deník N, Minuta N, several attack variants under review](https://denikn.cz/minuta/2286939/). Criminal proceedings and non-public details.
- [ISVS.CZ, registers and NIA running, documents still limited](https://www.isvs.cz/kyberutok-na-vnitro-registry-a-nia-bezi-doklady-a-evidence-obyvatel-jsou-stale-omezene/). Recovery status and the time of the ministry's update.
- [Radio Prague International, English service, Dec 10 report](https://english.radio.cz/czech-interior-ministry-shuts-down-online-services-following-cyberattack-8904952). First report of the shutdown.
- [Radio Prague International, English service, Dec 11 report](https://english.radio.cz/cyberattack-disrupts-passport-and-driving-licence-services-czechia-8904955). Services affected.
- [Czech Television, ČT24, Dec 10 report](https://ct24.ceskatelevize.cz/clanek/domaci/stranky-ministerstva-vnitra-zasahl-utok-resort-docasne-odpojil-systemy-380382). NÚKIB spokesperson's comment on ongoing incidents.
- [Deník.cz, questions and answers on documents and data](https://www.denik.cz/cesko/utok-hackeru-ministerstvo-vnitra-kdy-pujdou-weby-obcanka-ridicak/). Cross-check on what remains limited.
- [iDNES.cz, DIA director on the Nov 29 incident](https://www.idnes.cz/zpravy/domaci/reditel-dia-utok-na-portal-obcana-umoznila-neaktualizace-i-lidska-chyba.A261201_230939_domaci_air). Cause of the earlier incident.
- [Czech Television, ČT24, DIA director on the Nov 29 incident](https://ct24.ceskatelevize.cz/clanek/domaci/utok-na-portal-obcana-umoznila-neaktualizace-casti-portalu-uvedl-reditel-dia-380130). Same.
- [Cnews.cz, what we know about the attack](https://www.cnews.cz/clanky/nevyridite-obcanky-ani-ridicaky-vnitro-po-utoku-vypnulo-weby-i-interni-systemy-zridilo-krizovou-linku-co-o-utoku-vime/). Explainer.
- [Intelligence Adjacent, IA-035](https://intelligenceadjacent.com/episodes/nemesiis-iis-cve-2026-142748-dec-2026/). Earlier NemesIIS coverage.
- [Intelligence Adjacent, IA-052](https://intelligenceadjacent.com/episodes/iis-emergency-patch-exploited-dec-2026/). Earlier IIS patch coverage.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 11, 2026 | Page created for breaking Short IA-058. | Initial publication |
| Dec 15, 2026 | Added a Dec 15, 2026 update on the Dec 14, 2026 press conference, as reported by ČTK, Radio Prague International and ISVS.CZ: a probable entry point (a trade union's internet-facing application on police infrastructure, through an account whose password dated from 2014), an indicated link to an earlier undetected intrusion from October 2023 to February 2025, citizen services working, internal systems expected to take weeks, and NemesIIS use still unconfirmed. We found no ministry page. Added a timeline row. Earlier text is unchanged. | New information, re-verified against primary sources on Dec 15, 2026 |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-058. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with the Czech government, Microsoft or any organization named here. Times on this page are UTC only. Update Dec 15, 2026: added a dated update on the Dec 14, 2026 press conference as reported by ČTK, and one timeline row, checked on Dec 15, 2026. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
