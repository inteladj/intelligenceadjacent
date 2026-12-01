---
title: "Patching React2Shell doesn't revoke the keys they already stole"
date: 2026-12-01
slug: react2keys
summary: "CloudSEK reports that React2Keys, an automated campaign exploiting React2Shell (CVE-2025-55182) from Nov 9 to Nov 19, 2026, stole more than 50,000 secrets from more than 19,000 hosts at more than 400 organizations. Patching the app does not revoke stolen credentials or remove a planted SSH key. Update, then rotate secrets, then inspect authorized_keys."
youtube: "https://youtu.be/MYVqqzgokHM"
tags:
  - react
  - nextjs
  - react2shell
  - cve-2025-55182
  - credential-theft
  - actively-exploited
cve:
  - CVE-2025-55182
severity: Critical
status: actively exploited
episode: "IA-008"
pillar: Exploited vulnerabilities and patches
updated: 2026-12-01
draft: false
corrections:
  - date: 2026-12-01
    change: Page drafted (long-form episode; video not yet public).
    reason: Initial draft after source re-check on Dec 1, 2026
  - date: 2026-12-01
    change: Set draft to false; added the public long-form URL and companion Short video IDs.
    reason: Long-form and two Shorts published on Dec 1, 2026
  - date: 2026-12-01
    change: Replaced the long-form and companion Short video IDs after a re-voice of mispronounced names. The previous uploads were removed once the replacements were public and processed.
    reason: Narration re-recorded so names and acronyms use the pronunciation lexicon.
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against primary records. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** CloudSEK reports a fully automated credential-harvesting campaign, which it named React2Keys, built on React2Shell (CVE-2025-55182): unauthenticated remote code execution in React Server Components, including Next.js App Router apps.
- **When:** CloudSEK reconstructed the activity from a recovered dump. Scan tooling goes live at 18:21 UTC on Nov 9, 2026. The last write observed is 06:39 UTC on Nov 19, 2026. That is a roughly ten-day window, not proof the actor stopped everywhere.
- **Scale, per CloudSEK:** more than 50,000 secrets, 19,043 confirmed-vulnerable Next.js hosts, and infrastructure associated with over 400 organizations. CloudSEK says it recovered a 1.9-million-line exfiltration log, per-victim folders, and a toolkit of more than 900,000 files.
- **Do this now:** If a host still ran a vulnerable stack, or did so during that window, treat it as an incident. Patch per current vendor advisories. Rotate every secret that host could reach. Inspect `authorized_keys` for keys you did not place, and review SSH logins, cron, and cloud or AI-platform logs.
- **The contrast:** the assumption is that a year-old, perfect-ten CVE already on CISA's Known Exploited Vulnerabilities list is finished once you ship the vendor patch. CloudSEK's record is that a November 2026 harvest still found thousands of exposed hosts, and that a patch does not revoke stolen secrets or remove a planted SSH key.

| 19,043 | 50,000+ | 06:39 UTC, Nov 19, 2026 |
| --- | --- | --- |
| Confirmed-vulnerable Next.js hosts, per CloudSEK's diamond-model graphic | Secrets stolen, per CloudSEK (its category chart rows sum to 54,118) | Last write observed in the recovered dump, per CloudSEK's timeline graphic |

## Am I affected?

You might be if you run a Next.js App Router app, or another framework that supports React Server Components, and a vulnerable `react-server-dom-*` package (19.0, 19.1.0, 19.1.1, or 19.2.0) was reachable from the internet during the window above, or still is. The React team said an app can be in scope even if you never wrote a custom Server Function, as long as it supports React Server Components.

The original Next.js advisory for the downstream tracking ID, CVE-2025-66478 (later rejected and associated with CVE-2025-55182), said the Pages Router and stable 13.x and 14.x releases were not affected by this RCE. Later RSC issues produced later Next.js patches. If you are unsure which build you run, use the current vendor instructions, not a year-old screenshot.

CloudSEK describes victims across dozens of countries and TLDs, multiple clouds, and both enterprise and small-business infrastructure. It is not a campaign against one sector. CloudSEK also published a country chart and a table of organizations it lists as affected. This page does not repeat those names. They are CloudSEK's report, not on-the-record confirmations from the organizations themselves.

