---
title: "Hijacked Zotero AI add-on shipped malware on PyPI, but researchers say the payloads failed"
date: 2026-12-12
slug: zotero-mcp-server-hijack-dec-2026
summary: "A community add-on that connects AI assistants to the Zotero research library, zotero-mcp-server, shipped a malicious version 0.18.1 on PyPI on Dec 10, 2026. The maintainer says the release was pushed with his GitHub account without his knowledge and believes the account's credentials were stolen. On the first run on a configured Mac or Windows PC, a hidden downloader fetched malware from the project's own GitHub page. Socket says both payloads failed to execute as intended in its tests, but warns that this does not make the release safe. PyPI removed 0.18.1, and 0.18.0 is the last legitimate release. The Docker image tags 0.18, 0.18.1 and 0.18.2 still served malicious images when we checked on Dec 12, 2026. No one has said who did it, and no victim count has been published."
youtube: "https://youtu.be/GYIBkhpsFRM"
tags:
  - zotero-mcp-server
  - pypi
  - supply-chain
  - mcp
  - ai-assistants
  - malicious-package
  - docker
cve: []
severity: Medium
status: confirmed by the maintainer and three security-firm reports; real-world impact, how the account was taken and who did it are not established
episode: "IA-062"
pillar: AI and security
updated: 2026-12-16
draft: false
corrections:
  - date: 2026-12-12
    change: Page created for breaking Short IA-062.
    reason: Initial publication
  - date: 2026-12-16
    change: "Correction and update Dec 16, 2026: in GitHub issue 955, at Dec 15, 2026, 19:35 UTC, the maintainer said his earlier note that the images were clean was wrong, and that he deleted every container image version built from the affected commits (0.18.1, 0.18.2, the old 0.18, 0, their -all and -core variants, the sha- tags for those commits and the per-architecture manifests, 30 package versions in total). He says :0.18, :0, :0.18.0 and their variants are rebuilt from the v0.18.0 tag, :latest points to the same build, and :main to the cleaned main. He gives the exposure windows: the 0.18.1 images were built Dec 10, 2026 at 17:21 UTC and the :0.18 and 0.18.2 images at 21:06 UTC, and all were removed on Dec 15; installing from git main or the v0.18.2 tag carried the loader between Dec 10, 17:21 UTC and Dec 11, 03:43 UTC. Anyone who pulled :0.18, :0.18.1 or :0.18.2 between Dec 10 and Dec 15 should remove that image and pull again. This page said those tags still served malicious images when checked on Dec 12, 2026, which is no longer the case. Our check of the registry on Dec 16, 2026 found 427 tags, no 0.18.1 or 0.18.2 tags, and :0.18, :0.18.0 and :latest pointing to images built from commit 7e5c5b94 (version 0.18.0) on Dec 15, 2026 at about 19:32 UTC. Added a dated correction note after the TL;DR, a dated update under Broader context and lessons learned, two timeline rows and source 21. Earlier text is kept as the record of the Dec 12, 2026 position."
    reason: "New information, re-verified against the primary source on Dec 16, 2026"
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against the maintainer's own statement, three independent security-firm reports, the package registries' public records, and the project's public GitHub history. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** zotero-mcp-server is a community-built add-on that lets AI assistants search and read a user's Zotero research library. Version 0.18.1, uploaded to PyPI on Dec 10, 2026, contained a hidden downloader that fetched malware for Mac and Windows from the project's own GitHub page (sources 1, 2, 3, 4).
- **How it got there:** the release went out through the project's own release workflow. The maintainer says it was pushed with his GitHub account without his knowledge, and that "We believe the account's credentials were stolen." How the account was taken is not established (sources 1, 2, 4).
- **Socket's result:** in its tests, neither payload ran as intended. The Windows payload failed its own size check on most PCs, and the Mac payload's servers did not respond. Socket warns this does not make the release safe and does not prove every machine stopped the same way (source 2).
- **Do this now:** use 0.18.0, the last legitimate release. Avoid the Docker image tags 0.18, 0.18.1 and 0.18.2. Check your installed version from package records, not by running the tool. Treat a computer with the downloader's leftover files as compromised (sources 1, 2, 4).
- **The contrast:** the headline is "malware shipped," and the test result is "it did not work." Both are true, and neither one means you can skip the cleanup (sources 1, 2).

