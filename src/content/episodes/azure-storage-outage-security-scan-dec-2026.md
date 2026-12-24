---
title: "Not hackers, Microsoft says: its own security scan set off an Azure outage that canceled 287 flights"
date: 2026-12-18
slug: azure-storage-outage-security-scan-dec-2026
summary: "Between 17:20 UTC on Dec 13, 2026 and 11:55 UTC on Dec 14, 2026, part of Azure Storage failed across 57 public Azure regions, and services that depend on it failed with it. Microsoft's Post Incident Review says a latent defect in the Host Agent was triggered by one of its own internal, authorized security scans, and a safety design took affected servers offline. Microsoft says it found no evidence of malicious activity or unauthorized access, and customer data durability was not at risk. India's civil aviation ministry says IndiGo canceled 287 flights. Microsoft's updated review of Dec 24, 2026 no longer calls itself Preliminary."
youtube: "https://youtu.be/kutfjbyKCt0"
tags:
  - azure
  - microsoft
  - cloud-outage
  - azure-storage
  - post-incident-review
  - resilience
cve: []
severity: Medium
status: confirmed outage, mitigated; root cause per Microsoft's Post Incident Review, updated Dec 24, 2026
episode: "IA-075"
pillar: Incidents and breaches
updated: 2026-12-24
draft: false
corrections:
  - date: 2026-12-18
    change: Page created for long-form IA-075.
    reason: Initial publication
  - date: 2026-12-24
    change: "Added an Update Dec 24, 2026 entry after the timeline for Microsoft's updated Post Incident Review, which replaced the Preliminary PIR. Updated current-state lines that the updated review changed: the review's status and the Final PIR wording, the service count and list (26 services replaced by 20 service-by-service sections; Azure Synapse Analytics added, Azure DevOps, Azure Elastic SAN and Microsoft Fabric no longer listed), the region scope (57 public Azure regions, no more than 10% of Storage nodes in any one region), the opening impact window (now to 11:55 UTC on Dec 14, 2026), and the repair items (new resilience configuration changes, estimated completion January 2027). Source 1 now cites the updated review."
    reason: "New information, re-verified against Microsoft's updated Post Incident Review on Dec 24, 2026"
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against Microsoft's Post Incident Review for tracking ID YG6T-SK8 (first the Preliminary PIR, then the updated review checked on Dec 24, 2026), Microsoft's own statements, affected companies' status pages, and independent coverage. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** Between 17:20 UTC on Dec 13, 2026 and 11:55 UTC on Dec 14, 2026, a subset of Azure Storage infrastructure failed across multiple Azure public cloud regions. Microsoft says 57 public Azure regions experienced some impact. Its updated review describes the affected services one by one in 20 sections, including Azure Storage, Virtual Machines, SQL Database, Cosmos DB and Key Vault. More than 99.9% of affected data access was back by 04:30 UTC, and the rest by 11:55 UTC on Dec 14 (source 1).
- **Cause, per Microsoft:** a latent software defect in the Host Agent, the service that manages each server's health, made it stop on a subset of servers. Microsoft says "the defect was triggered by one of our internal, authorized security scans." A safety design then took those servers offline until they could be verified as healthy (source 1).
- **Not an attack:** Microsoft says "We found no evidence of malicious activity or unauthorized access." It also says customer data durability was not at risk (source 1).
- **Do this now:** if you run workloads on Azure, set up Service Health alerts, list which of your systems depend on Azure Storage, and know what a storage failover would cost you before you need one (sources 6, 13, 16).
- **The contrast:** early coverage framed this as a bad update, and some people assumed an attack. Microsoft's review says neither: its own authorized security scan hit a bug that was already there, and the scan ended at about 18:25 UTC. Most of the outage was the time it took to recover (sources 1, 3).

| 57 | About 11 hours | 287 |
| --- | --- | --- |
| Public Azure regions Microsoft says experienced some impact | From impact start to 99.9% of data access restored | IndiGo flights canceled on Dec 14, per India's civil aviation ministry |

## Am I affected?

**Probably not anymore. Microsoft says all affected storage was available again by 11:55 UTC on Dec 14, 2026, and that requests retried after recovery completed successfully (source 1).**

