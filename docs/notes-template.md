# Intelligence Adjacent notes template

Copy this structure into `src/content/episodes/<slug>.md`. The filename should match `slug`. This is the required outline for every companion notes page, including Short-only and breaking episodes. There is no shorter outline. The site check (`npm run check:site`, run after `npm run build`) fails a pull request that omits a required section or component.

The live reference page is [IA-003, the 1Password notes](https://intelligenceadjacent.com/episodes/1password-backend-incident-nov-2026/). A starter file with the same skeleton also lives at `episode-template.md` in the repo root.

Rules: standard US English; dates as Month Day, Year (Nov 25, 2026); incident and advisory times in UTC only; no em-dashes; no real person's name, photo, location, employer, or personal handle; no timezone or place hints; no exploit walkthroughs; say who says so.

The layout turns a markdown table with the exact headers `Time (UTC)`, `Event`, and `Who says so` into the timeline component. Any other headers render as a plain table. The three-column table under TL;DR (values in the header row, short labels in the body row) is the stat strip. Front matter must include `title`, `date`, `slug`, `summary`, `youtube` (empty until the video URL exists), `tags`, `cve`, `severity`, `status`, `episode`, `pillar`, `updated`, `draft`, and `corrections`.

You may add an episode-specific section (for example "What was taken" or "Scope and impact") between "What happened" and "Technical breakdown." Do not rename or skip the required headings below.

---

```markdown
---
title: "Episode title"
date: 2026-11-25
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
updated: 2026-11-25
draft: true
corrections:
  - date: 2026-11-25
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

The short version, then the official timeline. Times are UTC only. Where a source has not published a time of day, say so rather than guess.

<!-- A table with these exact headers renders as the timeline component. -->

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Mon DD, 2026, HH:MM | What happened | Primary source |

## Technical breakdown

Defensive mechanics only. Tables and code blocks for indicators are fine. No exploit walkthrough.

## Detection and indicators

What to look for, who published it, and what is not known.

## Protect yourself roadmap

### Individuals and families

### Small business

### Enterprise

### What not to panic about

## Broader context and lessons learned

## Free tools, trainings, and runbooks

Name the resource, link it, and say what it is for.

## Sources

### Cited and authoritative

1. [Primary source](https://example.com). Used for: the specific facts taken from it.

### Research and inspiration

- [Secondary coverage or context](https://example.com)

## Corrections log

| Date | Change | Reason |
| --- | --- | --- |
| Mon DD, 2026 | Page created | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-000. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
```
