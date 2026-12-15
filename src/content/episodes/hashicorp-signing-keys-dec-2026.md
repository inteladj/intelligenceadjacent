---
title: "HashiCorp confirms a CI incident; whether its signing keys leaked is still open"
date: 2026-12-08
slug: hashicorp-signing-keys-dec-2026
summary: "HashiCorp confirmed potentially malicious activity in its CI systems on Dec 5, 2026, and is rotating credentials and restricting new releases. Researchers say release-signing credentials were exposed; whether anyone obtained them is not shown publicly. Pin versions and pause automatic upgrades."
youtube: "https://youtu.be/E-p-igOnsV4"
tags:
  - hashicorp
  - terraform
  - vault
  - software-supply-chain
  - github-actions
  - signing-keys
  - vendor-investigating
cve: []
severity: High
status: HCP Terraform restored; HashiCorp reports no evidence the signing keys were compromised
episode: "IA-023"
pillar: Breaches and incidents
updated: 2026-12-15
draft: false
corrections:
  - date: 2026-12-08
    change: Page created for long-form episode IA-023.
    reason: Initial publication
  - date: 2026-12-12
    change: "Added a Dec 11, 2026 addendum on HashiCorp's bulletin update of Dec 11, 2026 (18:25 UTC): a small subset of HCP Terraform customers has been impacted and was notified directly, and HCP Terraform services remain suspended. Added a timeline row and source 18. Added dated inline notes after the lines saying this is not a breach of customer data that anyone has reported and that nobody has reported that customer Terraform state or Vault secrets were stolen. Earlier text is unchanged."
    reason: New HashiCorp bulletin update, verified Dec 12, 2026
  - date: 2026-12-15
    change: "Added a Dec 15, 2026 update on HashiCorp's bulletin updates of Dec 14, 2026 (19:31 UTC) and Dec 15, 2026 (05:33 UTC): HCP Terraform is fully restored with auto-apply off until customers re-enable it, no evidence the signing keys were compromised or exfiltrated, and no unauthorized release signing from Dec 4 to Dec 12, 2026. Added two timeline rows and changed the status line. Earlier text is unchanged."
    reason: "New information, re-verified against primary sources on Dec 15, 2026"
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against HashiCorp's security bulletin, the researchers' own write-ups, and the outlets that reported it. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** HashiCorp says that on Dec 5, 2026, it identified potentially malicious activity involving its continuous integration (CI) systems (HCSEC-2026-64). Researchers at Aikido Security say two HashiCorp bot accounts pushed secret-stealing GitHub Actions workflows and Go tests to 12 HashiCorp repositories that day, and that the exposed credentials appear to include release-signing keys and publishing tokens.
- **Status:** HashiCorp is investigating, identifying and rotating affected credentials, and restricting new software releases. It says it has not identified evidence that published community or enterprise releases were compromised. It has not said which credentials were taken, whether the signing keys left, or that rotation is complete. A second firm, SafeDep, says the signing keys were written into one-day files that have since expired, and GitHub does not show who downloaded them. Update Dec 15, 2026: HashiCorp says HCP Terraform is fully restored, its signing-key investigation found no evidence the keys were compromised or exfiltrated, and it found no unauthorized successful release signing from Dec 4 through Dec 12, 2026. See the Dec 15, 2026 update under Broader context and lessons learned.
- **Do this now:** If you run Terraform, Vault, Consul, or Packer, pin exact versions, keep your Terraform lock file committed, and pause automatic upgrades until HashiCorp says the credentials are rotated.
- **The contrast:** a signed release usually means a safe release. If the signing keys are in the wrong hands, a valid signature on a new release proves less than it normally does. Versions you already installed and locked are not the worry. The next release is.

| 12 | 4 | 0 |
| --- | --- | --- |
| HashiCorp repositories that got rogue workflows, per Aikido and SafeDep | Repositories where SafeDep says run logs show secrets reaching attacker servers | Tampered releases found so far, per HashiCorp, Aikido, and StepSecurity |

## Am I affected?

You may be affected if any of these are true:

- You install or upgrade Vault, Consul, Packer, or the AWS, Google, Azure, or HCP Terraform providers, especially with automatic upgrades (Dependabot, Renovate, `terraform init -upgrade`, or `latest` image tags).
- You copy install commands or download links from developer.hashicorp.com into scripts or build pipelines. Aikido says a token for that site, which could be used to change download links and install instructions, was among the exposed secrets.
- You use HashiCorp's GitHub Actions (such as `setup-terraform` or `vault-action`) by tag rather than by commit.

