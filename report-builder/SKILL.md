---
name: report-builder
description: Use when the user asks for a report, explainer, write-up, review, status update, test plan or checklist as a Claude artifact, page or HTML, or asks to "explain X" with visuals, flowcharts or diagrams, or pairs /write-like-me with an artifact or report. Builds a visual page the user can read at a glance.
---

# Report builder

Reports are read by a person who wants to understand something fast. What 10 real reports showed when their reader graded them:

- Every report they would reread had a diagram or flowchart. Each one they rejected was "wall of text" plus "needed a visual here".
- Length is fine when every part has its own picture: a 14,000-word report with a broken vs fixed flowchart per finding worked, a 20,000-word one with long text runs did not.
- A summary at the top does not save a report whose body is text.
- Text-only Docs scored worst.

So the job is: one picture per idea, short text beside it, in the order the kind of report needs.

## Steps

1. Pick the kind from the table below. Its outline is the chapter list.
2. Gather the facts first: read the code, issues, logs or runs. Take screenshots of any screen the report talks about, with test data only. When no screenshot is possible, draw the screen as an HTML mock and start its caption with "Mock:".
3. Copy `template.html` from this skill's folder to a working folder outside the project, for example `<temp>/report-<topic>/index.html`, with any images beside it.
4. Fill it: replace every `EXAMPLE` block and keep the structure. Add or remove chapters to fit the outline.
5. Run `node <skill folder>/check.mjs <folder>/index.html` and fix every `fix` line.
6. Run `node <skill folder>/shot.mjs <folder>/index.html` and read every slice it prints (laptop and phone width). Check that every diagram drew, with no source text showing, that diagram labels aren't clipped, and that no text overlaps. Fix once, then publish.
7. Publish. With Claude artifact tools available: publish the folder's files (`index.html` plus images) as an artifact, after reading the tools' own page guide once per session. Without them: give the reader the path of `index.html`.
8. Reply with the link or path and one line on what the report concludes.

## The kinds and their outlines

| Kind | Use for | Chapters, in order | Hero picture |
|---|---|---|---|
| How it works | explain a system, flow, feature or concept | one chapter per stage of the journey, start to end; then the folded "For engineers" block (not a chapter) | the whole route as one flowchart |
| Status | what got done, what works, what needs the user | the story in order (what ran, what broke, what got fixed); last: what's left, as a numbered to-do | a progress strip or big figures (counts, pass rate) |
| Bug or issue | one or more problems and their fixes | per problem: what goes wrong, who it hits, broken flow vs fixed flow, the decision needed | the bug in one flowchart line, broken steps in red |
| Test plan | steps for a person or agent | setup; a map of everything tested; then one card per test: steps, what you should see, a screenshot; known issues last | the map of every path tested |
| Assessment | judging work, a run or a candidate | verdict first; one chapter per criterion or candidate with its evidence picture; questions to ask last | a scorecard or result per item |

A request that mixes kinds takes the outline of its main question and borrows chapters from the others.

## Which visual for which content

Every chapter gets exactly one `figure.vis` (a broken/fixed pair counts as one). Pick by what the text describes:

| The text describes | Draw |
|---|---|
| steps, a flow, a decision | Mermaid `flowchart` (`:::bad`, `:::good`, `:::now` mark steps) |
| something wrong and its fix | `.pair` of 2 flowcharts or 2 screenshots, tagged Broken and Fixed |
| two ways or two states that aren't a bug | `.pair` tagged with their names (Before and After, Option A and Option B); captions say which is which by name, never "left" or "right", since a pair stacks on phones |
| who talks to whom, in order | Mermaid `sequenceDiagram` |
| parts of a system | Mermaid `flowchart` with `subgraph` per machine or service |
| a screen or a message | a real screenshot, or a chat or UI mock in HTML |
| events over time | `.steps` list or a Mermaid `timeline` |
| counts, rates, money | `.figs` big numbers, or a bar chart as HTML rows with % widths |
| results per item | `.board` table, the words Pass and Fail beside any color |
| things to do | `.todo` numbered list |

Mermaid rules: short labels (under 6 words), no `<br>` or HTML in labels, `TD` direction inside a `.pair`, at most about 10 nodes per diagram; split a bigger one. Decisions are plain boxes with `yes` and `no` on the arrows, not `{diamond}` nodes, which take 3 times the space. The hero diagram is `LR` with at most 5 boxes, so it fits the first screen.

## Writing

- **The hero:** the title states the finding ("Discount codes cut the price, then checkout adds it back"), not the topic. The `.lead` answers the question in 1 or 2 sentences.
- **Each chapter:** a heading that states its point, then at most 3 short paragraphs of at most 3 sentences each, then its visual. More to say: split the chapter, or fold detail into `<details><summary>For engineers</summary>`.
- **Voice:** casual and plain, with normal capitals, like a coworker explaining at a desk. Give the reason in the same sentence with "since" or "so". If a voice skill such as `write-like-me` is installed, use its wording rules for the sentences. Headings, lists, tables and visuals always stay: they are the report's structure.
- **Jargon:** every term a non-expert might not know goes in "Words you'll see" (under 15 words each) and gets a short bracket explanation at its first use in the text: "the cache (a saved copy of the total)".
- **Numbers, not adjectives:** "37 orders, RM 410", not "many orders".
- Keep code names, file paths, commands and product names exactly as they are.

## Format

A web page by default. Use the Docs type (`create_from_type`, then the docs skill) only when the user says the report will be edited by others or exported to Word or PDF. It still gets one visual per section, through Docs' own diagram blocks.

## Common mistakes

| Mistake | Fix |
|---|---|
| A chapter of paragraphs with the picture "coming later" | The visual sits beside its own text in the same chapter |
| One big diagram at the top, text below | Hero picture sums up; each chapter still gets its own |
| A voice skill strips the headings | Voice skills set the sentences only; this skill sets the layout |
| Hero diagram fills the whole first screen | `LR`, at most 5 boxes, no diamonds |
| Title names the topic ("Telegram bot review") | Title states what the user should take away |
| Diagram shows its source text or a syntax error | Short plain labels, no HTML in them; re-run step 6 |
