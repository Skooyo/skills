#!/usr/bin/env node
// Screenshots a report page in slices, at laptop width (1200 px) and phone width (390 px).
// node shot.mjs <folder>/index.html [--only=phone|desk] [--theme=light|dark]
//   writes <folder>/shots/desk-1.png ... phone-1.png ...; default is both widths in the system theme
// Needs Chrome, Chromium or Edge. Set CHROME=<path> if it isn't found.
// Each slice frames the page in an iframe offset upward: headless Chrome on Windows can't
// open a 390 px window, and one long screenshot gets shrunk unreadable when viewed.
import { existsSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve, dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2), page = args.find((a) => !a.startsWith("--"));
const opt = (k) => args.find((a) => a.startsWith(`--${k}=`))?.split("=")[1];
if (!page || !existsSync(page)) { console.error("Usage: node shot.mjs <report.html>"); process.exit(2); }
const chrome = [process.env.CHROME,
  "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
].find((p) => p && existsSync(p));
if (!chrome) { console.error("No Chrome found. Set CHROME to its path."); process.exit(2); }

const out = join(dirname(resolve(page)), "shots");
mkdirSync(out, { recursive: true });
const src = pathToFileURL(resolve(page)).href, H = 1400;
// ponytail: fixed slice counts (4 desk, 4 phone, 5600 px of page); a longer page needs more slices here.
const runs = [["desk", 1200, 4], ["phone", 390, 4]].filter(([n]) => !opt("only") || opt("only") === n);
// Chrome's preferredColorScheme: 0 is dark, 1 is light.
const theme = { dark: ["--blink-settings=preferredColorScheme=0"], light: ["--blink-settings=preferredColorScheme=1"] }[opt("theme")] ?? [];
for (const [name, w, n] of runs) for (let i = 0; i < n; i++) {
  const frame = join(out, `_frame.html`);
  writeFileSync(frame, `<!DOCTYPE html><body style="margin:0;overflow:hidden;background:#888"><iframe src="${src}" style="position:absolute;left:0;top:-${i * H}px;width:${w}px;height:${(i + 1) * H}px;border:0"></iframe>`);
  const png = join(out, `${name}-${i + 1}.png`);
  execFileSync(chrome, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--virtual-time-budget=8000",
    `--window-size=${Math.max(w, 800)},${H}`, `--screenshot=${png}`, ...theme, pathToFileURL(frame).href], { stdio: "ignore" });
  console.log(png);
}
rmSync(join(out, "_frame.html"), { force: true });
console.log("Read each slice. Grey on the right of a phone slice is outside the 390 px page, not a bug. A blank slice means the page ended.");
