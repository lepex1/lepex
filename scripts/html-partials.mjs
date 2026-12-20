// Build-time HTML partials: expands `<!-- @include name {...} -->` directives in
// page HTML with the contents of `partials/<name>.html`.
//
// Partial syntax: `{{var}}` is substituted with the value from the JSON arguments
// of the include directive; `{{#var}}...{{/var}}` renders when the value is truthy,
// `{{^var}}...{{/var}}` when it is falsy. Output is not HTML-escaped (values are
// authored locally). A directive that sits on its own line is replaced by the
// partial indented at the directive's own indentation.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const PARTIALS_DIR = path.join(ROOT, "partials");

const INCLUDE_RE = /^([ \t]*)<!--\s*@include\s+([a-z0-9-]+)(?:\s+(\{[^\n]*\}))?\s*-->[ \t]*\r?$/gm;
const TOKEN_RE = /\{\{\s*([#^/]?)\s*([a-z0-9_-]+)\s*\}\}/gi;

function readPartial(name) {
  const file = path.join(PARTIALS_DIR, `${name}.html`);
  let source;
  try {
    source = fs.readFileSync(file, "utf8");
  } catch {
    throw new Error(`html-partials: partial "${name}" not found at ${file}`);
  }
  return { source: source.replace(/\r\n/g, "\n"), where: `partials/${name}.html` };
}

function parse(template, where) {
  const root = { body: [] };
  const stack = [root];
  let pos = 0;
  let m;
  TOKEN_RE.lastIndex = 0;
  while ((m = TOKEN_RE.exec(template))) {
    const parent = stack[stack.length - 1];
    if (m.index > pos) parent.body.push({ type: "text", value: template.slice(pos, m.index) });
    pos = TOKEN_RE.lastIndex;
    const sigil = m[1];
    const key = m[2];
    if (sigil === "#" || sigil === "^") {
      const node = { type: sigil === "#" ? "section" : "inverted", key, body: [] };
      parent.body.push(node);
      stack.push(node);
    } else if (sigil === "/") {
      if (stack.length === 1 || parent.key !== key) {
        throw new Error(`html-partials: unexpected {{/${key}}} in ${where}`);
      }
      stack.pop();
    } else {
      parent.body.push({ type: "var", key });
    }
  }
  if (stack.length !== 1) {
    throw new Error(`html-partials: unclosed {{${stack[stack.length - 1].key}}} in ${where}`);
  }
  if (pos < template.length) root.body.push({ type: "text", value: template.slice(pos) });
  return root;
}

function evaluate(nodes, vars, where) {
  let out = "";
  for (const node of nodes) {
    if (node.type === "text") {
      out += node.value;
    } else if (node.type === "var") {
      if (!(node.key in vars)) throw new Error(`html-partials: unknown variable {{${node.key}}} in ${where}`);
      out += String(vars[node.key] ?? "");
    } else {
      const truthy = Boolean(vars[node.key]);
      if ((node.type === "section") === truthy) out += evaluate(node.body, vars, where);
    }
  }
  return out;
}

function indentBlock(text, indent) {
  return text
    .split("\n")
    .map((line) => (line ? indent + line : line))
    .join("\n");
}

/** Expands all @include directives in an HTML page. `filename` is only used in error messages. */
export function renderHtml(html, filename = "<html>") {
  return html.replace(INCLUDE_RE, (whole, indent, name, rawArgs) => {
    let vars = {};
    if (rawArgs) {
      try {
        vars = JSON.parse(rawArgs);
      } catch (err) {
        throw new Error(`html-partials: invalid JSON arguments for "${name}" in ${filename}: ${err.message}`);
      }
    }
    const { source, where } = readPartial(name);
    const rendered = evaluate(parse(source, where).body, vars, `${where} (included from ${filename})`);
    return indentBlock(rendered.replace(/\n+$/, ""), indent);
  });
}