You are probably not at risk today if you run versions published before Dec 5, 2026, and you install them through a lock file or pinned checksums. HashiCorp says it is restricting new releases, and StepSecurity says no affected project had published a release since the incident as of 16:23 UTC on Dec 7.

This is not a breach of customer data that anyone has reported. The concern is the software supply chain: what could be shipped to you next. (Update Dec 11, 2026: HashiCorp now says "A small subset of customers have been impacted" by the unauthorized access within the HCP Terraform environment, and that it has notified those customers directly. HashiCorp has not said what data was involved. See the Dec 11, 2026 update under Broader context and lessons learned.)

## What happened

HashiCorp's bulletin HCSEC-2026-64, posted at 18:51 UTC on Dec 7, 2026, says it identified potentially malicious activity involving its CI systems on Dec 5, took steps to contain it, and is assessing potential unauthorized access to credentials used in its software build, signing, and distribution processes. It says it is rotating affected credentials, has not identified evidence that published releases were compromised, and is restricting new releases as a precaution. It published five network indicators (below).

Aikido's write-up, published earlier on Dec 7, says two HashiCorp automation accounts, `hc-github-team-secure-vault-core` and `hashibot-web`, pushed branches to 12 `hashicorp` repositories. The branches carried workflows with routine-sounding names such as `docs-check` and `docs-link-check`, plus Go test files, that collected the job's secrets and cloud identity tokens. Most branches were deleted within minutes. In one repository a pull request was opened so the project's own test jobs ran the payload, then closed about 13 minutes later (StepSecurity).

Aikido says it found no malicious code on a default branch, a release branch, a release, or the production developer site. It says some steps failed: HashiCorp's internal CI Vault refused connections from GitHub-hosted runners, AWS rejected some role requests, and GitHub held some runs. StepSecurity adds that the Vault bot could already push to Vault's default and release branches, yet every malicious commit went to a new branch. Nobody has said how the bot accounts were taken over.

SafeDep, which read the same public run logs, confirms delivery to attacker servers from four repositories (`vault`, `terraform-provider-azurerm`, `go-discover`, and `enos`). For the signing keys, its reading is narrower. In `terraform-provider-google`, it says, the release keys, the Signore signing-service credentials, and the Terraform Registry sync token were packed into one-day workflow artifacts. Those artifacts have expired, and GitHub does not show who downloaded them.

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Dec 5, 2026, 13:59 | A bot account pushes the first secret-stealing workflow, named "docs-check", to the Vault repository. | Aikido; SafeDep |
| Dec 5, 2026, 14:21 | A second bot account, hashibot-web, starts creating matching branches in Vault and Consul. | Aikido; StepSecurity |
| Dec 5, 2026, 15:15 | Payloads switch to packing named secrets into one-day workflow artifacts. | SafeDep |
| Dec 5, 2026, 19:09 | hashibot-web pushes a payload into the developer site's build config, run in a preview build. | SafeDep |
| Dec 5, 2026, 19:54 | A Packer workflow prints encoded test AWS keys into a public job log. Last activity listed. | SafeDep |
| Dec 5, 2026 | Time of day not published. HashiCorp identifies potentially malicious activity in its CI systems. | HashiCorp |
| Dec 7, 2026, 05:34 | Aikido discloses the incident to HashiCorp. | The Stack (Aikido spokesperson) |
| Dec 7, 2026, 09:28 | Aikido's public write-up carries this last-modified time. | Aikido |
| Dec 7, 2026, 16:23 | No affected project has released since Dec 5, per StepSecurity's check. | StepSecurity |
| Dec 7, 2026, 18:51 | HashiCorp posts HCSEC-2026-64: investigating, rotating credentials, restricting new releases. | HashiCorp |
| Dec 8, 2026, 14:59 | Our check: no update to the bulletin, no rotation-complete notice, no new release. | Our check |
| Dec 8, 2026, 21:49 | Bulletin update: signing key review complete, no evidence it was compromised. | HashiCorp |
| Dec 9, 2026, 16:13 | Bulletin update: unauthorized access in HCP Terraform; those services suspended. | HashiCorp |
| Dec 11, 2026, 18:25 | Bulletin update: a small subset of HCP Terraform customers impacted; HCP Terraform still suspended. | HashiCorp |
| Dec 14, 2026, 19:31 | Bulletin update: HashiCorp prepares HCP Terraform restoration; customers will re-enable operations themselves. | HashiCorp |
| Dec 15, 2026, 05:33 | HCP Terraform fully restored; no evidence of key compromise; no unauthorized release signing Dec 4 to 12. | HashiCorp |

## Scope and impact

The table keeps what HashiCorp has confirmed apart from what researchers report.