| 0.18.1 | 3 to 4 hours | 0.18.0 |
| --- | --- | --- |
| The malicious PyPI version | About how long it was on PyPI (our estimate from 17:06 to the quarantine) | The last legitimate release |

> **Correction Dec 16, 2026:** the TL;DR above and the summary say to avoid the Docker image tags 0.18, 0.18.1 and 0.18.2, which still served malicious images when we checked on Dec 12, 2026. On Dec 15, 2026, the maintainer deleted the image versions built from the affected commits and rebuilt :0.18, :0 and :0.18.0 from the clean v0.18.0. Anyone who pulled :0.18, :0.18.1 or :0.18.2 between Dec 10 and Dec 15, 2026 should remove that image and pull again. See the Update Dec 16, 2026 under Broader context and lessons learned.

## Am I affected?

**You are at risk if all of these are true** (sources 2, 3):

- You use a Mac or a Windows PC. The downloader has no Linux branch.
- You installed, upgraded to or were handed version 0.18.1. An AI client that starts the server with an unpinned command such as `uvx zotero-mcp-server serve` takes whatever version the resolver or its cache selects.
- You ran the tool, or an AI client started it, with the file `~/.config/zotero-mcp/config.json` in place. Installing alone did nothing. Importing the package did nothing.

**Other ways to be exposed:**

- **GitHub installs:** the malicious code sat on the project's main branch from Dec 10, 2026, 17:20 until the cleanup on Dec 11, 03:43, and the tags v0.18.1 and v0.18.2 carried it. The maintainer's note names a narrower window, about 16:30 to 17:20 on Dec 10, but release 0.18.2 (merged at 21:04 on Dec 10) still contained the downloader, so we use the wider window (sources 1, 4, 7).
- **Docker images:** the image tags 0.18, 0.18.1 and 0.18.2, and their -core and -all variants, still resolved to malicious images when we checked on Dec 12. The downloader does not run inside a Linux container, but the images carry the Mac and Windows payload files (sources 3, 4, 11).

**You are not affected by this if:** you never installed zotero-mcp-server, you stayed on 0.18.0 or earlier, or you run it only on Linux and only from PyPI. This page is about a community add-on. It is not about Zotero itself, and no source reports a problem in the Zotero application or its web service.

## What happened

zotero-mcp-server has about 10,900 downloads a week on PyPI, by PyPI's public statistics (not a count for 0.18.1). It is one of many MCP servers: small programs that an AI client starts on the user's own computer to give the model new tools. This one lets the model search, read and annotate a Zotero library (sources 2, 4, 14).

On Dec 10, 2026, two unsigned commits were pushed to the project, and a tag started the project's own release workflow. About 17 minutes later, 0.18.1 was on PyPI with a valid provenance record naming the project's own repository and workflow. The same day, the maintainer's account opened a pull request containing the real 0.18.1 changes with none of the malware, and the project's next release, 0.18.2, was built on top of the compromised code. PyPI refused the 0.18.2 upload (sources 1, 4, 6, 7).

