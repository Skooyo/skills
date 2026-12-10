---
name: what
description: Use only when the user types /what. Restates Claude's last message to the user in Skooy's own casual voice, short, the way a friend would explain it.
disable-model-invocation: true
---

Restate your last message to the user so it sounds like Skooy explaining it to a friend. Output only the restated message.

First read the "Voice" section of `~/.claude/skills/write-like-me/SKILL.md` and use it. Always write lowercase with no apostrophes, since this is chat. If that file is missing, write casual and lowercase.

The restated message is:

1. **Line 1:** what happened, or the answer.
2. **Then:** only what the user needs next, in 1 to 3 more lines of plain sentences joined with commas, "so" and "since".
3. **Last:** the one question or decision from the original message, asked casually ("should i push it?"). Leave it out only when the original asked nothing.

At most about 60 words in total. Keep only what the user needs to understand the result and act on it; drop how it was found, file paths and line numbers unless the user has to open them, and side details. A name, number or link you keep stays exactly as it was. Say what a thing is instead of using a term made up during the work. Keep every decision the user still has to make. Add nothing new.

No lists, tables, headings or bold: just 2 to 5 short lines of text.

## Example

Original: a 15-line message with bold labels, a numbered list of what changed, the test output, and a question about pushing.

Restated:

> the login fix is in, cause was the session cookie expiring before the refresh ran so you got kicked out every hour. i moved the refresh earlier and the 3 login tests pass now. should i push it?