- **You use an app or service that went down that weekend:** there is nothing for you to fix. This was not a breach, and Microsoft says customer data durability was not at risk. You do not need to change passwords because of this outage (source 1).
- **You flew, or tried to fly, IndiGo on Dec 14, 2026:** India's civil aviation ministry says 287 flights were canceled. Reporting says passengers were offered a refund or a free rebooking. Check IndiGo's own channels for your booking (sources 7, 8).
- **Your organization runs on Azure:** look at your Service Health history for tracking ID YG6T-SK8. It shows whether your subscriptions were notified. Microsoft's updated review lists affected regions for Storage and for most of the services it describes, and says 57 public Azure regions experienced some impact. It has not published a customer count (sources 1, 15).
- **You use a service that runs on Azure, such as PowerSchool, Snowflake, MongoDB Atlas or Elastic Cloud:** these companies posted their own notices. Check each provider's status history for its own timeline (sources 5, 6, 10).

## What happened

On Sunday, Dec 13, 2026, part of Azure Storage stopped serving requests. Microsoft says a subset of storage infrastructure across multiple public cloud regions failed, and customers whose data sat on the affected servers saw failed storage operations, higher latency or intermittent availability (source 1).

Because so much of Azure is built on storage, the failure spread upward. Microsoft's updated review describes the impact in 20 service-by-service sections: Azure Storage, Azure AI Search, Azure App Service, Azure Application Insights / Log Analytics, Azure Backup, Azure Container Registry, Azure Cosmos DB, Azure Data Explorer, Azure Database for PostgreSQL flexible server, Azure Databricks, Azure Event Hubs / Service Bus, Azure Health Data Services, Azure IoT Hub, Azure Key Vault, Azure Kubernetes Service, Azure Logic Apps, Azure Monitor / Azure Log Analytics, Azure SQL Database / SQL Managed Instance, Azure Synapse Analytics, and Azure Virtual Machines / Virtual Machine Scale Sets (source 1).

During the outage, Microsoft's status updates pointed at the Host Agent, which The Register and others reported is also called RDAgent. Microsoft said it saw "indications of memory corruption" and that a recent software or configuration change might be involved. It said early on that it had found no evidence of a cybersecurity event. The Register's headline summed up the early read as "Bad update, not a cyberattack" (sources 3, 4).

Microsoft's Preliminary Post Incident Review (PIR), posted to its status history this week, gives a different trigger. It says the defect "was triggered by one of our internal, authorized security scans," and that the scan ended at about 18:25 UTC on Dec 13. It says impact after that time "reflects the time needed to recover servers that had already been affected, not further activity from the scan" (source 1).

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Dec 13, 2026, 17:20 | Customer impact begins: storage nodes fail across multiple Azure regions | Microsoft (source 1) |
| Dec 13, 2026, 17:25 | Automated monitoring raises the first storage alert | Microsoft (source 1) |
| Dec 13, 2026, 17:31 | On-call storage engineers are paged and acknowledge within two minutes | Microsoft (source 1) |
| Dec 13, 2026, 18:25 | The internal security scan that triggered the defect ends (approximate) | Microsoft (source 1) |
| Dec 13, 2026, 18:43 | Microsoft begins pausing deployments, starting with storage in all regions | Microsoft (source 1) |
| Dec 13, 2026, 19:15 | A suspected failure mechanism involving the Host Agent is identified | Microsoft (source 1) |
| Dec 13, 2026, 19:20 | Deployments are paused across Microsoft's standard deployment systems | Microsoft (source 1) |
| Dec 13, 2026, 20:11 | A recovery procedure is validated on several affected servers | Microsoft (source 1) |
| Dec 13, 2026, 22:13 | Manual recovery starts; tooling and permission issues delay automation | Microsoft (source 1) |
| Dec 13, 2026, 23:46 | About one third of affected nodes recovered; automated recovery begins at scale | Microsoft (source 1) |
| Dec 14, 2026, 00:07 | PowerSchool posts an SIS disruption it ties to the Azure outage | PowerSchool (source 10) |
| Dec 14, 2026, 02:28 | About 97.8% of affected storage nodes restored | Microsoft (source 1) |
| Dec 14, 2026, 04:30 | More than 99.9% of affected data accessible; about 99% of nodes recovered | Microsoft (source 1) |
| Dec 14, 2026, 05:47 | Extra mitigation largely deployed; new failures back to normal levels | Microsoft (source 1) |
| Dec 14, 2026, 07:45 | PowerSchool marks its SIS disruption resolved | PowerSchool (source 10) |
| Dec 14, 2026, 11:55 | 100% of impacted storage available; all customer impact mitigated | Microsoft (source 1) |
| Dec 14, 2026 | Time of day not published. IndiGo cancels 287 flights, about 12% of its schedule | India's civil aviation ministry (sources 7, 9) |
| Not published | Microsoft posts the Preliminary PIR; we first saw it at 01:54 UTC on Dec 17, 2026 | Microsoft (source 1) |