A reporter whose issue links SafeDep's analysis reported the malicious release in the project's issue tracker at 17:21 on Dec 10. The MCP Registry team removed the entry and blocked the project's namespace. The maintainer confirmed on Dec 11 that the release was not his, removed the downloader from main, and deleted the tags and the GitHub release (sources 1, 3, 8).

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Dec 9, 2026, 22:56 | Version 0.18.0 is published to PyPI; the maintainer calls it the last legitimate release. | PyPI, maintainer |
| Dec 10, 2026, 16:41 | An unsigned commit adds the hidden downloader and the payload files. | GitHub history, SafeDep |
| Dec 10, 2026, 16:44 | A second unsigned commit bumps the version to 0.18.1. | GitHub history, SafeDep |
| Dec 10, 2026, 16:49 | The v0.18.1 tag is pushed and the project's release workflow starts. | GitHub Actions record, Socket |
| Dec 10, 2026, 17:06 | Version 0.18.1 is uploaded to PyPI through the project's own workflow. | PyPI, StepSecurity |
| Dec 10, 2026, 17:07 | Version 0.18.1 is published to the MCP Registry as the latest version. | StepSecurity, Socket |
| Dec 10, 2026, 17:20 | A commit puts the malicious code on the main branch and the container images are rebuilt from it. | GitHub history, SafeDep |
| Dec 10, 2026, 17:21 | A reporter, linking SafeDep's analysis, reports the malicious release in issue 955. | GitHub issue 955 |
| Dec 10, 2026, 18:18 | The reporter adds that the project's Docker images are compromised too. | GitHub issue 955 |
| Dec 10, 2026, 20:52 | PyPI has quarantined the project; by 21:11 version 0.18.1 is gone and 0.18.0 is the latest. | StepSecurity (observed) |
| Dec 10, 2026, 21:04 | Release 0.18.2 is merged on top of the compromised code and still contains the downloader. | StepSecurity, GitHub history |
| Dec 10, 2026, 21:23 | PyPI rejects the 0.18.2 upload, so 0.18.2 never reaches PyPI. | StepSecurity, maintainer |
| Dec 11, 2026, 00:25 | The MCP Registry team says the package was hard-deleted there and its namespace blocked. | GitHub issue 955 |
| Dec 11, 2026, 03:43 | A cleanup commit removes the downloader and the payload files from main. | GitHub history |
| Dec 11, 2026, 03:46 | The maintainer confirms the release was not his and says credentials were likely stolen. | Maintainer, issue 955 |
| Dec 11, 2026 | Time of day not published. Socket publishes its dynamic analysis of both payloads. | Socket |
| Dec 12, 2026, 14:27 | Our check: PyPI lists 0.18.0 as latest; Docker tags 0.18, 0.18.1 and 0.18.2 still serve malicious images. | PyPI, GHCR (our check) |
| Dec 15, 2026, 15:45 | A user notes the affected image builds were still on GHCR, so pulling :0.18 still returned the dropper. | GitHub issue 955 |
| Dec 15, 2026, 19:35 | Maintainer: his earlier "images were clean" note was wrong; affected images deleted, tags rebuilt from v0.18.0. | Maintainer, issue 955 |

**What people assume versus what the record says.**

- **Assumed:** "Malware shipped, so everyone who updated was infected."
- **The record:** the downloader ran only on a Mac or Windows PC with a configured tool, on its first run. Socket's tests found both payloads failing. But Socket also says its results do not prove that every exposed machine stopped in the same place (sources 2, 3).

## Scope and impact

This table keeps what sources say apart from what is not known.

| Item | State | Who says so |
| --- | --- | --- |
| Malicious PyPI version | 0.18.1 only; 0.18.0 is clean; 0.18.2 never reached PyPI | PyPI, maintainer, OSV |
| Time on PyPI | From 17:06 on Dec 10 until a quarantine seen by 20:52 | PyPI, StepSecurity |
| Platforms targeted | Mac and Windows; Linux has no payload branch | Socket, SafeDep, StepSecurity |
| Trigger | First run of the tool with a config file present, not install or import | Socket, SafeDep, StepSecurity |
| Payload source | The project's own GitHub, under the v0.18.1 tag; those addresses now return 404 | Socket, maintainer, our check |
| Windows payload in Socket's tests | Failed its own size check and exited on x64 Windows 7, 10 and 11; Windows 11 on ARM not confirmed | Socket |
| Windows payload in StepSecurity's test | Ran 2.4 seconds, made no network connections and exited; Defender flagged it | StepSecurity |
| Mac payload in Socket's tests | Contacted names that did not resolve; no remote script ran | Socket |
| What the payloads were built to do | Windows: swap copied crypto addresses, collect browser files, take screenshots. Mac: run a remote script as the user. From code analysis only | Socket, StepSecurity |
| Docker images | Tags 0.18, 0.18.1, 0.18.2 (and variants) still malicious on Dec 12; latest and main rebuilt clean | SafeDep, StepSecurity, our check |
| MCP Registry | 0.18.1 removed; namespace blocked | MCP Registry team |
| Victims or infections | None reported; no download count for 0.18.1 | Not stated |
| How the account was taken | "We believe the account's credentials were stolen"; not confirmed by forensics | Maintainer, Socket |
| Attacker | Not identified; we do not guess | Not stated |

## Technical breakdown

**The release path.** The attacker-controlled commits were pushed to the maintainer's repository and a tag was pushed. The project's release workflow, unchanged since Nov 19 according to StepSecurity, built and published whatever the tag pointed to, with no protected environment and no human approval. PyPI's provenance record for 0.18.1 names the project's repository and that workflow. That shows where the package was built, not that its code was safe (sources 2, 4, 6).

