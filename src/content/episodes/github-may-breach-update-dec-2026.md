---
title: "GitHub's May breach was bigger: about 4,300 internal repositories copied, and some customer contact details were in them"
date: 2026-12-11
slug: github-may-breach-update-dec-2026
summary: "GitHub's Dec 10, 2026 update on its May 2026 incident raises the count of internal repositories an attacker copied from about 3,800 to about 4,300. The attacker got in through a poisoned VS Code extension, Nx Console 18.95.0, which updated itself on an employee's laptop and stole the employee's GitHub CLI token. Workflows the attacker ran in 11 internal repositories printed stored secrets, and one copied repository held the key that signs GitHub Enterprise Server updates, which GitHub replaced in May. A third-party review found a limited amount of customer-provided information, in some cases names and business contact details, and affected enterprise customers were notified on Dec 10, 2026. GitHub says no data in customer enterprises, organizations or repositories was impacted and has not named the attacker. GitHub has not said how many customers were notified."
youtube: "https://youtu.be/MSFR2jHYTTE"
tags:
  - github
  - supply-chain
  - nx-console
  - vs-code
  - signing-keys
  - data-breach
cve:
  - CVE-2026-48027
severity: High
status: final update published by GitHub; customer count not disclosed
episode: "IA-055"
pillar: Cybersecurity news
updated: 2026-12-11
draft: false
corrections:
  - date: 2026-12-11
    change: Page created for breaking Short IA-055.
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against GitHub's own incident posts, the Nx advisory and postmortem, CISA's alerts, and the outlets that covered the update. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** on Dec 10, 2026, GitHub published its final update on a May 2026 incident. An attacker copied about 4,300 GitHub-internal repositories, not the roughly 3,800 reported in May. The way in was a poisoned version of Nx Console, a VS Code extension, that updated itself on an employee's laptop and stole the employee's GitHub CLI token (sources 1, 3).
- **New this week:** a third-party review of the copied repositories found "a limited amount of customer-provided information," in some cases names and business contact details. GitHub notified affected enterprise customers on Dec 10, 2026, and has not said how many (sources 1, 9).
- **Status:** GitHub says the incident was contained on May 23, 2026, and that no data hosted in customer enterprises, organizations or repositories was impacted. One copied repository held the private key that signs GitHub Enterprise Server update packages. GitHub replaced that key in May. GitHub has not named the attacker (sources 1, 2).
- **Do this now:** check whether anyone on your team ever had Nx Console version 18.95.0, and if so rotate every credential that machine could reach. If you run GitHub Enterprise Server, confirm the May signing-key rotation is done (sources 1, 3, 11).
- **The contrast:** the headline reads "customer data exposed." The record is narrower: customer-provided information that sat in GitHub's own repositories, not data taken from customer accounts or repositories. The count also grew, but the first report said "directionally consistent" with about 3,800 and GitHub revised it after more forensics (sources 1, 2).

| 4,300 | 11 | Dec 10 |
| --- | --- | --- |
| Internal repositories copied, up from about 3,800 | Internal repositories where workflows printed secrets | Affected enterprise customers notified |

## Am I affected?

**Most people and most organizations are not, by GitHub's account.** GitHub says most customers do not need to take action, and that an organization whose designated security contact was not contacted had no customer-provided information tied to its account in the review (source 1).

- **You received a notice from GitHub:** follow the guidance in it. GitHub sent notices to each affected enterprise customer's designated security contact on Dec 10, 2026 (sources 1, 9).
- **You use Nx Console in VS Code or a fork such as Cursor:** confirm that version 18.95.0 was never installed. The malicious version was live on Visual Studio Marketplace from 12:30 to 12:48 UTC on May 18, 2026, and on Open VSX from 12:33 to 13:09 UTC. Extension auto-update could install it without a click (sources 3, 4, 7).
- **You run GitHub Enterprise Server:** the update-package signing key was rotated in May, and administrators had to rotate the matching public key on their instance. An instance that did not will fail to verify later upgrade packages (sources 2, 11).
- **You only use github.com in a browser:** nothing in this update asks you to act.

## What happened