> **Update Dec 24, 2026:** Microsoft has replaced its Preliminary Post Incident Review for tracking ID YG6T-SK8 with an updated review titled "Post Incident Review (PIR)". The page no longer says "Preliminary", and it no longer says a Final PIR will follow. Our checks of the status history still saw the Preliminary PIR at 01:52 UTC on Dec 24, 2026 and saw the updated review at 13:51 UTC on Dec 24, 2026; Microsoft gives no time for the change. We compared the live page with the Internet Archive copy of the Preliminary PIR saved at 23:42 UTC on Dec 21, 2026. What changed:
>
> - **Root cause:** unchanged. Microsoft still says a latent defect in the Host Agent was triggered by one of its internal, authorized security scans, and that it "found no evidence of malicious activity or unauthorized access." The updated review adds that the defect "has been in the service since it was first created."
> - **Why the scan got through:** Microsoft says that, at the time of the incident, the scan "was treated as an operational security assessment, not a software deployment," so it was "not subject to the same 'safe deployment practices'" used for software deployments. Microsoft says it "has since extended these progressive rollout safeguards to all security scans, including future executions of this scan," starting with a limited scope and expanding progressively, "including across Availability Zones and regions."
> - **After the scan:** the scan ended at about 18:25 UTC on Dec 13, 2026, but "left the host management service in an unstable state, which led a subset of servers to an eventual crash."
> - **Scope:** "Although 57 public Azure regions experienced some impact, no more than 10% of Storage nodes in any one region were affected during the incident." The updated review also lists affected regions for Storage and for most of the services it describes.
> - **Impact window:** the opening line now runs from 17:20 UTC on Dec 13, 2026 to 11:55 UTC on Dec 14, 2026, where the Preliminary PIR's opening line ended at 04:30 UTC. The recovery milestones are unchanged: more than 99.9% of affected data access was restored by 04:30 UTC, and the remaining storage by 11:55 UTC.
> - **Services:** the single list of 26 services is replaced by 20 service-by-service sections, each with its own window and, for most, affected regions: Azure Storage, Azure AI Search, Azure App Service, Azure Application Insights / Log Analytics, Azure Backup, Azure Container Registry, Azure Cosmos DB, Azure Data Explorer, Azure Database for PostgreSQL flexible server, Azure Databricks, Azure Event Hubs / Service Bus, Azure Health Data Services, Azure IoT Hub, Azure Key Vault, Azure Kubernetes Service, Azure Logic Apps, Azure Monitor / Azure Log Analytics, Azure SQL Database / SQL Managed Instance, Azure Synapse Analytics, and Azure Virtual Machines / Virtual Machine Scale Sets. Azure Synapse Analytics is new. Azure DevOps, Azure Elastic SAN and Microsoft Fabric are no longer listed. Microsoft adds that Premium Disk V2 and Ultra Disks were not impacted, and that it replayed affected Log Analytics data and "confirmed no data loss in the reported scope."
> - **Repairs:** a new item says Microsoft is "rolling out configuration changes to make the system more resilient while waiting for the more permanent fix to roll out," with an estimated completion of January 2027. The permanent Host Agent fix is still estimated for April 2027.
>
> This page's current-state lines on the review's status, the service count and list, regions, and the repair items now follow the updated review. Earlier wording is described here. The response timeline is unchanged in the updated review (source 1).

## Scope and impact

Microsoft's updated review says "Although 57 public Azure regions experienced some impact, no more than 10% of Storage nodes in any one region were affected during the incident." It lists the regions where one or more Storage clusters were affected, and gives affected regions for most of the services it describes. It has not published how many customers or servers were affected, and it still describes "a subset" of storage infrastructure. Counts you may see elsewhere, such as a 37-region tally, come from outside trackers, not Microsoft (sources 1, 23).

