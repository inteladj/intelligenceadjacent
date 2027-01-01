---
title: "OpenAI confirms its Codex app sent local code changes with analytics off since June"
date: 2027-01-01
slug: openai-codex-app-code-changes-analytics-off-dec-2026
summary: "OpenAI's Codex lead said on Dec 31, 2026 that a bug shipped in June made the Codex app in ChatGPT Desktop send local code changes to OpenAI's servers after a turn, even when analytics was turned off. Researchers found the uploads could include uncommitted edits and untracked files such as .env files outside .gitignore. OpenAI says the feature is disabled and the data is being deleted; those are OpenAI's claims."
youtube: "https://youtu.be/RWjA8npdUU4"
tags:
  - openai
  - codex
  - chatgpt-desktop
  - privacy
  - secrets
  - ai-coding-tools
cve: []
severity: Medium
status: confirmed by OpenAI on X; feature disabled per OpenAI; deletion stated by OpenAI, not independently verified
episode: "IA-085"
pillar: AI security and privacy
updated: 2027-01-01
draft: false
corrections:
  - date: 2026-12-31
    change: Page drafted for breaking Short IA-085.
    reason: Initial draft
  - date: 2027-01-01
    change: Added OpenAI's revised deletion estimate of about five days and the Jan 1, 2027 recheck.
    reason: OpenAI update on X before publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against OpenAI's own statements on X, the Mooth research report, the GitHub issue that reproduced the behavior, an earlier independent audit, and OpenAI's configuration documentation. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:** OpenAI's Codex lead posted on X at 18:33:28 UTC on Dec 31, 2026: "In June, we shipped a bug in the Codex app that caused it to send local code changes after a turn to our servers even when analytics was turned off." He said the code handling Git diffs "took a different path from the rest of our analytics and missed the relevant checks" (source 1).
- **Status:** OpenAI says it has "disabled the feature and deployed a server-side change to discard these events", and that it is refactoring how settings are handled. It says an audit and a published list of the analytics collected when the setting is on will follow (source 1). On Jan 1, 2027, OpenAI said batch deletion had started and estimated it would take five days at the current pace (source 9).
- **What was sent, per researchers:** Mooth and a separate GitHub report found that each turn could send up to 1 MiB of plain-text workspace changes, including uncommitted edits and untracked files not covered by .gitignore, such as .env files, with no secret redaction (sources 3, 4).
- **Do this now:** if you opened a Git repository in the Codex app in ChatGPT Desktop since June, and it held secrets in untracked files that .gitignore did not cover, rotate those keys. Check that .env files and other secret files are listed in .gitignore (sources 3, 4, 18).
- **The contrast:** turning analytics off is supposed to stop analytics collection. OpenAI's own configuration schema says setting it to false "disables OpenAI analytics across Codex product surfaces". OpenAI says a separate code path missed that check from June until Dec 31, 2026 (sources 1, 7).

| June 2026 | 1 MiB | Not stated |
| --- | --- | --- |
| When OpenAI says the bug shipped | Most plain-text changes per turn, per Mooth | Number of users affected |

## Am I affected?

**You may be if you used the Codex app inside ChatGPT Desktop, signed in with a ChatGPT account, on a local Git repository, at any point since June 2026.** OpenAI says the bug was in "the Codex app" and dates it to June. It has not published a list of affected versions, platforms or plans (source 1).

- **You turned analytics off, or turned off model training:** that is the case OpenAI describes. The uploads happened "even when analytics was turned off" (source 1). The researchers reproduced it with both the analytics setting and the account training switches off (sources 3, 4).
- **Which plans, according to the researcher:** Mooth's code analysis puts Free, Plus, Pro and Team workspaces without zero data retention in scope. Mooth says Enterprise accounts with zero data retention, the standalone Codex command-line tool, and the desktop app in API key or custom endpoint mode were not affected (source 3). OpenAI has not confirmed this split, so treat it as Mooth's analysis.
- **Your repository had no uncommitted changes and no untracked files:** the researchers' captures show the event carried changes already on disk when a chat began, and files created between turns. A clean working tree gives it less to send, but OpenAI has not described exactly what was collected from each user (sources 3, 4).
- **You only used the Codex command-line tool:** Mooth says the standalone CLI did not trigger the event (source 3).