| Item | State | Who says so |
| --- | --- | --- |
| Potentially malicious activity in HashiCorp's CI systems | Confirmed by HashiCorp | HashiCorp |
| Two HashiCorp bot accounts pushed rogue workflows to 12 repos | Reported, with public commit and run evidence | Aikido; SafeDep; StepSecurity |
| Secrets delivered to attacker servers | Shown in run logs for vault, azurerm, go-discover, enos | SafeDep |
| Release keys and Signore signing credentials exposed | Written to artifacts; possession not shown publicly | Aikido; SafeDep |
| Terraform Registry sync token, Artifactory, GitHub tokens | Reported as exposed | Aikido; SafeDep |
| Vercel token for developer.hashicorp.com | Reported as taken | Aikido |
| Tampered release or developer-site change | None found | HashiCorp; Aikido; StepSecurity |
| Credentials rotated | In progress; which ones not stated | HashiCorp |
| New releases | Restricted as a precaution | HashiCorp |
| How the bot accounts were compromised | Not known | HashiCorp; Aikido; StepSecurity |
| Who did it | Not known; we do not guess | No source |

What this means for a user: the danger is a future release, not the version you run today. Until HashiCorp says the keys and tokens are rotated, a new release that verifies correctly is not, on its own, proof that HashiCorp built it.

## Technical breakdown

The pattern the researchers describe has three parts.

1. **Trusted identity.** The pushes came from real HashiCorp bot accounts with write access. Pushing a new branch was enough to run a workflow with the repository's secrets, without changing the default branch or merging anything (SafeDep).
2. **Disguised jobs.** The workflows and test files used names like `docs-check`, `docs-link-check`, and `zz_probe_*_test.go`. A pull request was opened so a repository's own test jobs ran the payload, then closed.
3. **Several ways out.** Results left by HTTP POST to an IP address, tunnels, webhook.site, one-day workflow artifacts, and encoded values in public job logs. GitHub's own guidance warns that "automatic redaction is not guaranteed" when a secret value is transformed, and SafeDep says base64 or hex output printed in clear.

| Secret type (names as reported) | Why it matters | Who says so |
| --- | --- | --- |
| `HC_RELEASES_KEY_PROD`, `HC_RELEASES_KEY_STAGING` | Used for HashiCorp releases | Aikido; SafeDep |
| Signore client ID and secret | HashiCorp's signing service | Aikido; SafeDep |
| Terraform Registry sync token | Feeds provider releases to the Registry | Aikido; SafeDep |
| Artifactory credentials | Can publish build artifacts | Aikido |
| `ELEVATED_GITHUB_TOKEN` and other GitHub tokens | Can likely push to other repositories | Aikido |
| Vercel API token | Could be used to change download links and install instructions on the developer site | Aikido |

We do not reproduce the payloads here. The researchers' pages have the published code for defenders who need it.

## Detection and indicators

HashiCorp published five network indicators in HCSEC-2026-64 and recommends reviewing activity logs for them. The researchers published more, mainly useful to people who run CI or audit HashiCorp-sourced artifacts.

**What to check** (defensive steps):

- Whether any HashiCorp provider, Vault, Consul, or Packer version newer than your last known-good one has reached your systems since Dec 5, 2026, and how it got there.
- Whether your lock files or checksums changed for HashiCorp providers in that window.
- Whether any build or install script pulls a command or link from developer.hashicorp.com without a pinned checksum.
- Whether you reference HashiCorp GitHub Actions by tag. StepSecurity says tags were unchanged as of Dec 7, so pinning to the current commit SHA locks in a known state.

Published indicators (defanged, as reported by HashiCorp and the researchers):

| Type | Indicator |
| --- | --- |
| Accounts | `hc-github-team-secure-vault-core`, `hashibot-web` |
| Branch patterns | `probe-[0-9]{4}-*`, `ci/envprobe-*`, `ci/preview-env-*`, `ci/awsex-*` |
| Workflow names | `docs-check`, `docs-link-check`, `probe6404`, `p7128`, `ci-exfil-17396` |
| Network | `32.197.127[.]15`, `82.47.0[.]124`, `7feffc3d6d4b50.app.lhr[.]life`, `196135808be492.app.lhr[.]life` |
| Network (HashiCorp, HCSEC-2026-64) | `154.192.25[.]245`, `32.197.127[.]15`, `84.75.40[.]249`, `euploading[.]com`, `app.lhr[.]life` |

To see whether your Terraform providers changed recently, a plain diff of the lock file history is enough:

```bash
git log --since=2026-12-05 -p -- .terraform.lock.hcl
```

