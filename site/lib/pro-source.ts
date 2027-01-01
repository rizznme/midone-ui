// Which file of a Pro template a Pro block's page is, for the `pro add` command on the block's page:
// read from the React templates' routers in the buyers' repository (../midone-templates, or
// MIDONE_PRO_REPO), at build time. Midone's router maps each address to ./pages/<Page>; Kez's has
// { path, element } routes at the top and in each app's preset (presets/<app>/index.tsx, under its
// basePath), each element imported from its page file. Without the repository, no command is shown.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { TemplateBlock } from "./template-blocks";

const REPO = process.env.MIDONE_PRO_REPO ?? join(process.cwd(), "..", "midone-templates");
const read = (rel: string) => (existsSync(join(REPO, rel)) ? readFileSync(join(REPO, rel), "utf8") : "");
/** A module path as a file of the repository: Sales, sales/index, ... */
const fileOf = (base: string) => [".tsx", ".ts", "/index.tsx", "/index.ts"].map((e) => base + e).find((p) => existsSync(join(REPO, p))) ?? null;
const dir = (rel: string) => rel.split("/").slice(0, -1).join("/");

type Route = { pattern: string; file: string };
let routes: { midone: Route[]; kez: Route[]; rocketman: Route[]; tailwise: Route[]; bryo: Route[] } | null = null;

/** Routes of one file: `{ path: "x", element: <Page /> }` and `{ index: true, element: <Page /> }`, each Page's file from its import. */
function fromRoutes(rel: string, base: string): Route[] {
  const src = read(rel);
  const imports = new Map<string, string>();
  for (const m of src.matchAll(/import \{([^}]+)\} from "(\.[^"]+)"/g)) for (const name of m[1].split(",").map((n) => n.trim())) imports.set(name, m[2]);
  const out: Route[] = [];
  for (const m of src.matchAll(/\{\s*(?:path:\s*"([^"]*)"|index:\s*true)\s*,\s*element:\s*<(\w+)/g)) {
    const from = imports.get(m[2]);
    const file = from && fileOf(`${dir(rel)}/${from.replace(/^\.\//, "")}`.replace(/\/\.\//g, "/"));
    if (file) out.push({ pattern: [base, m[1] ?? ""].filter(Boolean).join("/").replace(/\/+/g, "/") || "/", file });
  }
  return out;
}

function load() {
  if (routes) return routes;
  const midone: Route[] = [];
  const router = read("midone-react/src/router.tsx");
  for (const m of router.matchAll(/"(\/[^"]*)":\s*\(\)\s*=>\s*import\("\.\/pages\/([^"]+)"\)/g)) {
    const file = fileOf(`midone-react/src/pages/${m[2]}`);
    if (file) midone.push({ pattern: m[1], file });
  }
  const index = /index: true[^\n]*import\("\.\/pages\/([^"]+)"\)/.exec(router)?.[1];
  const home = index && fileOf(`midone-react/src/pages/${index}`);
  if (home) midone.push({ pattern: "/", file: home });

  const kez: Route[] = fromRoutes("kez-react/src/router.tsx", "/");
  const presets = existsSync(join(REPO, "kez-react/src/presets")) ? readdirSync(join(REPO, "kez-react/src/presets")).filter((d) => !d.includes(".")) : [];
  for (const p of presets) {
    const rel = `kez-react/src/presets/${p}/index.tsx`;
    const src = read(rel);
    const name = /basePath:\s*(\w+|"[^"]+")/.exec(src)?.[1];
    const base = name?.startsWith('"') ? name.slice(1, -1) : new RegExp(`const ${name} = "([^"]+)"`).exec(src)?.[1];
    if (base) kez.push(...fromRoutes(rel, base));
  }
  // Rocketman's router maps each address to its page the same way: "/orders": () => import("./pages/orders/Orders").
  const rocketman: Route[] = [];
  for (const m of read("rocketman-react/src/router.tsx").matchAll(/"(\/[^"]*)":\s*\(\)\s*=>\s*import\("\.\/pages\/([^"]+)"\)/g)) {
    const file = fileOf(`rocketman-react/src/pages/${m[2]}`);
    if (file) rocketman.push({ pattern: m[1], file });
  }
  // Tailwise's router maps each address to its page the same way: "/crm": () => import("./pages/dashboards/Crm").
  const tailwise: Route[] = [];
  for (const m of read("tailwise-react/src/router.tsx").matchAll(/"(\/[^"]*)":\s*\(\)\s*=>\s*import\("\.\/pages\/([^"]+)"\)/g)) {
    const file = fileOf(`tailwise-react/src/pages/${m[2]}`);
    if (file) tailwise.push({ pattern: m[1], file });
  }
  // Bryo's React router: its menu pages in BUILT ("/crm/deals": () => import("@/pages/crm/DealsPage")) and
  // its record pages in RECORDS ({ path: "crm/deals/:id", component: () => import("@/pages/crm/DealDetailsPage") }).
  const bryo: Route[] = [];
  const bryoRouter = read("bryo-react/src/router.tsx");
  for (const m of bryoRouter.matchAll(/"(\/[^"]*)":\s*\(\)\s*=>\s*import\("@\/pages\/([^"]+)"\)/g)) {
    const file = fileOf(`bryo-react/src/pages/${m[2]}`);
    if (file) bryo.push({ pattern: m[1], file });
  }
  for (const m of bryoRouter.matchAll(/path:\s*"([^"]+)",\s*component:\s*\(\)\s*=>\s*import\("@\/pages\/([^"]+)"\)/g)) {
    const file = fileOf(`bryo-react/src/pages/${m[2]}`);
    if (file) bryo.push({ pattern: m[1].startsWith("/") ? m[1] : `/${m[1]}`, file });
  }
  routes = { midone, kez, rocketman, tailwise, bryo };
  return routes;
}

const matches = (pattern: string, path: string) => {
  const a = pattern.split("/").filter(Boolean);
  const b = path.split("?")[0].split("/").filter(Boolean);
  return a.length === b.length && a.every((seg, i) => seg.startsWith(":") || seg === b[i]);
};

/** The React page file a Pro block lives on, as `pro add` takes it, or null. */
export function proSource(block: TemplateBlock): string | null {
  const list = (load() as Record<string, Route[]>)[block.source] ?? [];
  return list.find((r) => matches(r.pattern, block.path))?.file ?? null;
}
