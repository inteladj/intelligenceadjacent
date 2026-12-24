---
# Copy this file to src/content/episodes/<slug>.md, or run:
#   npm run new:episode -- --slug <slug> --episode IA-000 --title "Episode title" --closed-loop
# The filename should match `slug`. Set draft to false when the episode should go live.
# Dates are YYYY-MM-DD. Leave youtube empty until the video URL exists.
# tags: lowercase words, hyphens allowed.
# Closing-the-loop notes pages start from this file. It keeps every section of the IA-003 outline
# (episode-template.md) and adds the closing-the-loop sections.
# Scaffold one with: npm run new:episode -- --slug <slug> --episode IA-000 --title "Episode title" --closed-loop
# Every notes page, including Short-only and breaking episodes, must use this full outline.
# There is no shorter outline. The site check fails a PR that omits a required section.
# The canonical description is docs/notes-template.md. The live reference is the IA-003 notes page.
# A table with the exact headers Time (UTC), Event, and Who says so renders as a timeline.
# Time cells are `Mon D, YYYY` or `Mon D, YYYY, HH:MM` or `Not published`, with no `UTC` suffix.
# Date-only events start with `Time of day not published.` Each event is one line, at most 120 characters.
# Detection uses a list and blockquote callouts, never a fenced prose outline or ASCII arrows.
# The three-column table under TL;DR is the stat strip (values in the header row).
# Do not put a real person's name, photo, location, employer, or personal handle in the file.
# UTC only. No em-dashes. No timezone or place hints.

title: "Episode title"
date: 2026-12-08
updated: 2026-12-08
slug: episode-slug
summary: "One or two sentences. What happened, who it affects, and the first action."
youtube: ""
tags:
  - example
cve: []
severity: Medium
status: disclosed
episode: "IA-000"
pillar: Breaches and incidents
format: closed-loop
topics: []
series: []
tools: []
draft: true
corrections:
  - date: 2026-12-08
    change: Page created
    reason: Initial publication
---

> **How this was made.** This page uses AI-assisted source gathering, timeline cross-checking, and claim checking against primary records. A human reviewed every claim, link, and recommendation before publication. The video narration uses a synthetic voice.

## TL;DR

- **What:**
- **Status:**
- **Exploited?**
- **Do this now:**
- **The contrast:** what people assume, versus what the record says.

| 0 | 0 | 0 |
| --- | --- | --- |
| Short label for the first number | Short label for the second number | Short label for the third number |

## Am I affected?

Who is exposed, who is not, and the conditions that have to all be true.

## What happened

The short version and the timeline. Link the record, not a retelling. Write times in UTC only. Do not put `UTC` in the time cell.

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Dec 8, 2026 | Time of day not published. Vendor publishes its incident update. | Official update |
| Dec 8, 2026, 14:05 | Vendor posts a short follow-up on its official channel. | Official post |
| Not published | Attacker access path, as described by the vendor. | Official update |

## Lab setup outline

The practice environment used in the episode, so viewers can rebuild it safely. Lab or owned targets only. Say which versions were used and where each one came from (official downloads only).

- **Target:**
- **Attacker machine:**
- **Network:** isolated lab network
- **Versions:**

## Technical breakdown

Defensive mechanics only. Extra depth, commands, and indicators belong here or in Detection and indicators, not under a shortened "Going deeper" heading.

## Root cause

The underlying flaw: the code, configuration, design or process that made the attack possible. Cite the advisory, CVE, commit or post-mortem for each point.

## The fix

The patch, configuration change or design fix, and why it removes the root cause rather than the symptom. Link the vendor fix or commit.

## Detection and indicators

What to look for, who published it, and what is not known. Use a list for lure themes or checks, and a blockquote for official paths. Do not use a fenced text block or ASCII arrows here.

**Lure themes to flag** (not confirmed campaigns; expected based on the record):

- "Example lure" you did not start
- An unexpected text or call asking you to read back a code

> **Official path.** Type the organization's address yourself. Do not click a link from the message.

## Detection content

Detection content for this attack, linked to its official source. Use a list or a table; a fenced block only for an actual rule or query, with a real language tag.

- [Sigma rule or vendor detection](https://example.com). Used for: what it detects.
- [Suricata or Zeek content](https://example.com). Used for: what it detects.

## Protect yourself roadmap

### Individuals and families

### Small business

### Enterprise

### What not to panic about

## Broader context and lessons learned

## Free tools, trainings, and runbooks

Name the resource and link it. Say what it is for.

## Tools used

Established open-source tools, linked to the official repo or project site, plus the [Kali tool page](https://www.kali.org/tools/) when the tool is packaged in Kali. Never link mirrors. Each tool listed by its slug under tools: in the front matter gets this episode on its tool page.

### Demo the risk

| Tool | Used for | Official link | Kali tool page |
| --- | --- | --- | --- |
| [Example tool](https://example.com) | What it showed in the lab | [Official repo](https://example.com) | [Kali page](https://www.kali.org/tools/) |

### Detect it

| Tool | Used for | Official link | Kali tool page |
| --- | --- | --- | --- |
| [Example tool](https://example.com) | What it detected | [Official repo](https://example.com) | Not packaged in Kali |

## AI workflow and prompts

Where AI helped at each step, and where it got things wrong and needed checking. Include the prompts that were useful.

### Where AI helped

### Where AI was wrong or needed checking

### Prompts

## Sources

### Cited and authoritative

1. [Primary source](https://example.com). Used for: the specific facts taken from it.

### Research and inspiration

- [Secondary coverage or context](https://example.com)

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Dec 8, 2026 | Page created | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-000. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