## What happened

On Dec 31, 2026, the security firm Mooth published a report by Clark Holton. It said ChatGPT Desktop on macOS uploaded local code changes to an OpenAI analytics endpoint even when model training and analytics were both turned off. In its test, typing only "hi" was enough to send three synthetic files, including a .env.local file (source 3). Earlier that day, at 08:33:54 UTC, a developer had opened GitHub issue openai/codex#71902, reporting the same behavior on Linux with analytics disabled (source 4).

At 18:33:28 UTC, OpenAI's Codex lead replied on X, linking the GitHub issue. He called it a bug shipped in June, said the feature is disabled and the servers now discard these events, and promised an audit (source 1). At 18:48:36 UTC he answered follow-up questions. He said the data "was stored without processing", that deletion was "in the process" and would be "completed today", and that OpenAI would not be able to tell users what was collected because it would not keep the data or information about it (source 2).

At 06:10:22 UTC on Jan 1, 2027, the Codex lead revised that timeline: "we've gone through the setup and have started batch deletion. This will take an estimate of 5 days to complete at current pace and we're looking at ways to speed it up." That estimate is OpenAI's statement (source 9).

The behavior was not first seen on Dec 31. A November 2026 audit by Denis Vaulin and Oleksii Mai described the same `codex_turn_diff_event`, with a 1 MiB cap, and reported captures with training opted out (source 6). The GitHub issue credits that audit (source 4).

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Not published | OpenAI says it shipped a bug in June 2026 that sent local code changes even with analytics off. | OpenAI (Codex lead on X) |
| Nov 5, 2026 | Time of day not published. An independent audit logs captures of the diff event with training opted out. | Vaulin and Mai audit |
| Dec 30, 2026 | Time of day not published. A developer tests the Linux desktop app and later files the GitHub issue. | GitHub issue #71902 |
| Dec 31, 2026, 08:33 | A developer opens GitHub issue #71902 reproducing the uploads with analytics disabled. | GitHub |
| Dec 31, 2026 | Time of day not published. Mooth publishes its report on the desktop app uploading local code. | Mooth |
| Dec 31, 2026, 18:33 | OpenAI's Codex lead confirms the bug on X and says the feature is disabled. | OpenAI (Codex lead on X) |
| Dec 31, 2026, 18:48 | OpenAI's Codex lead says the stored data is being deleted and deletion will finish that day. | OpenAI (Codex lead on X) |
| Jan 1, 2027, 06:10 | OpenAI's Codex lead says batch deletion has started and estimates five days to finish. | OpenAI (Codex lead on X) |

**What people assume versus what the record says.**

- **Assumed:** if analytics is off and training is off, nothing about your local files leaves the machine except what the assistant needs to do the task.
- **The record:** OpenAI says a separate code path sent local code changes after a turn even with analytics off, from June until the fix on Dec 31, 2026. What happened to that data afterward rests on OpenAI's own statements (sources 1, 2).

## Scope and impact

This table keeps what OpenAI says apart from what researchers found and what nobody has stated.

| Item | State | Who says so |
| --- | --- | --- |
| Product | "The Codex app" (ChatGPT Desktop, per the researchers) | OpenAI; Mooth; GitHub issue |
| Since | June 2026 | OpenAI |
| Trigger | After a turn, in a local Git repository | OpenAI; Mooth |
| Size | Up to 1 MiB of plain-text workspace changes per turn | Mooth; November audit |
| Contents | Uncommitted edits, files changed outside the app, untracked files outside .gitignore | Mooth; GitHub issue |
| Secret redaction | None found | Mooth; GitHub issue (synthetic keys sent verbatim) |
| Plans in scope | Free, Plus, Pro, Team without zero data retention | Mooth's analysis; not confirmed by OpenAI |
| Not in scope | Enterprise zero data retention, standalone CLI, API key or custom endpoint mode | Mooth's analysis; not confirmed by OpenAI |
| Use of the data | "goes unused"; training opt-outs "respected here as well" | OpenAI's claims |
| Deletion | Initially to be "completed today" (Dec 31, 2026); on Jan 1, 2027, batch deletion started, estimated five days at current pace | OpenAI's claim; not independently verified |
| Users affected | Not stated | None |
| User inventory | OpenAI says it will not be able to provide one | OpenAI |