Named impact, each from the organization itself or from credible reporting:

- **IndiGo:** India's civil aviation ministry says the airline canceled 287 of its 2,253 scheduled flights on Dec 14, 2026, about 12%, affecting 51,264 passengers. It says 31,134 were rebooked and 3,497 chose refunds. IndiGo blamed a global Microsoft outage for problems with its reservation and check-in systems, and The Hindu reports crew scheduling was hit too (sources 7, 8, 9).
- **PowerSchool:** its own status page logged "SIS Service Disruption - Microsoft Azure Outage" from 00:07 to 07:45 UTC on Dec 14, 2026, with intermittent availability of its student information system (source 10).
- **Snowflake, MongoDB and Elastic:** each warned on its status page that services running on Azure could fail, slow down or be unreachable. Network World quotes MongoDB saying affected Atlas clusters "will be unreachable and may reboot continuously" (sources 5, 6).
- **ServiceTitan:** Network World reports it listed login, phones, SMS and scheduling tools among services hit by what it called an Azure third-party provider issue (source 6).

Customer data: Microsoft says "Customer data durability was not at risk" and that the incident "affected access to data." That is the difference between data being unreachable and data being lost (source 1).

## Technical breakdown

This is a reliability failure, not an intrusion. There is nothing here to exploit. The chain Microsoft describes:

1. **The trigger:** one of Microsoft's internal, authorized security scans. Microsoft says comprehensive scanning is part of its proactive work to find and fix weak spots in its platform. It has not said what the scan looked for (source 1).
2. **The defect:** a latent bug in the host management service, the Host Agent, that runs on every server and manages its health. The scan made it stop unexpectedly on a subset of servers. Earlier status updates mentioned "indications of memory corruption" in the agent (sources 1, 3).
3. **The safety design:** the platform takes a server offline when that service stops unexpectedly, "until the server can be verified as healthy." This protects data, but it also means the server stops serving storage requests (source 1).
4. **The spread:** services built on that storage, such as virtual machines and databases, failed or degraded with it (source 1).
5. **The recovery:** each server's agent had to be reset. Microsoft validated a procedure at 20:11 UTC that "cleared the agent's internal state, restarted the agent, and reset server health without requiring a full reboot." It then recovered servers in controlled batches so it "never took additional copies of customer data offline during recovery" (source 1).

Why did recovery take so long? Microsoft names three reasons: the procedure was new, "challenges with recovery tooling and permissions delayed automating it," and the batches were deliberately controlled. In its words: "Scaling recovery took longer than we would like" (source 1).

Geo-redundancy did not help much. During the outage, Microsoft warned that secondary regions for geo-redundant storage were also affected, and that "An unplanned failover can result in data loss because replication between regions is asynchronous." Network World's point: copies in other regions don't protect you from a fault in software that every region runs (source 6).

| Layer | What failed | Who says so |
| --- | --- | --- |
| Trigger | Internal, authorized security scan (ended about 18:25 UTC) | Microsoft (source 1) |
| Server software | Host Agent (RDAgent) stopped on a subset of servers | Microsoft (sources 1, 3) |
| Platform safety | Servers taken offline until verified healthy | Microsoft (source 1) |
| Storage | Failed operations, latency, intermittent availability | Microsoft (source 1) |
| Affected services | 20 service-by-service sections, from Azure Storage to Virtual Machines and Virtual Machine Scale Sets | Microsoft (source 1) |

## Detection and indicators

There are no indicators of compromise, because Microsoft says there was no compromise. What helps is knowing where to look next time:

- **Service Health in the Azure portal:** search your history for tracking ID YG6T-SK8 to see whether your subscriptions were notified and when (source 15).
- **Your own monitoring:** a spike in storage errors or latency that starts at about 17:20 UTC on Dec 13, 2026 and clears by 04:30 to 11:55 UTC on Dec 14 matches this incident (source 1).
- **Dependent vendors:** check each provider's status history for its own window. PowerSchool's ran 00:07 to 07:45 UTC on Dec 14 (source 10).

> If you see posts claiming hackers broke into Azure Storage, Microsoft's position is "We found no evidence of malicious activity or unauthorized access." We found no credible report that contradicts it (source 1).