If you only visit websites and do not run the stack, you cannot patch React2Shell from the browser. The practical work sits with the people who operate the app, the host, and the secrets that app can read.

## What happened

The flaw is older than this campaign. The React team disclosed CVE-2025-55182 on Dec 3, 2025, as unauthenticated remote code execution in React Server Components, scored 10.0. CISA added it to the Known Exploited Vulnerabilities catalog on Dec 5, 2025, with a federal due date of Dec 12, 2025. It was still in that catalog as of the Nov 27, 2026 release. Early exploitation, beginning within hours of disclosure, was widely reported in December 2025. That history is context for the vulnerability, not a name for the operator of React2Keys.

CloudSEK published its React2Keys report on Nov 30, 2026 (JSON-LD `datePublished` at first check: 2026-11-30T12:49:16Z). The firm says that after engaging adversary infrastructure it recovered the logs and toolkit above and mapped the lifecycle from target discovery to credential triage, automated with assistance from AI. CloudSEK did not name the operator. This page does not guess.

A source re-check on Dec 1, 2026, found the same campaign facts. CloudSEK had replaced the credential-category graphic; the counts were unchanged. BleepingComputer was unchanged in substance.

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Nov 29, 2025 | The React Server Components flaw is reported via Meta Bug Bounty | React team advisory |
| Dec 3, 2025 | Fix published and CVE-2025-55182 disclosed, CVSS 10.0 | React team; CVE record |
| Dec 5, 2025 | CISA adds CVE-2025-55182 to the KEV catalog, due Dec 12, 2025 | CISA alert; KEV JSON |
| Nov 9, 2026, 18:21 | Fleet scan tooling goes live; orchestration starts queueing targets | CloudSEK timeline graphic |
| Nov 9, 2026, 19:07 | Environment harvesting begins on confirmed-vulnerable hosts | CloudSEK timeline graphic |
| Nov 9 through Nov 18, 2026 | Sustained mass exploitation; 782,643 scan-output files in this window | CloudSEK timeline graphic |
| Nov 19, 2026, 04:56 | Targeted follow-up: SSH keys, private git repos, crypto-linked hosts | CloudSEK timeline graphic |
| Nov 19, 2026, 06:39 | Last write observed in the recovered dump | CloudSEK timeline graphic |
| Nov 30, 2026 | CloudSEK publishes the React2Keys report; BleepingComputer covers it the same day | CloudSEK; BleepingComputer |

A patch applied after 06:39 UTC on Nov 19, 2026, does not retract credentials already stolen or an SSH key already planted.

## Technical breakdown

This section is for defenders, not an exploit recipe. We will not describe payload shape, request construction, or a copy-paste detection bypass.

| Stage | What CloudSEK describes | ATT&CK reference (defensive label) |
| --- | --- | --- |
| Discover | Poll six public Certificate Transparency logs every three minutes, deduplicate by registrable domain, fingerprint for Next.js; about 3% pass | T1595 Active Scanning; T1596.003 Search Open Websites/Domains (certificate transparency) |
| Initial access | Unauthenticated use of CVE-2025-55182 against a reachable Server Action / RSC route, with attacker code running in the Node.js process | T1190 Exploit Public-Facing Application |
| Collection | Read environment variables and known secret files (`.env*`, cloud credential files, SSH keys, Kubernetes service-account tokens) | T1552 Unsecured Credentials; T1082 System Information Discovery |
| Credential access and pivot | Cloud metadata and workload identity (including temporary AWS credentials and Azure managed-identity tokens), live database connections, git archives, GitHub org-wide secret search, secrets-manager gateway credentials | T1552; T1526 Cloud Service Discovery; T1213 Data from Information Repositories |
| Command and control / resource development | Stolen cloud tokens used to fund more scanning, including workers in stolen cloud accounts | T1583 Acquire Infrastructure; T1078 Valid Accounts |
| Persistence | The actor's SSH public key appended to `authorized_keys`, so patching the app does not remove access | T1098.004 SSH Authorized Keys |
| Defense-minded note on AI | CloudSEK says AI services were used to validate and rank already-stolen keys, and that stolen Claude Code OAuth tokens were used to run inference billed to the victim. It is not saying a model invented a new exploit. | Not a separate ATT&CK stage; keep the claim scoped to CloudSEK |