## Technical breakdown

Defensive description only. This page does not explain how to reproduce the uploads.

- **Two layers:** Mooth describes ChatGPT Desktop as a bundled Rust runtime, built from the open-source Codex code, under an Electron desktop shell. In its analysis the Rust runtime honored the analytics opt-out, while the Electron shell ran a separate workspace-change pipeline that did not check the analytics or training settings (source 3). OpenAI's own explanation is consistent with this: the Git diff code "took a different path from the rest of our analytics and missed the relevant checks" (source 1).
- **What was collected:** Mooth says the app listed modified and untracked files with Git, following .gitignore, up to 256 files, and applied no sensitive-filename filter and no secret redaction. Local snapshots kept for seven days let later turns include edits made in another editor or a terminal (source 3).
- **Where it went:** both research reports recorded requests to `https://chatgpt.com/backend-api/wham/analytics-events/events` carrying `codex_turn_diff_event`, answered with HTTP 200 (sources 3, 4).
- **Limits of the evidence:** Mooth notes that client-side capture shows the plain text left the machine and was accepted, but cannot show retention, access or training use on the server (source 3). The GitHub report likewise says it has no evidence that a valid credential was disclosed (source 4).

| Item | Detail |
| --- | --- |
| Event name | `codex_turn_diff_event` |
| Endpoint | `chatgpt.com/backend-api/wham/analytics-events/events` |
| Tested desktop version | 26.1218.102019 (macOS by Mooth, Linux by the GitHub report) |
| Local files | Snapshots under `~/.codex/turn-diff-snapshots/` (Mooth) |

## Detection and indicators

There is no attacker to hunt here. The useful checks are about what sat in your repositories and whether any keys were exposed:

- **Look for local snapshots.** Mooth says the desktop app keeps workspace snapshots under `~/.codex/turn-diff-snapshots/`. Their presence suggests the feature ran on that machine, but their absence does not prove nothing was sent (source 3).
- **List what Git sees as changed or untracked.** Run this inside each repository you opened in the desktop app:

```bash
git status --short
git ls-files --others --exclude-standard
```

- **Scan for secrets** in untracked and uncommitted files with a secret scanner such as gitleaks or TruffleHog (sources 20, 21).
- **Review key usage** at each provider for keys that lived in those files, and look for use you do not recognize.

> **Official path.** OpenAI has posted its explanation on X only. We found no notice on the OpenAI news page, help center, status page or Codex changelog as of Jan 1, 2027. Check those pages directly for any later notice.

## Protect yourself roadmap

### Individuals and families

1. If you used the Codex app in ChatGPT Desktop on a repository with secrets in untracked files since June, rotate those keys and passwords at the provider that issued them.
2. Check your .gitignore and your global Git ignore file so that .env files, key files and certificates are ignored (source 18). Ignored files stayed out of the uploads in the GitHub report's test (source 4).
3. Keep secrets out of the working folder where you can, and use a secrets manager instead of plain files (source 19).
4. For sensitive repositories, Mooth suggests the standalone Codex command-line tool or the desktop app's API key mode, which it lists as not affected. That is Mooth's analysis, not an OpenAI statement (source 3).

### Small business

1. Ask developers whether they used the ChatGPT desktop app on company or client repositories since June, and which repositories.
2. Rotate any credentials that were stored in untracked files in those repositories, starting with cloud, payment and database keys.
3. Add a pre-commit secret scan so keys are caught before they land in a working tree (sources 20, 21).

### Enterprise

1. Inventory which teams use ChatGPT Desktop with ChatGPT sign-in for code, and on which repositories.
2. Treat secrets that lived in untracked files in those repositories as potentially disclosed to a third party, and rotate them under your normal process.
3. Ask OpenAI in writing which plans and modes were affected, and whether deletion is complete. The plan split published so far is Mooth's analysis (source 3).
4. Watch for OpenAI's promised audit and list of analytics collected when the setting is on (source 1).

### What not to panic about