> **Official path.** Take HashiCorp releases only from its normal channels, and adopt a new one only when it has a matching tag, changelog, and announcement. Watch HCSEC-2026-64 on HashiCorp Discuss for updates, including when releases resume and which credentials were rotated. Do not trust an install command from a page or message without checking it against a second source.

## Protect yourself roadmap

### Individuals and families

1. If you only use apps that happen to run on HashiCorp tools behind the scenes, there is nothing for you to do. This matters to people who install HashiCorp software themselves.
2. If you run Terraform or Vault on a personal project, stay on the version you have and turn off automatic upgrades for now.
3. Do not paste an install command from a web page or a chat message without checking it against HashiCorp's release page or GitHub tags.

### Small business

1. Pin exact versions of Terraform providers, Vault, Consul, and Packer, and commit `.terraform.lock.hcl`, as HashiCorp's bulletin recommends.
2. Pause Dependabot or Renovate updates for those projects until HashiCorp confirms rotation.
3. Ask your managed service provider in writing whether it has done the same, and keep the answer.

### Enterprise

1. Freeze upgrades of the affected HashiCorp projects in CI and image builds; use only artifacts published before Dec 5, 2026, verified by checksum.
2. Pin HashiCorp GitHub Actions to commit SHAs, not tags.
3. Before adopting any new HashiCorp release, check that it appears in the normal channels with a matching tag, changelog, and announcement. Treat a release at an odd time, from an odd account, or without a changelog as suspect.
4. Review your own GitHub organization: which bot or automation accounts can push branches that run workflows with secrets, and whether an unusual commit identity would alert anyone.
5. Track HashiCorp's response and resume upgrades only after it states the credentials are rotated.

### What not to panic about

- **"My Terraform state or Vault secrets were stolen."** Nobody has reported that. The reported theft is from HashiCorp's own build systems, not from customers. (Update Dec 11, 2026: HashiCorp now says a small subset of HCP Terraform customers has been impacted by the unauthorized access within the HCP Terraform environment. It has not said what data was involved, so it is not known whether customer Terraform state or secrets were affected. See the Dec 11, 2026 update under Broader context and lessons learned.)
- **"The versions I run are poisoned."** No tampered release has been found, and the checksums already in your lock file still protect the versions you use, per HashiCorp, Aikido, and the Terraform docs.
- **"Terraform's signature check is useless now."** It still catches many problems. It just cannot be the only proof for a new release until the keys are rotated.

## Broader context and lessons learned

This is not the first time HashiCorp's signing keys have been in question. In April 2021, after the Codecov incident exposed secrets in some of its CI pipelines, HashiCorp rotated its release-signing GPG key (HCSEC-2021-12). The Register notes that HashiCorp also rotated the GPG keys for its Linux packages in September 2026.

The common lesson is that a build system is part of the product. The keys that sign releases sit in the same place as test jobs, and anything that can run a job can often read them. Three habits narrow that risk:

- Keep signing keys out of general CI secrets, behind a separate service that only release jobs can reach.
- Alert when an automation account uses a commit identity it never used before. StepSecurity says the attacker's identity matched no real bot commit.
- Treat encoded or transformed secrets as unmasked in logs, as GitHub's own guidance warns.

We will add an addendum here if HashiCorp says which credentials were taken or rotated, resumes releases, or if a tampered release appears.