The short version: a stolen developer token led to a stolen GitHub employee token, which led to copies of thousands of internal repositories. GitHub's Dec 10 update finishes the account: a bigger count, the customer-information finding, and the changes GitHub says it is making.

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| May 11, 2026, 19:20 | Malicious TanStack npm packages are published; an Nx contributor's GitHub token is stolen. | TanStack; Nx |
| May 18, 2026, 12:30 | Malicious Nx Console 18.95.0 is published to the Visual Studio Marketplace. | Nx advisory |
| May 18, 2026, 12:48 | The Marketplace copy is unpublished; the Open VSX copy stays up until 13:09. | Nx advisory |
| May 18, 2026, 15:21 | The extension updates on a GitHub employee's laptop and takes the employee's CLI token. | GitHub |
| May 18, 2026, 16:45 | GitHub's detection flags workflow-run deletions and bulk archive downloads. | GitHub |
| May 18, 2026, 16:48 | Bulk download of internal repositories begins; it runs to 17:47. | GitHub |
| May 18, 2026, 19:58 | GitHub's incident team revokes the compromised token. | GitHub |
| May 19, 2026, 01:25 | An attacker publicly claims responsibility. GitHub does not name the attacker. | GitHub |
| May 20, 2026 | Time of day not published. GitHub's first blog post calls the claimed 3,800 repos directionally consistent. | GitHub |
| May 23, 2026 | Time of day not published. The signing key rotation begins and GitHub says the incident is contained. | GitHub |
| May 26, 2026 | Time of day not published. GitHub publishes key rotation steps for Enterprise Server admins. | GitHub |
| May 27, 2026 | Time of day not published. CISA adds CVE-2026-48027 (Nx Console) to its KEV list. | CISA |
| Dec 10, 2026 | Time of day not published. GitHub posts its final update and notifies affected enterprise customers. | GitHub |

The 15:21 time is GitHub's "approximately" figure. GitHub's own table also lists a May 19 first statement and a May 20 blog post, and notes that production deployments were paused for about eight hours on May 20 and 21 while high-risk credentials were rotated (source 1).

## Scope and impact

This table keeps what is confirmed apart from what is not known.

| Item | State | Who says so |
| --- | --- | --- |
| Internal repositories copied | About 4,300, up from about 3,800 | GitHub |
| Repositories downloaded as archives in the first window | 3,566, between 16:48 and 17:47 on May 18 | GitHub |
| Repositories where workflows printed secrets | 11 | GitHub |
| Update-signing key for Enterprise Server | Copied, then rotated in May | GitHub |
| Customer-provided information in copied repositories | Limited amount, mostly operational and administrative; some names and business contact details | GitHub |
| Data in customer enterprises, organizations or repositories | Not impacted; no evidence the attacker accessed them | GitHub |
| How many customers were notified | Not disclosed | THN, GitHub post silent |
| Misuse of the signing key | Not reported by GitHub or outlets; GitHub's Dec post does not address it directly | THN |
| Who did it | Not confirmed; a claim was made on May 19 | GitHub, BleepingComputer |
| Further impact | GitHub does not expect more and says it will notify customers if that changes | GitHub |

## Technical breakdown

**How the chain worked.** Each step used a trust the next step relied on. This is a defender's summary, not a how-to.

| Step | What happened | Source |
| --- | --- | --- |
| 1. Upstream package compromise | On May 11, 2026, 84 malicious versions of 42 TanStack npm packages ran a credential stealer on machines that installed them. One Nx contributor's GitHub CLI token was taken. | 8, 3 |
| 2. Poisoned extension | On May 18, the attacker used that contributor's access to publish Nx Console 18.95.0, which fetched a payload that harvests credentials. | 3, 4 |
| 3. Auto-update | VS Code updated the extension on a GitHub employee's laptop without a click. | 1, 7 |
| 4. Token theft | The payload collected the employee's GitHub CLI OAuth token and sent it out. | 1 |
| 5. Workflows | The attacker pushed GitHub Actions workflows to internal repositories that printed the secrets available to them, then deleted the runs to erase the logs. | 1 |
| 6. Copies | The token, then bot-account credentials from the first workflows, were used to download or clone about 4,300 repositories. | 1 |
| 7. Follow-on | On May 19 and 20, a few exposed tokens were used to query GitHub's internal API and Slack workspace for more secrets. Canary tokens alerted GitHub. | 1 |

**Why the logs still helped.** GitHub says audit-log records of the secrets passed to each workflow run showed exactly which secrets were exposed, even though the runs were deleted (source 1).