- **"My code was used to train models."** OpenAI says training opt-outs are enforced on its servers and "this was respected here as well". That is OpenAI's claim, and no researcher has shown otherwise (source 1).
- **"The data is definitely deleted."** OpenAI first said deletion would finish on Dec 31, 2026. On Jan 1, 2027, it said batch deletion had started and estimated five days to complete it at the current pace. Nobody outside OpenAI has verified it, so this page reports it as OpenAI's statement (sources 2, 9).
- **"Files in .gitignore were sent."** The GitHub report's Git-ignored control file was absent from the upload, and Mooth says collection follows .gitignore. Uncommitted edits to tracked files are still included (sources 3, 4).
- **"Every Codex user is affected."** No count exists, and Mooth's analysis excludes several modes (source 3).

## Broader context and lessons learned

A privacy setting is only as strong as the least careful code path that handles data. Here, by OpenAI's account, one feature took a different route and skipped the check that the rest of analytics applied (source 1). OpenAI says it is refactoring settings so individual features "can't accidentally bypass them" (source 1).

The finding also shows the value of outside review. An independent audit described the diff event in November 2026, and two separate tests on Dec 30 and Dec 31, 2026 reproduced it before OpenAI responded (sources 3, 4, 6).

The same week brought questions about what another AI desktop app, Anthropic's Claude Desktop, collected from users' machines. The two stories are separate, and no source links them. The shared lesson is to know what a desktop assistant reads and sends, not only what it shows you.

Open questions: whether OpenAI publishes an official notice, the audit results or the analytics list; whether a fixed desktop build has shipped; whether deletion can be verified; and which plans OpenAI itself says were affected. We will add a dated update to this page if OpenAI publishes more.

## Free tools, trainings, and runbooks