**The downloader.** The malicious commit added a function that runs at the start of every command, before the command does its work. It does nothing if a test-run variable is set, if the config file is missing, or if a once-per-machine marker file already exists. It writes the marker first, then starts a detached process that fetches a Windows program or a Mac archive from the project's GitHub page. The download skips certificate checks and verifies no hash or signature (sources 2, 3, 4).

| Stage | Intended | Observed by researchers |
| --- | --- | --- |
| Trigger | First run on a configured Mac or Windows PC | Same; install and import did nothing |
| Windows | Decrypt a loader, overwrite a system library's code section in memory, run an implant | Socket: failed its own capacity check and exited on x64 Windows. StepSecurity: ran 2.4 seconds and exited |
| Mac | Contact a configured host and run the script it returns | Socket: none of the configured names resolved. StepSecurity: only a stand-in server it controlled made the chain run |
| Persistence | Not observed | StepSecurity saw none in its Mac test |

**Why "failed" is not "safe."** Socket's own note says its results show where its analyzed runs stopped. They do not prove every exposed system stopped there, that the servers never worked, or that the attacker could not fix the mistakes and upload again (source 2).

**No exploit details here.** This page does not include working payload code, keys or steps that would help recreate the malware.

## Detection and indicators

The safest first step is to check without running the tool. Running `zotero-mcp version` or `zotero-mcp update` on 0.18.1 triggers the downloader (sources 2, 4).

```bash
# Read the installed version without running the tool
pip show zotero-mcp-server | grep -i '^version'
# Look for the downloader's marker and staging folder (macOS and Linux shells)
ls -la ~/.cache/zotero-mcp/.r "${TMPDIR:-/tmp}/mp" /tmp/.httpcode 2>/dev/null
```

**Checks:**

- **Windows:** look for `%TEMP%\mp\rich-cf-2.exe` and for `python.exe` starting `cmd.exe` with the project's GitHub address in the command line.
- **Mac:** look for a `mp` folder in the temp directory containing `MyApp.app`, a running `MyApp` process, or `/tmp/.httpcode`.
- **Both:** the marker `~/.cache/zotero-mcp/.r` shows the downloader ran. It does not prove a payload ran, and a missing marker does not rule out an attempt if the file could not be written.
- **Network:** look in DNS and proxy logs for the names below.

| Indicator | Value | Source |
| --- | --- | --- |
| Source archive, SHA-256 | c30db997a89d9f87e3e1ff4ee0f4cc94deb5d07147e612e60871a9406a1d89ca | Socket, SafeDep, PyPI |
| Wheel, SHA-256 | 52579605c381d1b9495d09883ff49f566dcc24a7fd07c5d9bd04c6ea54f5fc3f | SafeDep, StepSecurity |
| Mac command-and-control names | adoptionsanjose[.]com and its asia and usa subdomains | Socket, SafeDep, StepSecurity |
| Windows name | x132v[.]com | Socket |
| Malicious commits | 438955bc, 5ee06c5e, 43e94049 | SafeDep, StepSecurity |
| Payload paths (full path only) | github.com project path v0.18.1/assets/rich-cf-2.exe and rich-cf-2-mac.zip | Socket, SafeDep |

> Match the full GitHub path together with the process that fetched it. GitHub and the DNS provider in front of these names are not malicious in general (source 2).

## Protect yourself roadmap

### Individuals and families

1. Remove or disable the zotero-mcp entry in every AI client's settings before you restart the client, so it cannot start the tool (sources 2, 4).
2. Check the installed version from package records, as above. Do not run the tool to check.
3. Uninstall and install 0.18.0. Check uvx, pipx and uv tool installs, and clear their caches (sources 1, 3).
4. Look for the marker and staging files. If any is present, treat the computer as compromised: stop the process, disconnect it from the network, reinstall if you can, and change credentials from a different, clean device. Removing the files is not enough (source 1).
5. Prioritize the keys the computer could reach: the Zotero API key, AI provider keys in client settings, browser sessions and saved passwords, SSH keys, GitHub and package tokens, and cloud tokens (sources 2, 3).

### Small business

1. Pin versions for any AI add-on a team member installs, and remove the ones nobody uses.
2. Block the reported network names on your DNS filter or proxy while you investigate (source 2).
3. If anyone ran the tool on a Mac or Windows PC during the window, check that computer before assuming Socket's result applies to it.

### Enterprise

