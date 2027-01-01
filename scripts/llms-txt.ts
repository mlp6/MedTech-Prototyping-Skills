// Quarto post-render script: finish the llms.txt output for AI agents.
//
// Quarto (`website: llms-txt: true`) writes a markdown copy of every page, but
// it names each copy after the source file while linking to (and indexing) the
// HTML output name. Pages that set `output-file`, i.e. all of the lectures, are
// therefore left out of llms.txt and links to them are broken. This script:
//
//   1. renames those copies to match their HTML page
//      (cad-onshape-notes.html -> cad-onshape-notes.llms.md)
//   2. rewrites llms.txt, grouped by the sidebar in _quarto.yml. Pages that are
//      not in the sidebar are not listed.
//
// Link descriptions come from a page's `description` front matter, if present,
// and otherwise from its section headings.

import { parse } from "stdlib/yaml";
import { basename, dirname, join } from "stdlib/path";

// deno-lint-ignore no-explicit-any
type Yaml = any;

const MAX_TOPICS = 10;
const outputDir = Deno.env.get("QUARTO_PROJECT_OUTPUT_DIR") ?? "_site";

function exists(path: string): boolean {
  try {
    Deno.statSync(path);
    return true;
  } catch {
    return false;
  }
}

function frontMatter(qmd: string): Yaml {
  const match = Deno.readTextFileSync(qmd).match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return (match && parse(match[1])) || {};
}

// Site-relative path of the markdown copy that corresponds to a page's HTML.
function markdownPath(qmd: string, meta: Yaml): string {
  let stem = basename(qmd, ".qmd");
  if (meta.format && typeof meta.format === "object") {
    for (const [name, options] of Object.entries<Yaml>(meta.format)) {
      if (/html$/.test(name) && options?.["output-file"]) {
        stem = options["output-file"].replace(/\.html$/, "");
        break;
      }
    }
  }
  return join(dirname(qmd), `${stem}.llms.md`);
}

function describe(meta: Yaml, markdown: string): string {
  if (meta.description) return String(meta.description).replace(/\s+/g, " ").trim();
  const prose = markdown.replace(/^\s*(`{3,}|~{3,})[\s\S]*?^\s*\1\s*$/gm, "");
  const topics = [...prose.matchAll(/^## +(.+)$/gm)].map((m) =>
    m[1].replace(/\\(.)/g, "$1").trim()
  );
  const unique = [...new Set(topics)];
  const shown = unique.slice(0, MAX_TOPICS).join("; ");
  return unique.length > MAX_TOPICS ? `${shown}; and more` : shown;
}

const website = (parse(Deno.readTextFileSync("_quarto.yml")) as Yaml).website;
const baseUrl = website["site-url"].replace(/\/*$/, "/");

function pageEntry(item: Yaml): string | undefined {
  const href: string | undefined = item.href;
  if (!href) return undefined; // placeholder text without a link
  if (/^https?:/.test(href)) return `- [${item.text ?? href}](${href})`;
  if (!href.endsWith(".qmd")) return undefined;

  const meta = frontMatter(href);
  const path = markdownPath(href, meta);
  const file = join(outputDir, path);
  const original = join(outputDir, href.replace(/\.qmd$/, ".llms.md"));
  // The un-renamed copy, when there is one, is always the fresher of the two.
  if (original !== file && exists(original)) Deno.renameSync(original, file);
  if (!exists(file)) {
    console.warn(`llms-txt: no markdown copy of ${href}; leaving it out`);
    return undefined;
  }
  const description = describe(meta, Deno.readTextFileSync(file));
  const link = `- [${item.text ?? meta.title ?? href}](${baseUrl}${path})`;
  return description ? `${link}: ${description}` : link;
}

// Nested sidebar sections are flattened, as llms.txt only has one level.
function entries(items: Yaml[], prefix = ""): string[] {
  return items.flatMap((item) => {
    if (item.section) return entries(item.contents, `${item.section}: `);
    const entry = pageEntry(prefix ? { ...item, text: prefix + item.text } : item);
    return entry ? [entry] : [];
  });
}

const lines = [
  `# ${website.title}`,
  "",
  `> ${website.description}`,
  "",
  "Course website for medical device prototyping skills: CAD (Onshape), electronic design automation (KiCad), microcontroller firmware, and version control (git). Links ending in `.llms.md` are markdown copies of the web pages. Each lecture's slides and notes share the same content, so there is one markdown copy per lecture. To cite a page, replace `.llms.md` with `.html` in its URL.",
];
for (const item of website.sidebar.contents) {
  const list = entries(item.contents ?? []);
  if (list.length) lines.push("", `## ${item.section}`, "", ...list);
}
Deno.writeTextFileSync(join(outputDir, "llms.txt"), lines.join("\n") + "\n");