CloudSEK also describes related toolkit modes, including an Odoo path and a WordPress chain. Those paths are not the spine of this page. A separate November 2026 campaign, React2STEAL, used GitHub Actions to scan for React2Shell. Nobody in the sources we cite has merged that campaign with React2Keys, and neither do we.

## Detection and indicators

CloudSEK published a Sigma rule for the SSH public key it says this campaign plants, including a comment label, `bluelocale-foothold`. The key material is in CloudSEK's appendix; this page does not reprint it. Hunt from the primary report.

```text
Defender checks (CloudSEK plus ordinary host hygiene, not a complete IOC pack):
  - Unexpected keys in ~/.ssh/authorized_keys, including the CloudSEK-published IOC
  - Unexpected SSH logins and new cron jobs after Nov 9, 2026
  - Unusual cloud identity use: new temporary keys, IRSA / EKS Pod Identity / Azure managed-identity traffic, new IAM users, Bedrock access changes, unexpected instance or Lambda deployments
  - Unusual AI-platform usage, including Claude Code or other provider traffic the team did not start
  - Stolen GitHub tokens used for org-wide code search; unexpected git archives leaving a host
  - A secrets-manager gateway credential that was readable from the app
What this page will not do:
  - Recite exploit requests or payload bytes
  - Treat "we had no static cloud key" as a clean bill of health
```

