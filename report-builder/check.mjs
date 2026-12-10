#!/usr/bin/env node
// Checks a report page against the rules a script can count.
// node check.mjs <report.html>   exits 1 when something needs fixing
import { readFileSync } from "node:fs";

const file = process.argv[2];
if (!file) { console.error("Usage: node check.mjs <report.html>"); process.exit(2); }
const html = readFileSync(file, "utf8");
const fixes = [], notes = [];

// Folded engineer detail and figures don't count as reading text.
const prose = (s) => s.replace(/<details[\s\S]*?<\/details>/g, "").replace(/<figure[\s\S]*?<\/figure>/g, "");
const words = (s) => prose(s).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;

if (/<!-- EXAMPLE/.test(html)) fixes.push("Template example text is still in the page: replace every EXAMPLE block.");
const hero = html.match(/<header[\s\S]*?<\/header>/)?.[0] ?? "";
if (!/class="lead"/.test(hero)) fixes.push("Hero has no .lead: say the answer in 1 or 2 sentences under the title.");
if (!/class="vis\b/.test(hero)) fixes.push("Hero has no figure.vis: add one picture that sums up the whole report.");
if (!/id="words"/.test(html)) notes.push("No 'Words you'll see' block. Fine only if the report has no jargon.");

const chapters = [...html.matchAll(/<section class="ch"[\s\S]*?<\/section>/g)].map((m) => m[0]);
if (!chapters.length) fixes.push("No <section class=\"ch\"> chapters found.");
chapters.forEach((c, i) => {
  const name = (c.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1] ?? `chapter ${i + 1}`).replace(/<[^>]+>/g, "").trim();
  if (!/<figure class="vis\b/.test(c)) fixes.push(`"${name}": no figure.vis. Every chapter needs a flowchart, screenshot, chart or board.`);
  const p = (prose(c).match(/<p\b/g) ?? []).length;
  if (p > 3) fixes.push(`"${name}": ${p} paragraphs. Keep it to 3 or fewer, or split the chapter.`);
  const w = words(c);
  if (w > 220) fixes.push(`"${name}": about ${w} words of text. Aim for 150 or fewer; fold detail into <details>.`);
});

const total = words(html);
console.log(`${chapters.length} chapters, about ${total} words of reading text (folded detail not counted)`);
notes.forEach((n) => console.log(`note ${n}`));
fixes.forEach((f) => console.log(`fix  ${f}`));
console.log(fixes.length ? `FIX ${fixes.length}` : "PASS");
process.exit(fixes.length ? 1 : 0);
