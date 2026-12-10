# Skills

Claude Code skills for writing that people can actually read: reports built from pictures instead of walls of text, and rewrites in a plain, casual voice.

| Skill | What it does |
|---|---|
| [`report-builder`](report-builder/SKILL.md) | Turns "make a report" or "explain X" into a visual page: one diagram, screenshot or chart per section, short text beside it, jargon explained up front. |
| [`write-like-me`](write-like-me/SKILL.md) | Rewrites issues, PR bodies, comments and messages in Skooy's voice. Easy to swap for your own. |
| [`what`](what/SKILL.md) | Type `/what` after a long answer: Claude says it again in about 60 casual words. |

## Install

With the [skills CLI](https://skills.sh):

```bash
npx skills add https://github.com/Skooyo/skills --skill report-builder
npx skills add https://github.com/Skooyo/skills --skill write-like-me
npx skills add https://github.com/Skooyo/skills --skill what
```

Or copy the folders into your skills directory:

```bash
git clone https://github.com/Skooyo/skills.git
cp -r skills/report-builder skills/write-like-me skills/what ~/.claude/skills/
```

Start a new Claude Code session so it picks them up.

## report-builder

Claude uses it on its own when you ask for a report, explainer, review, status update, test plan or checklist as a page, or type `/report-builder`.

```text
explain how our checkout applies discount codes, make it easy to follow with visuals
```

It picks one of 5 report outlines, fills a template, checks the result and publishes it:

```mermaid
flowchart LR
  A[Pick the kind] --> B[Gather facts and screenshots] --> C[Fill template.html] --> D[check.mjs] --> E[shot.mjs] --> F[Publish]
```

| Kind | Opens with | Each chapter shows |
|---|---|---|
| How it works | the whole route as one flowchart | one stage of the journey |
| Status | progress strip or big numbers | what ran, broke and got fixed |
| Bug or issue | the bug in one flowchart line | broken flow next to fixed flow |
| Test plan | a map of every path tested | steps, expected result, screenshot |
| Assessment | the verdict | evidence per criterion |

The rules come from grading 10 real reports: every report the reader would reread had a diagram, and every one they rejected was a wall of text. So every chapter gets a visual, at most 3 short paragraphs, and every technical term gets a short explanation.

Files in the folder:

- `template.html`: a worked example page with every building block: hero diagram, "Words you'll see", chapters, broken vs fixed pairs, pass/fail table, big numbers, to-do list. Diagrams use [Mermaid](https://mermaid.js.org) and follow light and dark mode.
- `check.mjs`: fails the page when a chapter has no visual, too many paragraphs or leftover template text.
- `shot.mjs`: screenshots the page in slices at laptop and phone width so Claude can look before publishing.

> [!NOTE]
> `check.mjs` and `shot.mjs` need Node.js 18 or later. `shot.mjs` also needs Chrome, Chromium or Edge; set `CHROME` to its path if it isn't found.

Publishing uses Claude's artifact tools when they're available. Without them, you get the path of the HTML file.

## write-like-me

Type `/write-like-me` after Claude drafts something, or name the text to rewrite.

```text
/write-like-me the bug report above
```

Before: a 700-word bug report with an environment table, repro steps and full logs. After:

> `sync --watch` stops picking up changes after the laptop wakes from sleep, it just sits there with no error
>
> looks like the file watcher dies on resume and nothing restarts it, so new edits never get synced. a plain `sync` still works fine, and restarting `--watch` fixes it until the next sleep

It writes lowercase for chat and small repos, and normal capitals for work messages and reports. In reports it only changes the sentences; headings, tables and diagrams stay.

> [!TIP]
> To make it your voice, open `write-like-me/SKILL.md`, replace "Skooy" with your name, and swap the examples for 5 to 10 messages you really sent. The steps are at the bottom of the file.

## what

Type `/what` when Claude's last answer was too long or too technical. It says it again in 2 to 5 lowercase lines, about 60 words: what happened, what's next, and the one question you need to answer. It borrows its voice from `write-like-me`, so it sounds like you explaining it to a friend.

> the login fix is in, cause was the session cookie expiring before the refresh ran so you got kicked out every hour. i moved the refresh earlier and the 3 login tests pass now. should i push it?

It only runs when you type `/what`, never on its own.

## Use them together

Ask for a report with `/write-like-me` and both skills run: `report-builder` decides the layout and visuals, `write-like-me` sets how the sentences sound.