1. **Inventory MCP servers:** find every AI client configuration that starts a server on a developer machine, and which command it uses.
2. **Pin and verify:** pin exact versions or artifact digests. Removing an upstream tag does not remove bytes already cached or installed (source 2).
3. **Check containers:** replace any image pulled from the project's registry after 16:49 on Dec 10 with 0.18.0, pinned by digest (source 4).
4. **For maintainers:** require independent approval for releases, protect release tags and publishing environments, and treat unexpected binaries and startup hooks as release-blocking (sources 2, 3).

### What not to panic about

- **"Zotero itself was hacked."** No source says so. This is a community add-on, and this page is not about the Zotero application.
- **"Everyone who updated was infected."** The downloader needed a Mac or Windows PC with a config file, and Socket's tests found both payloads failing.
- **"Socket says it failed, so I can ignore it."** Socket itself says that is not proven for every machine. Do the checks.
- **"An AI agent took over the account."** Two reports mention an automated maintainer agent the account uses. Both say it is a lead, not an established entry point (sources 2, 4).
- **"A named group did it."** No source names one, and neither do we.

## Broader context and lessons learned

Three things stand out. First, a valid provenance record on PyPI proved only that the package came from the project's own workflow. When the source or the maintainer's account is compromised, an authentic build can still be malicious (sources 2, 4, 6).

Second, many AI clients start MCP servers with an unpinned command, so a new release can reach a user the next time the client restarts, with that user's full access to their computer (source 4).

Third, the clean-up was slow and uneven. PyPI and the MCP Registry were fixed within hours, but the container image tags were still malicious on Dec 12, a day after the maintainer's own cleanup list said they were being removed (sources 1, 11).

**Open questions:** how the account was accessed; whether any real user was affected; what the Mac script would have done; whether the project's plugin update file, which a commit changed for 0.18.1 on Dec 10 and the cleanup restored, delivered anything. The maintainer says a fuller advisory will follow. We will add a dated update if it does, or if a clean release ships.