> **Update Dec 9, 2026:** HashiCorp has added two dated updates to bulletin HCSEC-2026-64, which now shows "Updated Date: December 9, 2026."
>
> In its update dated December 8, 2026, HashiCorp says its investigation "into the exposure of the Signore1 signing key is complete and did not identify evidence that the key was compromised or exfiltrated." It says its review of recorded release-signing activity from December 4 through December 8, 2026, "identified no unauthorized successful release-signing activity." It says it has completed its review of the identified public and private repository commits and merges affecting main and release branches, together with associated GitHub Actions and workflow logs. "This review did not identify evidence that published releases were compromised." It says it has completed integrity verification of the Vault Enterprise and Vault Community Edition release binaries included in its review, "with no integrity issues identified." It says these findings reflect the specific systems, credentials and software artifacts examined, and that its assessment of other potentially affected credentials, software releases and distribution processes "remains ongoing." It says it continues to assess the integrity of additional HashiCorp software releases and components, "prioritizing HashiCorp-maintained Terraform providers and Vault credential engines." It says the precautionary guidance from its December 7 security bulletin remains applicable, including pinning Terraform dependencies with dependency lock files and temporarily avoiding automated upgrades of Terraform, providers and other HashiCorp software.
>
> In a newer update dated December 9, 2026, at the top of the same bulletin, HashiCorp says it "has identified unauthorized access within the HCP Terraform environment (previously known as Terraform Cloud, Terraform SaaS)." It says an investigation is underway and that steps have been taken to contain the activity, "including suspending HCP Terraform services." It says self-managed and on-premises products, including Vault, Terraform, Packer, Boundary, Consul and Nomad, are not impacted by the unauthorized access and are out of scope, and that it has not identified any evidence of compromise to published community or enterprise product releases. It says Vault Self Hosted and Terraform Self Hosted customers are not impacted, and that releases for Vault, Terraform, Packer, Boundary, Consul and Nomad delivered on releases.hashicorp.com and IBM Passport Advantage "have been verified as authentic." It also says HashiCorp-maintained Terraform providers and Vault plugins have been verified for release integrity, including the Terraform providers for AWS, Azure and GCP. It says it will provide regular status updates on the resumption of services within the HCP Terraform environment, and will notify any clients if it determines any impact to a client or client data. The bulletin does not say whether this unauthorized access is connected to the CI activity described in its December 7 and December 8 sections. ([HashiCorp bulletin HCSEC-2026-64](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-8-2026/78844))
>
> **Later on Dec 9, 2026:** HashiCorp has since added times to the section headings of bulletin HCSEC-2026-64: "December 8, 2026 (21:49 UTC)" and "December 9, 2026 (16:13 UTC)." The timeline above now shows those times. HashiCorp's status page carries an incident with the same title as the December 9 bulletin section, marked "Investigating" and "Full outage." Its affected components are HCP Waypoint and HCP Terraform, and its update is timestamped 16:13 UTC on Dec 9, 2026. The status page update repeats the bulletin's statement that self-managed and on-premises products, including Vault, Terraform, Packer, Boundary, Consul and Nomad, are not impacted and are out of scope. Neither HashiCorp's bulletin nor its status page says how the attacker got into the HCP Terraform environment, or whether customer data was accessed. BleepingComputer reports that HashiCorp has not disclosed when the attackers gained access to the cloud environment, whether customer data was accessed, or how many customers are potentially impacted. It also reports that HashiCorp has not confirmed whether the HCP Terraform breach and the earlier compromise of its CI systems are related, or whether any of the stolen credentials were used to access its cloud environment. ([HashiCorp status page](https://status.hashicorp.com/incidents/01M9DS6RZCX399J3JDHHHVJ65W), [BleepingComputer](https://www.bleepingcomputer.com/news/security/hashicorp-confirms-terraform-cloud-breach-suspends-services/))