CloudSEK also offers an exposure check at [exposure.cloudsek.com/react2keys](https://exposure.cloudsek.com/react2keys). That is CloudSEK's tool, not a substitute for your own logs or for rotation.

## Protect yourself roadmap

### Individuals and families

1. If you only visit websites, you cannot patch this from the browser. The people who run the site and its host have to do the work.
2. If you run a hobby or personal Next.js App Router app, check its React Server Components and Next.js versions against the current vendor advisories and upgrade if needed.
3. If that app had environment secrets, cloud keys, AI provider keys, or a deploy key, rotate them after you patch, then check `authorized_keys`.
4. If a site you use asks you to rotate a password or token, follow that site's instructions from a bookmark, not from an unexpected email.

### Small business

1. Inventory internet-reachable Next.js App Router apps and other RSC-enabled frameworks. Confirm versions and patch if a vulnerable build is still up.
2. Treat any host that was vulnerable during Nov 9 through Nov 19, 2026, as an incident: patch, then rotate secrets, then inspect SSH keys and login history.
3. Rotate at least cloud keys, AI provider keys, database credentials, payment and registrar tokens, messaging tokens, GitHub or GitLab tokens, and any vault gateway credential the app could read.
4. Do not stop at "we never stored a static cloud key." Review workload identity, managed-identity use, and recent cloud and AI-platform logs.
5. Treat this as a credential incident, not only a CVE ticket. Unexpected SSH keys and unusual AI bills are in scope.

### Enterprise

1. Inventory Next.js and other RSC deployments, including forgotten preview and marketing sites, against current vendor patched versions.
2. Open an incident for previously exposed hosts, not only currently vulnerable ones. Stolen credentials and planted SSH keys survive the patch.
3. Rotate secrets in the list above, plus any secrets manager the app could open, and review GitHub org audit logs for unexpected code search or token use.
4. Hunt for the CloudSEK SSH IOC and for unknown keys in `authorized_keys`. Review cron, SSH logs, and any later use of harvested SSH credentials. CloudSEK described a 74-entry target list built from those credentials and had not confirmed a follow-on stage at the time of the report.
5. In cloud accounts: look for unusual temporary credentials, new IAM users, Bedrock model-access changes, and unexpected Lambda or VM deployments, including workers that may have been used to scan someone else.
6. Reduce blast radius going forward: non-root app users, per-app secrets, no shared hosts across unrelated apps, tightly scoped IAM roles.

### What not to panic about

You do not need to assume every Next.js site was hit. CloudSEK's filter says only about 3% of fingerprinted domains passed as Next.js, and exposure still depends on a vulnerable, reachable build. You do not need a name for the operator to clean up. A completed patch ticket is not, by itself, evidence that secrets and SSH access are clean. Do not merge this campaign with every other React2Shell story, including React2STEAL, unless a primary source does.

## Broader context and lessons learned

### Practitioner commentary (opinion, labeled)

As of about 13:35 UTC on Nov 30, 2026, shortly after CloudSEK's report landed, we did not find a dense public thread with validated unofficial workarounds. Vendor and CloudSEK advice already agrees on the cleanup order: patch, rotate, remove planted access. If a widely validated extra check appears, it will be added here and logged below.

### The pattern this year (context only, not linked)

React2Shell was a CVSS 10.0 unauthenticated RCE, disclosed on Dec 3, 2025, and added to KEV two days later. A year later, CloudSEK describes a ten-day automated harvest against hosts that were still exposed. An earlier Intelligence Adjacent episode covered other AI-assisted intrusions that walked through old doors. That episode is context for the idea, not evidence that the same operator or victims are involved here.

The lesson is not "AI invented a new class of break-in." In CloudSEK's telling, AI was used to sort and test what a year-old flaw had already made reachable, and then to spend the victims' own accounts on the next round of scanning. The durable work is inventory, patch currency, secret hygiene, and looking for persistence that outlives the fix.

## Free tools, trainings, and runbooks

- [CloudSEK React2Keys report](https://www.cloudsek.com/blog/react2keys-react2shell-ai-powered-credential-theft): the primary write-up, including the SSH detection rule in the appendix.
- [CloudSEK React2Keys exposure monitor](https://exposure.cloudsek.com/react2keys): CloudSEK's optional domain or work-email check, not a substitute for your logs.
- [React team advisory for CVE-2025-55182](https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components): current upgrade pointers for React Server Components and related frameworks.
- [Next.js advisory (CVE-2025-66478 tracking, later associated with CVE-2025-55182)](https://nextjs.org/blog/CVE-2025-66478): original impact and rotation advice; pair it with current React and Next.js update posts.
- [`npx fix-react2shell-next`](https://github.com/vercel-labs/fix-react2shell-next): a vendor-linked helper to bump Next.js versions, not a substitute for rotating secrets or checking SSH keys.
- [CVE-2025-55182 on cve.org](https://www.cve.org/CVERecord?id=CVE-2025-55182): official CVE text and CVSS 10.0.
- [CISA alert adding CVE-2025-55182 to KEV](https://www.cisa.gov/news-events/alerts/2025/12/05/cisa-adds-one-known-exploited-vulnerability-catalog): the Dec 5, 2025 catalog addition, later revised to remind operators to check for compromise after mitigations.
- [CISA Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog): confirm current listing.
- [CISA KEV catalog feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json): machine-readable catalog (CVE-2025-55182 was still listed as of the Nov 27, 2026 release).

## Sources

### Cited and authoritative

1. [CloudSEK: React2Keys report (Nov 30, 2026)](https://www.cloudsek.com/blog/react2keys-react2shell-ai-powered-credential-theft). Used for: campaign name and window, recovered logs and toolkit, host and organization counts, secret categories, discovery and harvest behavior, AI validation, SSH persistence, reinvestment, and remediation steps.
2. [The React Team: Critical Security Vulnerability in React Server Components (Dec 3, 2025)](https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components). Used for: official disclosure of CVE-2025-55182, CVSS 10.0, affected packages, first fixed versions, and the RSC-support scope note.
3. [CVE Record CVE-2025-55182](https://www.cve.org/CVERecord?id=CVE-2025-55182). Used for: official description and CVSS 3.1 score 10.0.
4. [CISA: Adds one known exploited vulnerability to catalog (Dec 5, 2025; revised Dec 9, 2025)](https://www.cisa.gov/news-events/alerts/2025/12/05/cisa-adds-one-known-exploited-vulnerability-catalog). Used for: KEV addition and the later reminder to check for compromise after mitigations.
5. [CISA KEV catalog JSON (catalogVersion 2026.11.27, dateReleased 2026-11-27T18:03:12Z)](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json). Used for: confirming CVE-2025-55182 was still listed; dateAdded, dueDate; and the note that CVE-2025-66478 was rejected and associated with this CVE.
6. [Next.js security advisory for CVE-2025-66478](https://nextjs.org/blog/CVE-2025-66478). Used for: Next.js App Router impact, original "not affected" scope, and the post-patch secret-rotation advice.
7. [BleepingComputer: AI-powered React2Keys campaign steals secrets from 400 organizations (Nov 30, 2026)](https://www.bleepingcomputer.com/news/security/ai-powered-react2keys-campaign-steals-secrets-from-400-organizations/). Used for: contemporaneous coverage of CloudSEK's report. Campaign facts still originate with CloudSEK.
8. [NVD: CVE-2025-55182](https://nvd.nist.gov/vuln/detail/CVE-2025-55182). Used for: a second catalog pointer and CWE-502.

### Research and inspiration

- [Vercel React2Shell security bulletin](https://vercel.com/kb/bulletin/react2shell)
- [Vercel changelog summary of CVE-2025-55182](https://vercel.com/changelog/cve-2025-55182)
- [GitHub Advisory GHSA-9qr9-h5gf-34mp (Next.js)](https://github.com/vercel/next.js/security/advisories/GHSA-9qr9-h5gf-34mp)
- [Meta / Facebook security advisory for CVE-2025-55182](https://www.facebook.com/security/advisories/cve-2025-55182)
- [AWS Security Blog on early React2Shell exploitation (Dec 4, 2025)](https://aws.amazon.com/blogs/security/china-nexus-cyber-threat-groups-rapidly-exploit-react2shell-vulnerability-cve-2025-55182/) (historical context for the CVE, not attribution for React2Keys)
- [Microsoft Security Blog: Defending against CVE-2025-55182 (Dec 15, 2025)](https://www.microsoft.com/en-us/security/blog/2025/12/15/defending-against-the-cve-2025-55182-react2shell-vulnerability-in-react-server-components/)
- [CloudSEK React2Keys exposure monitor](https://exposure.cloudsek.com/react2keys)
- [CNBC-TV18 coverage of the CloudSEK report (Nov 30, 2026)](https://www.cnbctv18.com/technology/hackers-steal-more-than-50000-digital-keys-in-10-days-india-second-most-affected-20044601.htm)
- [GitGuardian: React2STEAL (a separate campaign)](https://blog.gitguardian.com/react2steal-hijacked-github-accounts-exploit-react2shell-and-publish-stolen-secrets/)
- [React team follow-up on later RSC issues (Dec 11, 2025)](https://react.dev/blog/2025/12/11/denial-of-service-and-source-code-exposure-in-react-server-components)
- [`fix-react2shell-next` helper](https://github.com/vercel-labs/fix-react2shell-next)

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 1, 2026 | Page drafted (long-form episode; video not yet public). Source re-check: CloudSEK replaced the credential-category graphic; counts unchanged; payment subtitle no longer lists Razorpay. Script was not patched. | Initial draft |
| Dec 1, 2026 | Set draft to false; added the public long-form URL and companion Short video IDs. | Long-form and two Shorts published on Dec 1, 2026 |
| Dec 1, 2026 | Replaced the long-form and companion Short video IDs after a re-voice of mispronounced names. The previous uploads were removed once the replacements were public and processed. | Narration re-recorded so names and acronyms use the pronunciation lexicon. |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-008. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

The long-form video is [https://youtu.be/MYVqqzgokHM](https://youtu.be/MYVqqzgokHM) (video ID MYVqqzgokHM). Companion Shorts: [Patching React2Shell doesn't revoke the stolen keys](https://youtu.be/CEmVkziZyRA) (video ID CEmVkziZyRA) and [50,000 secrets, a year after a perfect-ten flaw](https://youtu.be/t_WcwQXkmFc) (video ID t_WcwQXkmFc).

Times on this page are UTC only. Campaign facts are attributed to CloudSEK unless a vendor advisory or a government catalog is the source. CloudSEK did not name the operator, and this page does not guess. Organization names from CloudSEK's "top affected" table are omitted; those organizations have not confirmed the listing here.

Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com) and will be recorded in the table above. Nothing here is legal advice or exploit guidance.

Last updated Dec 1, 2026. Facts were re-checked against CloudSEK and BleepingComputer on Dec 1, 2026.
