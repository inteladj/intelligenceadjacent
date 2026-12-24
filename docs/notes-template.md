# Intelligence Adjacent notes template

This is the canonical spec for companion notes pages. Copy the skeleton into `src/content/episodes/<slug>.md`, or run `npm run new:episode -- --slug <slug> --episode IA-000 --title "Episode title"`. The filename must match `slug`. The same starter also lives at `episode-template.md` in the repo root.

Every new notes page, including Short-only and breaking episodes, must follow this outline. There is no shorter outline. The live reference for tone and polish is [IA-003, the 1Password notes](https://intelligenceadjacent.com/episodes/1password-backend-incident-nov-2026/). Where this spec tightens timeline length, time-cell format, or Detection markup, follow this spec for new pages rather than copying older markup from IA-003.

Pages already on the site before this tightening are not backfilled. `npm run check:site` (run after `npm run build`) still requires the shared outline and timeline table on every page, and applies the tighter rules only to new slugs. The grandfathered slugs are listed as `LEGACY_NOTES_SLUGS` in `scripts/check-site.mjs`.

## Language and front matter

Standard US English. Dates in the body are Month Day, Year (Nov 25, 2026). Incident and advisory times are UTC only. No em-dashes. No real person's name, photo, location, employer, or personal handle. No timezone or place hints. No exploit walkthroughs. Say who says so.

Front matter must include `title`, `date`, `slug`, `summary`, `youtube` (empty until the video URL exists), `tags`, `cve`, `severity`, `status`, `episode`, `pillar`, `updated`, `draft`, and `corrections`. Dates in front matter are YYYY-MM-DD.

## Components

| Section or element | Component to use |
| --- | --- |
| How this was made | Blockquote callout (`> **How this was made.** ...`) |
| TL;DR lead-ins | Bullet list with bold labels |
| TL;DR numbers | Three-column stat-strip table (values in the header row, short labels in the body row) |
| What happened timeline | Markdown table with the exact headers `Time (UTC)`, `Event`, and `Who says so` (any other headers render as a plain table) |
| What was taken / Scope and impact, Technical breakdown, Corrections log | Plain tables when a grid is needed (`notes-table`) |
| Detection lure themes and checks | Bullet (or numbered) list, not a fenced text block |
| Detection official paths and reporting addresses | Blockquote callout, not a fenced text block and not ASCII arrows |
| Detection commands or published indicators | A fenced code sample with a real language tag (for example `bash`) only |
| Protect yourself roadmap | Numbered lists under the required `###` headings |
| Sources, tools | Linked lists; each cited source ends with `Used for:` |
| Do not use | A custom HTML stats bar; a `<pre>` outline for Detection; ASCII arrows (`->`) in prose |

## Required section order

Keep these headings, in this order, spelled exactly as written:

1. How this was made (blockquote callout, before the first `##` heading)
2. `## TL;DR` with bold lead-ins (**What:**, **Status:** or equivalent, **Do this now:**, and a contrast where it fits) and a three-column stat-strip table immediately under the list
3. `## Am I affected?`
4. `## What happened`, including the timeline table
5. An impact section, only when the rule below says to include one
6. `## Technical breakdown`
7. `## Detection and indicators`
8. `## Protect yourself roadmap`, with `### Individuals and families`, `### Small business`, `### Enterprise`, and `### What not to panic about`
9. `## Broader context and lessons learned`
10. `## Free tools, trainings, and runbooks`
11. `## Sources`, with `### Cited and authoritative` (each entry ends with `Used for:`) and `### Research and inspiration`
12. `## Corrections log`
13. `## About this page`

Do not replace this outline with "How to protect yourself" and "Going deeper." Do not skip or rename the required headings. Episode-specific `###` subheadings are fine inside a required section.

### When to include an impact section

If the episode is about a confirmed data exposure, a stolen account record, or another concrete "what was taken" question, add `## What was taken, and what it means` immediately after What happened and before Technical breakdown.

If the story needs an inventory but is not a data take (for example a vulnerability, an outage, or a scoped incident without a confirmed take), use `## Scope and impact` in that same slot.

If there is nothing concrete to inventory, omit the impact section and go straight from What happened to Technical breakdown. Do not place an impact heading anywhere else, and do not invent a third heading for this slot.

## Closing-the-loop notes pages

From the channel's closing-the-loop direction, a long-form notes page can opt in with front matter `format: closed-loop`. Start one from `episode-template-closed-loop.md`, or run `npm run new:episode -- --slug <slug> --episode IA-000 --title "Episode title" --closed-loop`.

A closing-the-loop page keeps every section, component and rule above, in the same order. It adds six sections, each in a fixed slot:

| New section | Slot | What it holds |
| --- | --- | --- |
| `## Lab setup outline` | After What happened (and the impact section, if there is one), before Technical breakdown | The practice environment, so viewers can rebuild it on lab or owned targets only |
| `## Root cause` | After Technical breakdown, before Detection and indicators | The code, configuration, design or process flaw, cited to the advisory, CVE, commit or post-mortem |
| `## The fix` | After Root cause, before Detection and indicators | The patch, configuration or design fix, and why it removes the root cause |
| `## Detection content` | After Detection and indicators, before Protect yourself roadmap | Sigma, YARA, Suricata, Zeek or vendor detection content, linked to official sources |
| `## Tools used` | After Free tools, trainings, and runbooks, before Sources | `### Demo the risk` and `### Detect it`, each with a table headed `Tool`, `Used for`, `Official link`, `Kali tool page` |
| `## AI workflow and prompts` | After Tools used, before Sources | `### Where AI helped`, `### Where AI was wrong or needed checking`, and `### Prompts` |

Tool links go to the official repo or project site, plus the Kali tool page (`https://www.kali.org/tools/...`) when the tool is packaged in Kali. Never link mirrors.

Optional front matter for these pages:

- `tools`: tool slugs from `src/data/tools.json`. Each listed tool's page links this episode. Required (not empty) once the page is published.
- `topics` and `series`: hub slugs from `src/data/hubs.ts`. A hub also picks up episodes whose tags match its tag list.

`npm run check:site` applies these rules only to pages with `format: closed-loop`. It checks that the six sections exist, are in their slots, and are not empty; that Tools used and AI workflow and prompts have their subheadings; that the Tools used tables use the headers above and link at least one official source; that Kali links sit under `https://www.kali.org/tools/`; and that `tools`, `topics` and `series` name known slugs. A page without `format: closed-loop` is checked exactly as before, and a closing-the-loop heading on such a page still fails as unexpected.

Pages without `format: closed-loop` are news-era episodes. They are listed in the News archive at `/news-archive/` and keep their `/episodes/<slug>/` URLs. Past episode pages are not backfilled or edited.

## Timeline rules

Write times in UTC only, but do not put the letters `UTC` in the time cell. The column header already says Time (UTC).

Allowed time-cell forms:

- `Mon D, YYYY` (for example `Nov 25, 2026`) when the source gives a date but not a time of day. Start the event with `Time of day not published.`
- `Mon D, YYYY, HH:MM` (for example `Nov 25, 2026, 17:28`) when the source gives a clock time
- `Not published` when the source has not given a date

Do not write `Nov 25, 2026, 17:28 UTC`, and do not use ISO dates, ranges, or "before/after" phrases in the time cell. Put qualifiers in the event line, or in the prose around the table, if they matter.

Each event is one short line, about 60 to 120 characters, in the same voice as the IA-003 timeline. The site check caps new-page events at 120 characters. If a detail does not fit, keep it in the What happened prose (or the impact section) and leave the event as the short official step. Keep every fact accurate, keep the Who says so source, and do not guess attribution.

## Detection rules

Do not render Detection as a raw text or `<pre>` outline. Use a short intro, a list for lure themes or defensive checks, and a blockquote callout for official paths or reporting addresses. Do not use ASCII arrows (`->`) in prose; write the steps in words ("then", "choose", "send to").

A fenced block is allowed only for actual commands or published indicators, and it must use a real language tag such as `bash`. It is not a substitute for the list or the callout.

---

```markdown
---
title: "Episode title"
date: 2026-12-08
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
updated: 2026-12-08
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

The short version, then the official timeline. Times are UTC only. Where a source has not published a time of day, say so rather than guess.

<!-- A table with these exact headers renders as the timeline component. -->

| Time (UTC) | Event | Who says so |
| --- | --- | --- |
| Dec 8, 2026 | Time of day not published. Vendor publishes its incident update. | Official update |
| Dec 8, 2026, 14:05 | Vendor posts a short follow-up on its official channel. | Official post |
| Not published | Attacker access path, as described by the vendor. | Official update |

## Technical breakdown

Defensive mechanics only. Tables and code blocks for indicators are fine. No exploit walkthrough.

## Detection and indicators

What to look for, who published it, and what is not known. Use a list for lure themes or checks, and a blockquote for official paths. Do not use a fenced text block or ASCII arrows here.

**Lure themes to flag** (not confirmed campaigns; expected based on the record):

- "Example lure" you did not start
- An unexpected text or call asking you to read back a code

> **Official path.** Type the organization's address yourself. Do not click a link from the message.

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
| Dec 8, 2026 | Page created | Initial publication |

## About this page

This companion page is the source of truth for Intelligence Adjacent episode IA-000. It was prepared with AI-assisted research and drafting. A human reviewed the claims, the links, and the recommendations. The narration uses a synthetic voice, and the YouTube upload is labeled as altered or synthetic content.

Times on this page are UTC only. Corrections go to [hello@intelligenceadjacent.com](mailto:hello@intelligenceadjacent.com). Nothing here is legal advice or exploit guidance.
```