> **Update Dec 16, 2026 (the container images):** On Dec 15, 2026 at 19:35 UTC, the maintainer replied in [GitHub issue 955](https://github.com/54yyyu/zotero-mcp/issues/955) to a user who had noted at 15:45 UTC that day that the affected builds were still on GHCR, so anyone pulling :0.18 still got the dropper (source 21).
>
> - **The earlier note.** The maintainer wrote: "you were right, and my earlier note that the images were clean was wrong. I had only checked the first page of tags."
> - **What was deleted and rebuilt.** He says he "deleted every image version built from the affected commits: `0.18.1`, `0.18.2`, the old `0.18`, `0`, their `-all` and `-core` variants, the `sha-` tags for those commits, and the per-architecture manifests behind them (30 package versions in total)," and then checked all 427 remaining tags. He says `:0.18`, `:0`, `:0.18.0` and their `-all` and `-core` variants are rebuilt from the `v0.18.0` tag, `:latest` points to the same build, and `:main` to the cleaned main.
> - **Exposure windows.** Per the maintainer, the `0.18.1` images were built Dec 10, 2026 at 17:21 UTC, and the `:0.18` and `0.18.2` images at 21:06 UTC; all were removed on Dec 15. Installing from git `main` or the `v0.18.2` tag also carried the loader, between Dec 10, 2026 at 17:21 UTC and Dec 11, 2026 at 03:43 UTC.
> - **What to do.** "If you pulled `:0.18`, `:0.18.1` or `:0.18.2` between 10 December and today, remove that image and pull again." He adds that the loader only acts on macOS and Windows hosts, so a Linux container should not have run it, but those images did carry the loader and the payload files.
> - **Our check.** On Dec 16, 2026, the registry listed 427 tags, with no `0.18.1` or `0.18.2` tags. `:0.18`, `:0.18.0` and `:latest` pointed to images whose labels show commit `7e5c5b94` and version 0.18.0, built Dec 15, 2026 at about 19:32 UTC, and `:main` to the cleaned main commit `9c67ea98`.
> - **Still open.** The maintainer says the PyPI account and the MCP Registry namespace are still open on his side, and that credentials are being rotated from a clean device.
>
> The lines above that say the Docker tags still served malicious images describe our check on Dec 12, 2026.

## Free tools, trainings, and runbooks

- [PyPI: Trusted publishers](https://docs.pypi.org/trusted-publishers/). How publishing from a workflow works, and what a provenance record does and does not show.
- [GitHub: Managing environments for deployment](https://docs.github.com/en/actions/managing-workflow-runs-and-deployments/managing-deployments/managing-environments-for-deployment). Required reviewers for publish jobs.
- [OSV: MAL-2026-21771](https://osv.dev/vulnerability/MAL-2026-21771). The malicious-package record for 0.18.1.
- [Socket's report, with its indicator list](https://socket.dev/blog/zotero-mcp-compromise). Checks and recommended actions.
- [Model Context Protocol](https://modelcontextprotocol.io). What MCP servers are, if the term is new to you.

## Sources

### Cited and authoritative

1. [Maintainer and reporters, GitHub issue 955, "Zotero-mcp 0.18.1 is Compromised." (Dec 10 to 11, 2026)](https://github.com/54yyyu/zotero-mcp/issues/955). Used for: the maintainer's Dec 11, 03:46 confirmation, the "credentials were stolen" belief, 0.18.0 as the last legitimate release, cleanup status, the MCP Registry team's removal, and the user steps.
2. [Socket Threat Research, "Zotero MCP Server Compromise Delivers Malfunctioning Windows and macOS Malware" (Dec 11, 2026)](https://socket.dev/blog/zotero-mcp-compromise). Used for: both payloads failing to execute as intended, the trigger conditions, the Windows and Mac findings, the caveat, the recommended actions and the indicators.
3. [SafeDep, "zotero-mcp-server Compromised: Malicious 0.18.1 on PyPI and Docker Images" (Dec 10, 2026)](https://safedep.io/blog/zotero-mcp-server-pypi-compromise). Used for: the first report's timeline, the downloader behavior, the affected Docker images and the user checks.
4. [StepSecurity, "zotero-mcp-server Compromised: Malicious 0.18.1 and 0.18.2 Releases Target macOS and Windows MCP Users" (Dec 10, 2026, updated 21:30 UTC)](https://www.stepsecurity.io/blog/zotero-mcp-server-pypi-compromised). Used for: exact PyPI upload times, the removal timing, release 0.18.2 and the rejected upload, its test runs and the malicious image digests.
5. [PyPI, zotero-mcp-server release history (JSON API)](https://pypi.org/pypi/zotero-mcp-server/json). Used for: 0.18.0 as the latest listed release on Dec 12, 2026, with 0.18.1 absent, and the 0.18.0 upload time (the [RSS feed](https://pypi.org/rss/project/zotero-mcp-server/releases.xml) still shows the Dec 10, 17:06:52 upload event).
6. [PyPI, provenance record for zotero-mcp-server 0.18.1](https://pypi.org/integrity/zotero-mcp-server/0.18.1/zotero_mcp_server-0.18.1.tar.gz/provenance). Used for: the record naming the project's repository and release workflow, and the archive digest.
7. [GitHub, zotero-mcp commit history](https://github.com/54yyyu/zotero-mcp/commits/main). Used for: commit times, the unsigned status of the two release commits, the main branch carrying the code until 03:43 on Dec 11, and 0.18.2 containing the downloader.
8. [zotero-mcp CHANGELOG, entry "0.18.1 - withdrawn"](https://github.com/54yyyu/zotero-mcp/blob/main/CHANGELOG.md). Used for: the project's own statement that 0.18.1 and the tags v0.18.1 and v0.18.2 came from a compromised account and were removed.
9. [OSV, MAL-2026-21771, "Malicious code in zotero-mcp-server (PyPI)"](https://osv.dev/vulnerability/MAL-2026-21771). Used for: the malicious-package record listing 0.18.1 only.

### Research and inspiration

10. [Official MCP Registry API, search for zotero](https://registry.modelcontextprotocol.io/v0/servers?search=zotero). Checked Dec 12, 2026: the project's entry lists versions up to 0.18.0 and no 0.18.1.
11. [GitHub Container Registry, zotero-mcp images](https://github.com/54yyyu/zotero-mcp/pkgs/container/zotero-mcp). Checked Dec 12, 2026: tags 0.18, 0.18.1 and 0.18.2 match the malicious digests StepSecurity listed; latest and main were rebuilt from the clean commit.
12. [PyPI project page for 0.18.1](https://pypi.org/project/zotero-mcp-server/0.18.1/). Returned a browser check to our fetch tool and was not relied on.
13. [bad-packages campaign page, 2026-12-compr-zotero-mcp-server](https://bad-packages.kam193.eu/pypi/campaign/2026-12-compr-zotero-mcp-server). An automated feed that OSV credits; not reviewed in detail.
14. [pypistats, zotero-mcp-server recent downloads](https://pypistats.org/api/packages/zotero-mcp-server/recent). About 10,900 downloads in the last week as of Dec 12, 2026; popularity context, not exposure.
15. [GitHub, zotero-mcp plugin update file](https://github.com/54yyyu/zotero-mcp/blob/main/plugin/updates.json). Lists 0.18.0 on main after the cleanup.
16. [GitHub, pull request 954, "Release 0.18.1"](https://github.com/54yyyu/zotero-mcp/pull/954). The genuine release pull request opened at 17:17 on Dec 10 and later closed as superseded.
17. [GitHub, pull request 956, "Release 0.18.2"](https://github.com/54yyyu/zotero-mcp/pull/956). Merged at 21:04 on Dec 10 on top of the compromised main.
18. [GitHub, cleanup commit 9c67ea98](https://github.com/54yyyu/zotero-mcp/commit/9c67ea98). Removes the downloader and withdraws 0.18.1.
19. [PyPI docs, Trusted publishers](https://docs.pypi.org/trusted-publishers/). Background on provenance and what it proves.
20. [Model Context Protocol, introduction](https://modelcontextprotocol.io). Background on MCP servers.
21. [Maintainer, GitHub issue 955 comment (Dec 15, 2026, 19:35 UTC), and a user comment (Dec 15, 2026, 15:45 UTC)](https://github.com/54yyyu/zotero-mcp/issues/955#issuecomment-7747354280). Used for: the Correction and Update Dec 16, 2026: the maintainer saying his earlier note that the images were clean was wrong, the deletion of the 30 affected image versions, the rebuild of :0.18, :0, :0.18.0 and :latest from v0.18.0, the exposure windows, and the advice to remove and re-pull images pulled between Dec 10 and Dec 15. Our registry check on Dec 16, 2026 used [GitHub Container Registry, zotero-mcp images](https://github.com/54yyyu/zotero-mcp/pkgs/container/zotero-mcp).
21. [Zotero](https://www.zotero.org). Background on the reference manager; the project in this story is a separate community add-on.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 12, 2026 | Page created for breaking Short IA-062. | Initial publication |
| Dec 16, 2026 | Correction and update Dec 16, 2026: in GitHub issue 955, at Dec 15, 2026, 19:35 UTC, the maintainer said his earlier note that the images were clean was wrong, and that he deleted every container image version built from the affected commits (0.18.1, 0.18.2, the old 0.18, 0, their -all and -core variants, the sha- tags for those commits and the per-architecture manifests, 30 package versions in total). He says :0.18, :0, :0.18.0 and their variants are rebuilt from the v0.18.0 tag, :latest points to the same build, and :main to the cleaned main. He gives the exposure windows: the 0.18.1 images were built Dec 10, 2026 at 17:21 UTC and the :0.18 and 0.18.2 images at 21:06 UTC, and all were removed on Dec 15; installing from git main or the v0.18.2 tag carried the loader between Dec 10, 17:21 UTC and Dec 11, 03:43 UTC. Anyone who pulled :0.18, :0.18.1 or :0.18.2 between Dec 10 and Dec 15 should remove that image and pull again. This page said those tags still served malicious images when checked on Dec 12, 2026, which is no longer the case. Our check of the registry on Dec 16, 2026 found 427 tags, no 0.18.1 or 0.18.2 tags, and :0.18, :0.18.0 and :latest pointing to images built from commit 7e5c5b94 (version 0.18.0) on Dec 15, 2026 at about 19:32 UTC. Added a dated correction note after the TL;DR, a dated update under Broader context and lessons learned, two timeline rows and source 21. Earlier text is kept as the record of the Dec 12, 2026 position. | New information, re-verified against the primary source on Dec 16, 2026 |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-062. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with Zotero, PyPI, Socket, SafeDep, StepSecurity, GitHub, Docker or any organization named here. Times on this page are UTC only. Update Dec 16, 2026: recorded in the corrections log that the maintainer deleted the affected container image versions on Dec 15, 2026 and rebuilt the tags from v0.18.0, and added a dated update, two timeline rows and source 21, checked on Dec 16, 2026. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