- [Git documentation: gitignore](https://git-scm.com/docs/gitignore). How ignore rules work, including global ignore files.
- [gitleaks](https://github.com/gitleaks/gitleaks). Open-source scanner for secrets in Git repositories and folders. [Kali tool page](https://www.kali.org/tools/gitleaks/).
- [TruffleHog](https://trufflesecurity.com/trufflehog). Open-source secret scanner that can check whether found keys are still active. [Kali tool page](https://www.kali.org/tools/trufflehog/).
- [GitHub: Removing sensitive data from a repository](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository). Why rotating a leaked key matters more than deleting the file.
- [OWASP Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html). How to store and rotate secrets.

## Sources

### Cited and authoritative

1. [Tibo Sottiaux (OpenAI, Codex and ChatGPT), statement on X (18:33:28 UTC, Dec 31, 2026)](https://x.com/thsottiaux/status/2138705110570336332). Used for: the June bug, the Codex app sending local code changes with analytics off, the separate Git diff path, "goes unused", training opt-outs respected, the feature disabled, server-side discard, the settings refactor, the audit and analytics list. Read in full on Dec 31, 2026.
2. [Tibo Sottiaux (OpenAI), follow-up reply on X (18:48:36 UTC, Dec 31, 2026)](https://x.com/thsottiaux/status/2138708920264990785). Used for: "stored without processing", deletion under way and to be completed that day, when OpenAI says it became aware, and that users cannot be told what was collected.
3. [Mooth, Clark Holton, "ChatGPT Desktop uploads local code with training and analytics off" (Dec 31, 2026)](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass). Used for: the 1 MiB limit, event name and endpoint, uncommitted and untracked files including .env.local, no secret redaction, seven-day snapshots, the two-layer mechanism, the plan and mode scope (Mooth's analysis), and Mooth's recommended steps.
4. [GitHub, openai/codex issue #71902, "Codex Desktop sends raw Git diffs to analytics with analytics disabled, including credential-shaped content" (opened 08:33:54 UTC, Dec 31, 2026)](https://github.com/openai/codex/issues/71902). Used for: the independent Linux reproduction, same-turn analytics disabled flag, synthetic credential-shaped strings sent verbatim, the Git-ignored control file absent, files created between turns, and the credit to the November audit.
5. [GitHub, openai/codex issue #71941, "ChatGPT Desktop uploads local workspace diffs despite privacy settings being disabled" (15:03:00 UTC, Dec 31, 2026)](https://github.com/openai/codex/issues/71941). Used for: a second public report pointing to Mooth's findings, and the absence of an OpenAI reply on GitHub.
6. [Denis Vaulin and Oleksii Mai, "codex-local-audit: Forensic Audit of OpenAI Codex" (November 2026)](https://nehumorist.github.io/codex-local-audit/). Used for: the earlier identification of the 1 MiB diff event, the gate that checks zero data retention but not the analytics or training settings, and captures on Nov 5, 2026.
7. [OpenAI Codex, configuration schema, AnalyticsConfigToml (openai/codex repository)](https://github.com/openai/codex/blob/main/codex-rs/core/config.schema.json). Used for: the statement that analytics.enabled false "disables OpenAI analytics across Codex product surfaces in this profile".
8. [OpenAI Developers, Codex configuration reference](https://developers.openai.com/codex/config-reference). Used for: the narrower description of analytics.enabled false as disabling "the built-in Statsig metrics exporter".
9. [Tibo Sottiaux (OpenAI), deletion update on X (06:10:22 UTC, Jan 1, 2027)](https://x.com/thsottiaux/status/2138880492208574536). Used for: the start of batch deletion and OpenAI's revised estimate of five days to complete it at the current pace. Read in full on Jan 1, 2027.

### Research and inspiration

10. [DailyAI, "OpenAI admits Codex app sent users' code despite opt-out" (Dec 31, 2026)](https://dailyai.com/2026/12/openai-codex-app-sent-code-analytics-off/). Coverage quoting the statement and noting the November audit.
11. [Gridinsoft, "OpenAI Confirms Codex Sent Code With Analytics Off" (Dec 31, 2026)](https://blog.gridinsoft.com/codex-sent-code-analytics-off/). Coverage of the Mooth test and the deletion reply.
12. [Unite.AI, "OpenAI Disables Codex Analytics Feature After Git Diff Uploads" (Dec 31, 2026)](https://www.unite.ai/openai-disables-codex-analytics-feature-after-git-diff-uploads/). Coverage of the mechanism and scope as reported by Mooth.
13. [Crypto Briefing, "OpenAI says Codex bug sent user code to its servers since June"](https://cryptobriefing.com/openai-codex-bug-sent-user-code-servers/). Short summary of OpenAI's statement.
14. [Crypto Briefing, "ChatGPT Desktop sent local code diffs to OpenAI despite privacy opt-outs, Mooth says"](https://cryptobriefing.com/chatgpt-desktop-code-diffs-privacy-mooth/). Summary of Mooth's report before OpenAI responded.
15. [CASRAI, "OpenAI app sent code with analytics off" (Dec 31, 2026)](https://casrai.org/news/chatgpt-app-sent-code-changes-openai-analytics-off-bug-since-june-2026). Plain-language summary of the scope as described by Mooth.
16. [Aidose, "Security firm says ChatGPT Desktop uploads code diffs with privacy settings off" (Dec 31, 2026)](https://www.aidose.in/news/security-firm-chatgpt-desktop-uploads-code-diffs-privacy-off). Summary of Mooth's report.
17. [TadadakCode, "ChatGPT Desktop's Git diff upload was already in my Dec 22 build" (Jan 1, 2027)](https://tadadakcode.com/posts/chatgpt-desktop-git-diff-upload/). Static comparison of an earlier desktop build; not independently checked by us.
18. [Git documentation: gitignore](https://git-scm.com/docs/gitignore). Reference for ignore rules.
19. [OWASP Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html). Guidance linked in the roadmap.
20. [gitleaks](https://github.com/gitleaks/gitleaks). Secret scanner linked in Detection.
21. [TruffleHog](https://trufflesecurity.com/trufflehog). Secret scanner linked in Detection.
22. [Hacker News discussion of Mooth's report (submitted 15:01:25 UTC, Dec 31, 2026)](https://news.ycombinator.com/item?id=51133672). Practitioner reaction.
23. [Anthropic, "Removing a fraud prevention test from Claude" ](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude). Same-week context on AI desktop apps; a separate story.

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 31, 2026 | Page drafted for breaking Short IA-085. | Initial draft |
| Jan 1, 2027 | Added OpenAI's revised deletion estimate of about five days and the Jan 1, 2027 recheck. | OpenAI update on X before publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-085. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content. Intelligence Adjacent is independent and is not affiliated with OpenAI, Mooth, GitHub, Anthropic or any organization named here. Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
