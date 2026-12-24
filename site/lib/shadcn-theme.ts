// midone.css (cli/registry/theme.css) as a shadcn theme: cssVars and css that the shadcn CLI writes
// into the project's own stylesheet. A file to import would not do: shadcn's stylesheet maps every
// color in an @theme inline block (--color-primary: var(--primary)), which comes after any import,
// wins, and makes the utilities read shadcn's --primary, so Midone's colors, dark mode and color
// themes would all be lost. So the tokens go the shadcn way, read from theme.css as it stands:
//
// - each color of @theme becomes a variable of its own (--primary in :root, its dark value in
//   .dark), and @theme inline maps it (--color-primary: var(--primary));
// - the quiet colors of @theme inline (muted, border, ...) go in :root and .dark the same way,
//   in place of shadcn's;
// - a token .dark changes that isn't a color (the raised shadows) gets a variable too, named
//   --midone-<token>, so dark mode still changes it;
// - every other rule (the color themes, the page, the illustration colors, box-stack, less
//   motion) goes in as css, with the color themes setting --primary rather than --color-primary.

type Decls = Record<string, string>;
type Rules = { [key: string]: Rules | string };

/** CSS as [selector, body] in order (a selector can come twice), each body nested objects:
 *  [["@theme", { "--x": "1" }], [".dark", {...}], ["@import \"y\"", {}]]. Comments dropped. */
function parse(css: string): [string, Rules][] {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, "");
  let i = 0;
  const block = (): [string, Rules | string][] => {
    const out: [string, Rules | string][] = [];
    let buf = "";
    let paren = 0;
    while (i < text.length) {
      const ch = text[i++];
      if (ch === "(") paren++;
      if (ch === ")") paren--;
      if (paren > 0) {
        buf += ch;
        continue;
      }
      if (ch === "{") {
        const key = buf.trim().replace(/\s+/g, " ");
        buf = "";
        out.push([key, Object.fromEntries(block())]);
      } else if (ch === "}") break;
      else if (ch === ";") {
        const s = buf.trim().replace(/\s+/g, " ");
        buf = "";
        if (!s) continue;
        if (s.startsWith("@")) out.push([s, {}]);
        else {
          const at = s.indexOf(":");
          out.push([s.slice(0, at).trim(), s.slice(at + 1).trim()]);
        }
      } else buf += ch;
    }
    return out;
  };
  return block() as [string, Rules][];
}

const decls = (r: Rules | string) => Object.entries(r as Rules).filter((e): e is [string, string] => typeof e[1] === "string");

export function shadcnTheme(css: string) {
  const theme: Decls = {};
  const light: Decls = {};
  const dark: Decls = {};
  const rest: Rules = {};
  const top = parse(css);
  const darkOf = (key: string) => top.filter(([k]) => k === ".dark").flatMap(([, r]) => decls(r)).find(([k]) => k === key)?.[1];

  for (const [sel, body] of top) {
    if (sel.startsWith("@custom-variant")) continue; // shadcn's stylesheet has its own dark variant
    if (sel === "@theme" || sel === "@theme inline") {
      for (const [k, v] of decls(body)) {
        const name = k.slice(2);
        if (name.startsWith("color-")) {
          const own = name.slice(6);
          // Already a mapping to a variable of its own (--color-art-bun: var(--art-bun)).
          if (v === `var(--${own})`) theme[name] = v;
          else {
            light[own] = v;
            // The quiet colors are made from the text color, in dark as in light.
            if (sel === "@theme inline") dark[own] = v;
            theme[name] = `var(--${own})`;
          }
        } else if (name === "radius") light.radius = v;
        else if (darkOf(k)) {
          light[`midone-${name}`] = v;
          theme[name] = `var(--midone-${name})`;
        } else theme[name] = v;
      }
    } else if (sel === ":root" || sel === ".dark") {
      const to = sel === ":root" ? light : dark;
      for (const [k, v] of decls(body)) {
        const name = k.slice(2);
        if (name.startsWith("color-")) to[name.slice(6)] = v;
        else if (sel === ".dark" && theme[name] === `var(--midone-${name})`) to[`midone-${name}`] = v;
        else to[name] = v;
      }
    } else if (sel.includes("data-theme")) {
      // A color theme: the variables the utilities now read.
      rest[sel] = Object.fromEntries(decls(body).map(([k, v]) => [k.replace(/^--color-/, "--"), v]));
    } else rest[sel] = body;
  }
  // shadcn's .dark sets its own value for colors Midone keeps the same in dark (primary-foreground):
  // the light one goes there too, so it isn't left with shadcn's.
  for (const [name, v] of Object.entries(theme)) {
    const own = /^var\(--(.+)\)$/.exec(v)?.[1];
    if (own && own in light && !(own in dark)) dark[own] = light[own];
  }
  return { cssVars: { theme, light, dark }, css: rest };
}