> **Update Dec 11, 2026 (HashiCorp bulletin):** HashiCorp has added a section headed "December 11, 2026 (18:25 UTC)" at the top of bulletin HCSEC-2026-64, which now shows "Updated Date: December 11, 2026" (source 18). The section says: "We are providing an update on the December 9, 2026, security bulletin regarding unauthorized access within the HCP Terraform environment. A small subset of customers have been impacted, and we have notified those customers directly." It continues: "HCP Terraform services continue to be suspended while we conduct ongoing security hardening activities in preparation for service restoration. Our investigation is ongoing."
>
> HashiCorp's status page carries the same wording. The incident is still marked "Investigating" and "Full outage," with HCP Waypoint and HCP Terraform as affected components.
>
> What HashiCorp has not said in this update: what data was involved, how many customers make up the "small subset," how the attacker got into the HCP Terraform environment, or whether the unauthorized access there is connected to the CI activity it identified on Dec 5, 2026. We do not assume a link. HashiCorp has not said that releases or self-managed products are affected; its Dec 9 section, still in the bulletin, says self-managed and on-premises products are not impacted and that the listed releases have been verified as authentic. ([HashiCorp bulletin HCSEC-2026-64](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-11-2026/78844), [HashiCorp status page](https://status.hashicorp.com/incidents/01M9DS6RZCX399J3JDHHHVJ65W))

> **Update Dec 15, 2026 (HashiCorp bulletin HCSEC-2026-64):** HashiCorp's bulletin now shows "Updated Date: December 15, 2026" and has two new sections ([HashiCorp bulletin](https://discuss.hashicorp.com/t/78844)).
>
> - **Dec 14, 2026, 19:31 UTC.** HashiCorp says it is preparing to restore HCP Terraform (previously Terraform Cloud) and that it will make customers re-enable operations for their own tenant. It expected return to service by 8pm Eastern on Monday, Dec 14, which is 01:00 UTC on Dec 15.
> - **Dec 15, 2026, 05:33 UTC.** HashiCorp says: "We have fully restored service of HCP Terraform and customers can resume operations." It turned off auto-apply on all runs and workspaces, so customers must log into HCP Terraform and re-enable auto approve themselves. It extended audit-log retention for Standard and Premium tier customers back to Nov 26, 2026, until Dec 28, 2026.
> - **What HashiCorp says it verified.** On the signing keys: "Our investigation into the exposure of the signing keys is complete and did not identify evidence that the keys were compromised or exfiltrated." On release signing: its review of recorded activity from Dec 4, 2026 through Dec 12, 2026 "identified no unauthorized successful release-signing activity." On repositories and releases: it found "no evidence that any published release was compromised," and says its published Vault, Terraform, Packer, Boundary, Consul, Nomad, Vagrant, provider, container image and package releases were verified as authentic. Third-party and community providers it does not release are out of scope.
> - **What it did.** Inside HCP Terraform it rotated cloud, service-to-service, source-control and internal cryptography credentials and keys, changed network segmentation and access policies, and rebuilt the hosting and deployment infrastructure. It also says it removed all bots from the HashiCorp GitHub organization.
>
> The new sections do not say how the attacker got in, how many customers were affected, or what data was involved. The sections above that describe HCP Terraform as suspended, or the signing keys as an open question, describe the position on the dates shown.

## Free tools, trainings, and runbooks

- [HashiCorp Developer, Dependency Lock File](https://developer.hashicorp.com/terraform/language/files/dependency-lock). How Terraform records and checks provider checksums.
- [HashiCorp Developer, terraform providers lock](https://developer.hashicorp.com/terraform/cli/commands/providers/lock). Pre-populate checksums for every platform you use.
- [HashiCorp Developer, Provider requirements](https://developer.hashicorp.com/terraform/language/providers/requirements). How to pin exact provider versions.
- [GitHub Docs, Security hardening for GitHub Actions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions). Secrets, tokens, and third-party actions.
- [GitHub Docs, Configuring Dependabot version updates](https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuring-dependabot-version-updates). How to pause or limit updates.
- [Renovate, Configuration options](https://docs.renovatebot.com/configuration-options/). How to hold specific packages.
- [OpenSSF Scorecard](https://github.com/ossf/scorecard). Free checks for risky CI settings in your own repositories.
- [SLSA](https://slsa.dev/). A framework for build integrity and provenance.
- [NIST SP 800-218, Secure Software Development Framework](https://csrc.nist.gov/pubs/sp/800/218/final). Practices for protecting build and release systems.

## Sources

### Cited and authoritative

1. [HashiCorp, "HCSEC-2026-64 - Security Update Regarding HashiCorp CI Systems" (Dec 7, 2026, 18:51 UTC)](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems/78844). Used for: the confirmation of potentially malicious CI activity on Dec 5, the credential assessment and rotation, no evidence of compromised releases, the release restrictions, the recommended precautions, and the five network indicators.
2. [Aikido Security, "Stolen HashiCorp release keys put Terraform and Vault users at risk" (Dec 7, 2026)](https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk). Used for: the first disclosure, the two bot accounts, the 12 repositories, the Dec 5 times, the projects whose credentials left, the reported secret types, the no-tampered-release finding, the failed steps, the advice to pin and pause, and the published indicators.
3. [SafeDep, "Two HashiCorp Bots Pushed Secret-Stealing Code to 12 Repositories" (Dec 7, 2026)](https://safedep.io/blog/hashicorp-ci-bot-secret-theft). Used for: confirmed delivery from four repositories, the signing keys placed in one-day artifacts that have expired with no download record, the about-six-hour window, the 15:15, 19:09, and 19:54 times, and the encoded-log channel.
4. [StepSecurity, "Six Payloads in 80 Minutes: How the HashiCorp CI Attacker Adapted When GitHub Pushed Back" (Dec 7, 2026)](https://www.stepsecurity.io/blog/hashicorp-ci-bot-compromise-timeline). Used for: no affected release since Dec 5 as of 16:23 UTC on Dec 7 and 06:55 UTC on Dec 8, the Dec 8 update that HashiCorp deleted six of eight leftover attacker branches, the bots' existing write access left unused, the pull request closed after about 13 minutes, unchanged GitHub Actions tags, the advice to pin actions to SHAs, and the mismatched commit identity.
5. [The Register, "HashiCorp's keys to the kingdom allegedly nicked in GitHub raid" (Dec 7, 2026, 14:45 UTC)](https://www.theregister.com/security/2026/12/07/hashicorps-keys-to-the-kingdom-allegedly-nicked-in-github-raid/5314969). Used for: independent reporting of the claim and the September 2026 Linux package key rotation.
6. [Infosecurity Magazine, "HashiCorp CI Breach Exposes Signing Keys for Terraform and Vault" (Dec 7, 2026)](https://www.infosecurity-magazine.com/news/hashicorp-ci-breach-signing-keys/). Used for: Aikido's lock-file and pre-Dec 5 package advice.
7. [The Stack, "HashiCorp signing keys stolen, repos tampered with" (Dec 7, 2026)](https://www.thestack.technology/hashicorp-signing-keys-stolen-repos-tampered-with/). Used for: Aikido's 05:34 UTC disclosure to HashiCorp.
8. [BleepingComputer, "HashiCorp GitHub breach exposes keys used to publish software" (Dec 7, 2026)](https://www.bleepingcomputer.com/news/security/hashicorp-github-breach-exposes-keys-used-to-publish-software/). Used for: independent reporting of the researchers' findings and their advice.
9. [HashiCorp Discuss, Security category (read Dec 7, 2026, 20:18 UTC)](https://discuss.hashicorp.com/c/security/52). Used for: our check that HCSEC-2026-64 had no update and no rotation-complete notice.
10. [GitHub Docs, Security hardening for GitHub Actions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions). Used for: the warning that automatic redaction is not guaranteed when a secret is transformed.
11. [HashiCorp Developer, Dependency Lock File](https://developer.hashicorp.com/terraform/language/files/dependency-lock). Used for: how Terraform checks installed providers against recorded checksums.
12. [HashiCorp, "HCSEC-2021-12: Codecov security event and HashiCorp GPG key exposure" (Apr 22, 2021)](https://discuss.hashicorp.com/t/hcsec-2021-12-codecov-security-event-and-hashicorp-gpg-key-exposure/23512). Used for: the 2021 precedent of a CI exposure that led to a signing-key rotation.
13. [SecurityWeek, "HashiCorp Restricts Software Releases Following Cyberattack" (Dec 8, 2026)](https://www.securityweek.com/hashicorp-restricts-software-releases-following-cyberattack/). Used for: independent coverage of the bulletin and the researchers' findings; no new HashiCorp statement and no new release as of Dec 8, 2026, per StepSecurity as quoted.
14. [The Hacker News, "HashiCorp Urges Users to Pause Automated Terraform and Vault Upgrades After CI Attack" (Dec 8, 2026)](https://thehackernews.com/2026/12/hashicorp-urges-users-to-pause.html). Used for: independent coverage of the bulletin's advice and the researchers' findings; nothing in the public findings involves secrets customers keep in their own Vault servers.

15. [HashiCorp, "HCSEC-2026-64 - Security Update Regarding HashiCorp CI Systems" (published Dec 7, 2026; updates dated December 8 and December 9, 2026; read Dec 9, 2026)](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-8-2026/78844). Used for: the Dec 9, 2026 addendum: the Dec 8 findings on the Signore1 signing key, release-signing activity from Dec 4 to Dec 8, repository integrity and Vault release binaries; the ongoing review of other credentials, prioritizing Terraform providers and Vault credential engines; the continuing precautionary guidance; and the Dec 9 update on unauthorized access in HCP Terraform and the suspension of HCP Terraform services.
16. [HashiCorp status page, "HashiCorp has identified unauthorized access within the HCP Terraform environment (previously known as Terraform Cloud, Terraform SaaS)" (update timestamped 16:13 UTC, Dec 9, 2026; read Dec 10, 2026, 01:24 UTC)](https://status.hashicorp.com/incidents/01M9DS6RZCX399J3JDHHHVJ65W). Used for: the later Dec 9, 2026 addendum: the incident marked "Investigating" and "Full outage," with HCP Waypoint and HCP Terraform as affected components, and the repeated statement that self-managed and on-premises products are not impacted and out of scope.
17. [BleepingComputer, "HashiCorp confirms Terraform cloud breach, suspends services" (Lawrence Abrams, Dec 9, 2026)](https://www.bleepingcomputer.com/news/security/hashicorp-confirms-terraform-cloud-breach-suspends-services/). Used for: the later Dec 9, 2026 addendum: HashiCorp has not disclosed when the attackers gained access, whether customer data was accessed, or how many customers are potentially impacted, and has not confirmed whether the HCP Terraform breach and the CI compromise are related.
18. [HashiCorp, "HCSEC-2026-64 - Security Update Regarding HashiCorp CI Systems (Updated: December 11, 2026)" (section "December 11, 2026 (18:25 UTC)"; read Dec 12, 2026)](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-11-2026/78844). Used for: the Dec 11, 2026 addendum: "A small subset of customers have been impacted, and we have notified those customers directly"; HCP Terraform services continue to be suspended during ongoing security hardening in preparation for service restoration; the investigation is ongoing; and what the update does not say (what data was involved, how many customers, how the attacker got in, any link to the Dec 5 CI activity). HashiCorp's status page carries the same wording.

### Research and inspiration

- [InfraStack, live tracker CMP-202612-ofgthc](https://infrastack.ai/live/CMP-202612-ofgthc). A running summary of the researchers' findings.
- [HOL, "HashiCorp's release-signing keys were exposed by its own build bots"](https://hol.org/blog/hashicorp-release-keys-stolen). A secondary summary of the artifact question.
- [Crypto Briefing, "HashiCorp signing credentials allegedly stolen in GitHub attack, users told to pause upgrades"](https://cryptobriefing.com/hashicorp-credentials-stolen-github-attack/). Secondary coverage.
- [GitHub Docs, Using secrets in GitHub Actions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions). How Actions secrets and log masking work.
- [GitHub Docs, About security hardening with OpenID Connect](https://docs.github.com/en/actions/security-for-github-actions/security-hardening-your-deployments/about-security-hardening-with-openid-connect). Background on the cloud identity tokens the payloads requested.
- [HashiCorp Developer, Provider requirements](https://developer.hashicorp.com/terraform/language/providers/requirements). Version constraints.
- [HashiCorp Developer, terraform providers lock](https://developer.hashicorp.com/terraform/cli/commands/providers/lock). Multi-platform checksums.
- [SLSA](https://slsa.dev/). Build integrity levels.
- [OpenSSF Scorecard](https://github.com/ossf/scorecard). Repository security checks.
- [NIST SP 800-218, Secure Software Development Framework](https://csrc.nist.gov/pubs/sp/800/218/final). Secure build practices.
- [CISA, tj-actions/changed-files and reviewdog/action supply chain compromise alert (Mar 18, 2025)](https://www.cisa.gov/news-events/alerts/2025/03/18/supply-chain-compromise-third-party-tj-actionschanged-files-cve-2025-30066-and-reviewdogaction). An earlier GitHub Actions secrets case.
- [Sigstore](https://www.sigstore.dev/). Background on signing and transparency for releases.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 8, 2026 | Page created for long-form episode IA-023. | Initial publication |
| Dec 12, 2026 | Added a Dec 11, 2026 addendum: HashiCorp's bulletin update of Dec 11, 2026 (18:25 UTC) says a small subset of HCP Terraform customers has been impacted and was notified directly, and HCP Terraform services remain suspended. Added a timeline row and source 18. Added dated inline notes after "This is not a breach of customer data that anyone has reported" and "Nobody has reported that." Earlier text is unchanged. | New HashiCorp bulletin update, verified Dec 12, 2026 |
| Dec 15, 2026 | Added a Dec 15, 2026 update on HashiCorp's bulletin updates of Dec 14, 2026 (19:31 UTC) and Dec 15, 2026 (05:33 UTC): HCP Terraform is fully restored with auto-apply off until customers re-enable it, no evidence the signing keys were compromised or exfiltrated, and no unauthorized release signing from Dec 4 to Dec 12, 2026. Added two timeline rows and changed the status line. Earlier text is unchanged. | New information, re-verified against primary sources on Dec 15, 2026 |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-023. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

Times on this page are UTC only. Update Dec 15, 2026: added a dated update on HashiCorp's bulletin sections of Dec 14, 2026 (19:31 UTC) and Dec 15, 2026 (05:33 UTC), two timeline rows, and a new status line, checked against the bulletin on Dec 15, 2026. Update Dec 9, 2026: added a dated addendum on HashiCorp's bulletin updates dated December 8 and December 9, 2026, checked against bulletin HCSEC-2026-64 on Dec 9, 2026. Later on Dec 9, 2026: extended that addendum with the UTC times HashiCorp added to its bulletin sections (21:49 UTC on Dec 8 and 16:13 UTC on Dec 9), the status page's full outage for HCP Terraform and HCP Waypoint, and what HashiCorp has not said about entry, customer data and any link to the CI incident, checked against the bulletin, the status page and BleepingComputer. Update Dec 11, 2026 (HashiCorp bulletin): added a dated addendum on HashiCorp's bulletin update of Dec 11, 2026 (18:25 UTC): a small subset of HCP Terraform customers has been impacted and was notified directly, and HCP Terraform services remain suspended; HashiCorp has not said what data was involved, how many customers, how the attacker got in, or whether this is connected to the Dec 5 CI activity. Added a timeline row, source 18, and dated inline notes next to the two earlier lines saying no customer data breach had been reported, which were left unchanged. Checked against the bulletin and the status page on Dec 12, 2026. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
