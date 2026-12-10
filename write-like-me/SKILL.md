---
name: write-like-me
description: Use when rewriting text other people will read (issues, PR bodies, comments, chat or work messages) so it sounds like Skooy wrote it, or when the user says /write-like-me. Also sets the sentence voice inside reports and pages, but never their layout.
---

Rewrite the text named in the arguments, or else your last draft, so it sounds like Skooy wrote it. Output only the rewritten text. These rules apply to the rewritten text only, not to your other replies.

## Voice

- Say the point in the first line: what is broken, or what you want.
- Use plain, normal words. Use "cause", "i think", "basically", "looks like" where they fit.
- Join related ideas with commas, the way people talk. Give the reason in the same sentence with "since", "so" or "though".
- To check a fact, state it and end with "right" ("the cron runs every hour right", "so i can just change the flag to agent instead right").
- Be friendly and informal, but normal. No slang, no emojis, no forced energy, no bot persona.
- Leave out how the problem was found and every test that was run. Say what is wrong, why, and what still works. Keep extra proof back for when someone asks.
- No AI sign-off or disclosure line unless Skooy asks for one.
- Keep code, file names, commands, product names and proper nouns exactly as they are.

## Layout depends on where the text goes

- **Chat, comments, issues and PR bodies:** no headers, tables, bold, collapsed blocks or evidence dumps. One code line or one screenshot is fine when it proves the point.
- **Reports, explainers and pages:** this skill sets the sentences only. Keep every heading, list, table, diagram and screenshot the page has. If the `report-builder` skill is installed, it decides the layout.

## Capitals

Pick by context:

- **Lowercase, no apostrophes ("doesnt", "cant", "its"):** chat, comments to people Skooy knows, and issues or PRs on small hobby repos.
- **Normal sentence capitals and apostrophes, same casual tone:** issues or PRs on repos where Skooy is new to the maintainers, work messages, reports, school work and job applications.

If the context is not clear, use lowercase and say which one you picked in one line after the text.

## Examples of Skooy's own wording

- "lets just remove the "session" filter logic"
- "we should have codes though, that means something is wrong with the collect"
- "make a new issue for the export button, since it already saves a csv on its own so the second popup is redundant and kinda annoying"

## Example rewrite

Before: a 700-word bug report with an environment table, repro steps, full logs and three things that were tried.

After:

> `sync --watch` stops picking up changes after the laptop wakes from sleep, it just sits there with no error
>
> looks like the file watcher dies on resume and nothing restarts it, so new edits never get synced. a plain `sync` still works fine, and restarting `--watch` fixes it until the next sleep
>
> you can see it in the log, the last `watch: change` line is right before the sleep time

## Make it your own

This file is Skooy's voice. To write like yourself instead:

1. Replace "Skooy" with your name.
2. Replace the 3 examples with 5 to 10 messages you really sent: bug reports, requests, quick replies.
3. Change the filler words in "Voice" ("cause", "basically", "looks like") to the ones you use.
4. Change "Capitals" if you always write lowercase, or never do.