**The signing key.** The key signs GitHub Enterprise Server update packages. An administrator who runs a manual update checks that signature to confirm the package came from GitHub. GitHub rotated the key out of band and published a script and steps for administrators on May 26. An instance that has not rotated the public key will fail to verify later packages with "The file provided is not a valid GitHub Enterprise Server package" (sources 2, 11).

**A date that differs between sources.** The CVE record for CVE-2026-48027 says the malicious version was published on 19 May 2026 at 12:30 UTC. Nx's advisory and postmortem, and GitHub, say May 18. We use May 18. The 12:30 to 12:48 UTC window is the same in both (sources 3, 4, 5).

**Install numbers.** Visual Studio Marketplace reported 28 installs and Open VSX 41 downloads of 18.95.0. Nx's own analytics counted about 6,000 extension activations, and Nx says the gap is being reconciled with Microsoft (source 3). The CVE has a CVSS 4.0 score of 9.3 (source 5).

**What GitHub says it is changing.** An allowlist and auto-update controls for VS Code extensions on employee devices; automatic revocation of tokens that behave unusually; workflow logs that cannot be erased by deleting a run; third-party Actions pinned to full commit hashes across about 1,950 internal repositories, enforced since Jun 10; and limits that keep GitHub-owned Slack apps on trusted networks (source 1).

## Detection and indicators

Nothing in this update is a live threat to ordinary GitHub users. These checks are for teams that use Nx Console or run Enterprise Server:

- **Look for the bad version.** List installed extensions and their versions on developer machines, including editors that are VS Code forks. Version 18.95.0 is the only affected build (source 4).
- **Look for the published file indicators.** Nx's advisory lists files the payload leaves behind and processes it runs (source 4).
- **Check your pipelines.** Look for workflow runs that were deleted, bulk repository archive downloads from a new location, and workflow files added by automated accounts after May 18 (sources 1, 7).
- **Check Enterprise Server.** Confirm the signing-key rotation was applied by following GitHub's documentation, which shows how to verify the key fingerprint (source 11).

```bash
code --list-extensions --show-versions | grep -i nrwl.angular-console
ls ~/.local/share/kitty/cat.py ~/Library/LaunchAgents/com.user.kitty-monitor.plist /var/tmp/.gh_update_state 2>/dev/null
```

> The reference for indicators and remediation is the Nx advisory GHSA-c9j4-9m59-847w and the Nx postmortem. Upgrading the extension alone does not clean a machine that already ran the payload, so rotate the credentials it could reach.

## Protect yourself roadmap

### Individuals and families

1. Nothing to do if you only use GitHub in a browser. Customer-provided information in this story concerns enterprise customers' contacts, not personal accounts.
2. If you write code, check your editor extensions, and turn off automatic updates for extensions on any machine that holds production credentials.

### Small business

1. Ask whoever manages your developer laptops whether anyone installed Nx Console, and which version.
2. If you received a GitHub notice, read it and follow its steps. If you did not receive one, GitHub says the review found no customer-provided information tied to your account.
3. Keep a short list of approved editor extensions, and review it when someone adds one.

### Enterprise

1. Search endpoints for Nx Console 18.95.0, including VS Code forks. If it was ever installed, treat the machine as compromised and rotate every credential it could reach: tokens, secrets and SSH keys (sources 3, 4, 7).
2. Rotate secrets on the CI/CD side too, as CISA advises, and review CI/CD logs, cloud audit trails and affected developer machines (source 7).
3. Enterprise Server administrators: confirm the GPG public key rotation from GitHub's May 26 guidance is done on every node (sources 2, 11).
4. Pin third-party Actions to full commit hashes. CISA also suggests waiting at least three hours before pulling a brand-new package, and pinning versions (sources 1, 7).
5. Alert on workflow-run deletions and bulk archive downloads, which were the signals GitHub's own detection used (source 1).
6. If you run Slack apps, deactivating or reinstalling an app does not change its OAuth token. Uninstall the app from the workspace and install it again to rotate the token, as GitHub notes (source 1).

### What not to panic about

- **"Customer repositories were breached."** GitHub says no data hosted in customer enterprises, organizations or repositories was impacted, and found no evidence the attacker accessed them (source 1).
- **"GitHub's updates can't be trusted."** The key was replaced in May, and no misuse of it is reported. GitHub said in May that all binaries it hosts are valid (sources 2, 9).
- **"A named gang did it."** A claim was posted on May 19. GitHub has not named an attacker, and neither do we (sources 1, 10).
- **"Everyone's name and email leaked."** The review found a limited amount of customer-provided information, and only affected enterprise customers were notified (source 1).

