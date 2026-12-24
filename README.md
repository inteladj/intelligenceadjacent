# Intelligence Adjacent

Intelligence Adjacent: show notes and deeper help for a faceless cybersecurity, AI and tech news channel.

https://intelligenceadjacent.com

## Run it locally

```bash
npm install
npm run dev
npm run build
```

Episodes live in `src/content/episodes` and start from `episode-template.md`, or `npm run new:episode -- --slug <slug> --episode IA-000 --title "Episode title"`. Every notes page, including Short-only and breaking episodes, must follow the full outline in `docs/notes-template.md` (the live reference is the IA-003 notes page). New pages also have to meet the tighter timeline and Detection rules in that spec. The site check fails a pull request that omits a required section or the timeline table; the tighter rules apply to new slugs only.

Closing-the-loop episodes start from `episode-template-closed-loop.md` (`npm run new:episode -- --slug <slug> --closed-loop`). They keep the full IA-003 outline and add the lab setup, root cause, fix, detection content, tools used, and AI workflow sections described in `docs/notes-template.md`. Topic and series hubs live at `/topics/`, tools at `/tools/`, and earlier news episodes at `/news-archive/`.
