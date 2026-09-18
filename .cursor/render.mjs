import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join, basename } from "node:path";
import { fileURLToPath } from "node:url";
import MarkdownIt from "markdown-it";

const cursorDir = dirname(fileURLToPath(import.meta.url));
const repoRoot = dirname(cursorDir);
const outDir = join(cursorDir, "preview");
mkdirSync(outDir, { recursive: true });

const md = new MarkdownIt({ html: true, linkify: true, typographer: true });

const page = (title, body, nav) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${title}</title>
<style>
  :root { color-scheme: light dark; }
  body { margin: 0; font-family: -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; }
  .layout { display: flex; min-height: 100vh; }
  nav { width: 260px; background: #0d1117; color: #c9d1d9; padding: 24px 18px; box-sizing: border-box; }
  nav h2 { font-size: 14px; text-transform: uppercase; letter-spacing: .08em; color: #8b949e; }
  nav a { display: block; color: #58a6ff; text-decoration: none; padding: 6px 0; }
  nav a:hover { text-decoration: underline; }
  main { flex: 1; padding: 40px 56px; max-width: 900px; box-sizing: border-box; }
  main img { max-width: 100%; }
  pre, code { background: rgba(110,118,129,.15); border-radius: 6px; }
  pre { padding: 16px; overflow: auto; }
  code { padding: .2em .4em; }
  pre code { padding: 0; background: none; }
  h1, h2 { border-bottom: 1px solid rgba(110,118,129,.3); padding-bottom: .3em; }
</style>
</head>
<body>
<div class="layout">
<nav><h2>Prompt Arsenal</h2>${nav}</nav>
<main>${body}</main>
</div>
</body>
</html>`;

const mdFiles = readdirSync(repoRoot).filter((f) => f.endsWith(".md")).sort();
const nav = mdFiles
  .map((f) => `<a href="./${basename(f, ".md")}.html">${f}</a>`)
  .join("");

for (const file of mdFiles) {
  const source = readFileSync(join(repoRoot, file), "utf8");
  const body = md.render(source);
  const html = page(file, body, nav);
  const target = join(outDir, `${basename(file, ".md")}.html`);
  writeFileSync(target, html);
  console.log(`rendered ${file} -> ${target}`);
}

const indexBody = `<h1>Documentation Preview</h1><ul>${mdFiles
  .map((f) => `<li><a href="./${basename(f, ".md")}.html">${f}</a></li>`)
  .join("")}</ul>`;
writeFileSync(join(outDir, "index.html"), page("Index", indexBody, nav));
console.log(`rendered index -> ${join(outDir, "index.html")}`);
console.log(`\n${mdFiles.length} markdown file(s) rendered.`);