## Broader context and lessons learned

One poisoned package led to a poisoned extension, which led to one trusted employee's token, which led to a very large copy of private code. Each hop used something the next link trusted. GitHub's own lesson is plain: developer tools and editor extensions run with the same access as the developer, so they deserve the same scrutiny as code dependencies (source 1).

The signing key is the part worth the pause. A copied update-signing key is dangerous only if someone can use it to pass off a fake update, and that is why GitHub rotated it and told administrators to swap the public key. We cover a similar signing-credential scare in [IA-023, HashiCorp](https://intelligenceadjacent.com/episodes/hashicorp-signing-keys-dec-2026/). No misuse of the GitHub key is reported, but "not reported" is not "proven impossible," so the rotation matters.

We will add a dated update if GitHub reports further impact, a customer count, or misuse of anything taken.

## Free tools, trainings, and runbooks

- [Nx Console advisory GHSA-c9j4-9m59-847w](https://github.com/nrwl/nx-console/security/advisories/GHSA-c9j4-9m59-847w). Indicators, affected and patched versions, and remediation steps.
- [GitHub Docs, rotating the Enterprise Server signing key](https://docs.github.com/en/enterprise-server@3.23/admin/upgrading-your-instance/troubleshooting-upgrades/rotating-the-signing-key-for-upgrade-packages). The admin steps and how to check the fingerprint.
- [CISA, Supply Chain Compromises Impact Nx Console and GitHub Repositories](https://www.cisa.gov/news-events/alerts/2026/05/28/supply-chain-compromises-impact-nx-console-and-github-repositories). Detection and remediation steps for CI/CD secrets.
- [GitHub Docs, security hardening for GitHub Actions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions). How to pin Actions to commit hashes.
- [Visual Studio Code, extension runtime security](https://code.visualstudio.com/docs/editor/extension-runtime-security). How extensions run and how to control updates.

## Sources

### Cited and authoritative

1. [GitHub Blog, "Update on the May 2026 GitHub security incident" (Dec 10, 2026)](https://blog.github.com/security/update-on-the-may-2026-github-security-incident/). Used for: the 4,300 repos, 11 workflow repos, token theft time, download window and 3,566 count, the signing key, containment May 23, the customer-information finding, the Dec 10 notices, and GitHub's own changes.
2. [GitHub Blog, "Investigation update: GitHub Enterprise Server signing key rotation" (May 20, updated May 26, 2026)](https://blog.github.com/security/investigating-unauthorized-access-to-githubs-internal-repositories/). Used for: the original 3,800 figure, why the signing key was rotated, and what GHES admins must do.
3. [Nx, "Postmortem: Nx Console v18.95.0 supply-chain compromise" (May 21, 2026)](https://nx.dev/blog/nx-console-v18-95-0-postmortem). Used for: how the Nx contributor's token was stolen in the TanStack compromise, the May 18 12:30 to 13:09 UTC exposure window, install and activation numbers, and the fixed version.
4. [Nx Console advisory GHSA-c9j4-9m59-847w (May 18, 2026)](https://github.com/nrwl/nx-console/security/advisories/GHSA-c9j4-9m59-847w). Used for: the affected and patched versions, the marketplace timeline, indicators of compromise, and remediation steps.
5. [CVE Record, CVE-2026-48027](https://www.cve.org/CVERecord?id=CVE-2026-48027). Used for: the CVE ID, the CVSS 9.3 score, the weakness type (embedded malicious code) and the "18.100.0 is not compromised" statement. Its description gives May 19 for the publish date, which differs from the advisory.
6. [CISA, "CISA Adds Three Known Exploited Vulnerabilities to Catalog" (May 27, 2026)](https://www.cisa.gov/news-events/alerts/2026/05/27/cisa-adds-three-known-exploited-vulnerabilities-catalog). Used for: the KEV listing of CVE-2026-48027 on May 27, 2026.
7. [CISA, "Supply Chain Compromises Impact Nx Console and GitHub Repositories" (May 28, 2026)](https://www.cisa.gov/news-events/alerts/2026/05/28/supply-chain-compromises-impact-nx-console-and-github-repositories). Used for: the auto-update delivery point and CISA's rotate-everything and wait-three-hours recommendations.
8. [TanStack, "Postmortem: TanStack npm supply-chain compromise" (May 11, 2026)](https://tanstack.com/blog/npm-supply-chain-compromise-postmortem). Used for: the May 11, 2026 upstream compromise, 42 packages, 84 versions, and what the stealer harvests.
9. [The Hacker News, "GitHub Confirms Enterprise Customer Data Exposure in Breach of About 4,300 Internal Repositories" (Dec 11, 2026)](https://thehackernews.com/2026/12/github-confirms-enterprise-customer.html). Used for: the independent reading that no customer count was given, that no misuse of the signing key is reported, and the claimed-by-a-group context (attributed to OX Security).
10. [BleepingComputer, "GitHub says hackers breached 4,300 internal repos in May incident" (Dec 11, 2026)](https://www.bleepingcomputer.com/news/security/github-says-hackers-breached-4-300-internal-repos-in-may-incident/). Used for: confirming GitHub has not attributed the breach and the May 19 claim on a forum. Fetch returns 403 to curl; read through the fetch tool.
11. [GitHub Docs, "Rotating the signing key for upgrade packages"](https://docs.github.com/en/enterprise-server@3.23/admin/upgrading-your-instance/troubleshooting-upgrades/rotating-the-signing-key-for-upgrade-packages). Used for: the admin steps and the upgrade error an unrotated instance shows.

### Research and inspiration

- [The Hacker News on X, Dec 11, 2026](https://x.com/TheHackersNews/status/2131359715087323499). Coverage named in the brief; not used for facts.
- [International Cyber Digest on X, Dec 10, 2026](https://x.com/IntCyberDigest/status/2131271512170655744). Coverage named in the brief; not used for facts.
- [StepSecurity, "Nx Console VS Code extension compromised"](https://www.stepsecurity.io/blog/nx-console-vs-code-extension-compromised). The vendor analysis of the extension payload.
- [SecurityWeek, "GitHub Confirms Customer Data Stolen in May Cyberattack" (Dec 11, 2026)](https://www.securityweek.com/github-confirms-customer-data-stolen-in-may-cyberattack/). Coverage; its headline says "customer data stolen," which is broader than GitHub's wording, and it notes the customer count was not disclosed.
- [Techzine Global, "May GitHub hack led to 4,300 internal repos being compromised"](https://www.techzine.eu/news/security/146520/may-github-hack-led-to-4300-internal-repos-being-compromised/). Coverage; fetch returns 403 to curl.
- [TechMeasured, GitHub's final report on its May breach](https://techmeasured.com/security/github-may-breach-final-report-nx-console-4300-internal-repos-ghes-signing-key-what-to-do). Notes the customer count was not shared.
- [Fediwire, "GitHub notifies enterprise customers after review of May breach"](https://fediwire.org/articles/github-may-incident-customer-disclosure-20261211). Notes GitHub did not say how many customers it contacted.
- [BankInfoSecurity, "GitHub Tells Self-Hosted Admins to Rotate Keys" (May 26, 2026)](https://www.bankinfosecurity.com/github-tells-self-hosted-admins-to-rotate-keys-a-31787). May coverage of the key rotation.
- [Nx Console tracking issue #3139](https://github.com/nrwl/nx-console/issues/3139). The user report that started the Nx investigation.
- [OX Security, Megalodon: CI/CD malware spreading across GitHub repositories](https://www.ox.security/). Related campaign named in CISA's May 28 alert; not part of this story.
- [GitHub Docs, Security hardening for GitHub Actions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions). Background on pinning Actions to commit SHAs.
- [OWASP, CI/CD Security Risks](https://owasp.org/www-project-top-10-ci-cd-security-risks/). Background on pipeline and secret exposure.
- [Intelligence Adjacent, IA-023 notes, HashiCorp signing keys](https://intelligenceadjacent.com/episodes/hashicorp-signing-keys-dec-2026/). The related past episode about release-signing credentials.
- [Visual Studio Code docs, Extension runtime security](https://code.visualstudio.com/docs/editor/extension-runtime-security). Background on extension trust and auto-update settings.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 11, 2026 | Page created for breaking Short IA-055. | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-055. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with GitHub or any organization named here. Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