> Microsoft's updated Post Incident Review of Dec 24, 2026 no longer says a Final PIR will follow. Treat it as Microsoft's current account (source 1).

## Protect yourself roadmap

### Individuals and families

- Nothing to fix. This was an outage, not a breach.
- No password change needed because of it.
- If a booking or payment failed that weekend, check it went through, and contact the company directly through its own site or app.

### Small business

- Turn on Azure Service Health alerts for your subscriptions, so notices come to you by email or text (source 16).
- Write down which of your tools depend on Azure, including indirectly through vendors such as scheduling, payments or student information systems.
- Keep a short offline runbook: who to call, how to take orders or bookings manually, and where you check vendor status.

### Enterprise

- Know your storage redundancy tier (LRS, ZRS, GRS, GZRS) and what failover means for each, including the data-loss caveat Microsoft repeated during this outage (sources 6, 12, 13).
- Decide in advance when you would trigger a customer-managed failover and when you would wait for Microsoft. Practice it (source 14).
- Test restores, not just backups.
- Treat "multi-region" as protection against regional events, not against a shared software fault. For critical paths, consider whether a second provider or an offline fallback is worth its cost (sources 6, 17, 18).
- After an incident, read the PIR and map its timeline against your own alerts. It shows how quickly you knew, compared with Microsoft.

### What not to panic about

- **Your data:** Microsoft says durability was not at risk, and retried requests succeeded after recovery (source 1).
- **Hacking:** Microsoft says it found no evidence of malicious activity or unauthorized access (source 1).
- **Security scanning itself:** Microsoft says its security assurance and compliance scanning continues and that this incident has not reduced security protections. Its fix is to roll out new scans gradually, not to stop scanning (source 1).

## Broader context and lessons learned

Security work and reliability work usually get discussed separately. This incident is a reminder that they share the same machines. A scan meant to find weak spots found one the hard way, and a safety rule meant to protect data made it unreachable (source 1).

What people assume versus what happened:

| What people assumed | What Microsoft says |
| --- | --- |
| Hackers got in | No evidence of malicious activity or unauthorized access |
| A bad update | An internal, authorized security scan triggered a bug that was already there |
| The trigger ran for 11 hours | The scan ended at about 18:25 UTC; the rest was recovery |
| Data was lost | Durability was not at risk; access was the problem |

It also lands at a hard time for Microsoft's cloud. Ars Technica and GeekWire note it came about a month after a global Microsoft 365 outage on Nov 12, 2026. India's aviation regulator had told airlines on Dec 10, 2026 to have alternative systems ready for IT outages, four days before IndiGo's cancellations (sources 4, 5, 7, 11).

Microsoft's repair list, from the PIR:

- The triggering scan has stopped, so the conditions are gone (completed).
- New scans, including future runs of this one, roll out progressively from a limited scope (completed).
- Recovery tooling automation enhanced for broad scenarios (completed).
- Configuration changes to make the system more resilient while the permanent fix rolls out (estimated completion January 2027).
- In the longer term, a permanent fix to the Host Agent, deployed with safe deployment practices (estimated completion April 2027).

Microsoft's updated review of Dec 24, 2026 no longer says a Final PIR will follow (source 1).

## Free tools, trainings, and runbooks

- [Azure status page](https://azure.status.microsoft/en-us/status) and [status history](https://azure.status.microsoft/en-us/status/history/) (sources 1, 19).
- [Azure Service Health overview](https://learn.microsoft.com/en-us/azure/service-health/overview) and [how to create Service Health alerts](https://learn.microsoft.com/en-us/azure/service-health/alerts-activity-log-service-notifications-portal) (sources 15, 16).
- [Azure Storage redundancy](https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy) and [disaster recovery and failover guidance](https://learn.microsoft.com/en-us/azure/storage/common/storage-disaster-recovery-guidance) (sources 12, 13).
- [Initiate a storage account failover](https://learn.microsoft.com/en-us/azure/storage/common/storage-initiate-account-failover) (source 14).
- [Reliability in Azure](https://learn.microsoft.com/en-us/azure/reliability/overview) and the [Well-Architected reliability pillar](https://learn.microsoft.com/en-us/azure/well-architected/reliability/) (sources 17, 18).

## Sources

### Cited and authoritative

1. [Microsoft Azure, "Post Incident Review (PIR) - Azure Storage and dependent services - Failures and unavailability in multiple regions," tracking ID YG6T-SK8 (incident dated Dec 13, 2026; updated review checked Dec 24, 2026, compared with the Preliminary PIR in the Internet Archive copy of Dec 21, 2026)](https://azure.status.microsoft/en-us/status/history/?trackingId=YG6T-SK8). Used for: the impact window, the affected services, the 57 public Azure regions and the 10% per-region limit, the Host Agent defect, the safety design, the security-scan trigger and its end time, the no-evidence finding, data durability, the response timeline, the repair items, and, for the Update Dec 24, 2026, the review's updated status, the scan's exemption from safe deployment practices, the unstable state after the scan, and the January 2027 resilience changes.
2. [Microsoft, "Microsoft responds to Azure storage outage" (Dec 13, 2026)](https://news.microsoft.com/events/microsoft-responds/2026/live-news/). Used for: Microsoft's public restoration statement.
3. [The Register, "Microsoft's latest outage is mostly over" (Dec 13, 2026)](https://www.theregister.com/off-prem/2026/12/13/microsofts-latest-outage-is-mostly-over/5316267). Used for: Microsoft's early status wording on the Host Agent (RDAgent), memory corruption and a suspected recent change, the early no-cybersecurity-event finding, and the "Bad update" headline.
4. [Ars Technica, "A month after declaring 'Code Red,' Microsoft suffers another outage" (Dec 14, 2026)](https://arstechnica.com/gadgets/2026/12/microsoft-cloud-reliability-woes-continue-with-11-hour-azure-outage/). Used for: independent account of the mitigation update, the tooling and permissions delay, and the Nov 12, 2026 Microsoft 365 outage context.
5. [GeekWire, "Microsoft restores Azure storage after outage disrupts flights, school software and business apps" (Dec 13, 2026)](https://www.geekwire.com/2026/microsoft-restores-azure-storage-after-outage-disrupts-flights-school-software-and-business-apps/). Used for: named downstream impact (IndiGo, Snowflake, MongoDB, Elastic, PowerSchool) and the Nov 12, 2026 outage context.
6. [Network World, "Azure outage hits MongoDB, Snowflake, and others as cloud redundancy falls short" (Dec 14, 2026)](https://www.networkworld.com/article/4260337/azure-outage-hits-mongodb-snowflake-and-others-as-cloud-redundancy-falls-short.html). Used for: MongoDB, Snowflake, Elastic and ServiceTitan status wording, and Microsoft's warning about geo-redundant secondaries and unplanned failover data loss.
7. [Reuters via Investing.com, "Microsoft outage hits India's IndiGo, disrupting hundreds of flights" (Dec 14, 2026)](https://www.investing.com/news/stock-market-news/indias-indigo-cancels-over-230-flights-delays-870-due-to-microsoft-service-outage-5084308). Used for: 287 cancellations, 51,264 passengers and the 12% share per the ministry, the Microsoft spokesperson quote, and the regulator's Dec 10, 2026 advisory.
8. [BBC News, "India's biggest airline cancels more than 200 flights after Microsoft outage" (Dec 14, 2026)](https://www.bbc.com/news/articles/cmlyd4k9gk25o). Used for: IndiGo's statement blaming a global Microsoft outage for reservation-system problems, and the refund or rebooking offer.
9. [The Hindu, "IndiGo cancels 287 flights after Microsoft outage" (Dec 15, 2026)](https://www.thehindu.com/news/national/indigo-check-in-systems-restored-after-global-microsoft-azure-outage-says-ministry-of-civil-aviation/article71813260.ece). Used for: the systems hit (check-in, reservation, crew scheduling), rebooking and refund figures, and manual boarding passes.
10. [PowerSchool status page, "SIS Service Disruption - Microsoft Azure Outage" (Dec 13 to 14, 2026)](https://status.powerschool.com/). Used for: PowerSchool's own incident window and wording.
11. [Business Standard, "IndiGo cancels 287 flights after Microsoft outage, over 51,000 affected" (Dec 14, 2026)](https://www.business-standard.com/industry/aviation/microsoft-azure-outage-disrupts-indigo-287-flights-cancelled-moca-126121400517_1.html). Used for: the ministry statement on restored systems and the regulator's Dec 10, 2026 continuity advisory.

### Research and inspiration

12. [Microsoft Learn, "Azure Storage redundancy"](https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy). How LRS, ZRS, GRS and GZRS copies are kept.
13. [Microsoft Learn, "Azure storage disaster recovery planning and failover"](https://learn.microsoft.com/en-us/azure/storage/common/storage-disaster-recovery-guidance). Failover types and the asynchronous-replication caveat.
14. [Microsoft Learn, "Initiate a storage account failover"](https://learn.microsoft.com/en-us/azure/storage/common/storage-initiate-account-failover). Customer-managed failover steps.
15. [Microsoft Learn, "Azure Service Health overview"](https://learn.microsoft.com/en-us/azure/service-health/overview). Where per-subscription incident notices appear.
16. [Microsoft Learn, "Create activity log alerts on service notifications"](https://learn.microsoft.com/en-us/azure/service-health/alerts-activity-log-service-notifications-portal). Setting up Service Health alerts.
17. [Microsoft Learn, "Reliability in Azure"](https://learn.microsoft.com/en-us/azure/reliability/overview). Regions and availability zones.
18. [Microsoft Learn, Well-Architected Framework, "Reliability"](https://learn.microsoft.com/en-us/azure/well-architected/reliability/). Design principles for handling failure.
19. [Azure status page](https://azure.status.microsoft/en-us/status). Microsoft's live status page.
20. [The Indian Express, "Microsoft Azure Outage Live Updates" (Dec 14, 2026)](https://indianexpress.com/article/india/microsoft-azure-outage-live-updates-indigo-flights-cancelled-chennai-airport-passengers-stranded-11004727/). Live reporting; its early cancellation counts differ from the ministry's.
21. [Hindustan Times, "What caused Microsoft's 11-hour Azure outage? Company reveals key fault" (Dec 14, 2026)](https://www.hindustantimes.com/world-news/what-caused-microsoft-outage-11-hour-azure-outage-company-reveals-key-fault-101797243279977.html). Coverage of the pre-PIR mitigation update.
22. [Nacionale, "Was the Azure outage a cyberattack? Microsoft sees no evidence; first review due by December 17" (Dec 14, 2026)](https://www.nacionale.com/en/articles/was-azure-outage-cyberattack-what-caused-it-microsoft-review-due-december-17). Explainer on the cyberattack question before the PIR.
23. [HotFix.News, "Microsoft Azure Storage Outage Hits 37 Regions" (Dec 13, 2026)](https://hotfix.news/2026/12/13/microsoft-azure-storage-outage-37-regions/). Live tracking; the 37-region count is its own tally, not Microsoft's.
24. [policyascode.dev, "Azure Storage outage of 13 December 2026: what to enforce" (Dec 14, 2026)](https://policyascode.dev/blog/azure-storage-outage-december-2026/). Practitioner guardrail ideas written before the PIR.
25. [Intelligence Adjacent, Meta apps global outage notes](https://intelligenceadjacent.com/episodes/meta-apps-global-outage-dec-2026/). Our notes on the separate Meta outage the next day; no source links the two.
26. [Microsoft PIR feedback survey for YG6T-SK8](https://aka.ms/AzPIR/YG6T-SK8). Microsoft's feedback form linked from the PIR.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 18, 2026 | Page created for long-form IA-075. | Initial publication |
| Dec 24, 2026 | Added an Update Dec 24, 2026 entry after the timeline for Microsoft's updated Post Incident Review, which replaced the Preliminary PIR. Updated current-state lines that the updated review changed: the review's status and the Final PIR wording, the service count and list (26 services replaced by 20 service-by-service sections; Azure Synapse Analytics added, Azure DevOps, Azure Elastic SAN and Microsoft Fabric no longer listed), the region scope (57 public Azure regions, no more than 10% of Storage nodes in any one region), the opening impact window (now to 11:55 UTC on Dec 14, 2026), and the repair items (new resilience configuration changes, estimated completion January 2027). Source 1 now cites the updated review. | New information, re-verified against Microsoft's updated Post Incident Review on Dec 24, 2026 |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-075. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with Microsoft, IndiGo, PowerSchool, Snowflake, MongoDB, Elastic, ServiceTitan or any organization named here. Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is exploit guidance.
