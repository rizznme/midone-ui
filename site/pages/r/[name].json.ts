// Midone UI as a shadcn registry (lib/shadcn.ts): /r/<name>.json, /r/midone-theme.json, /r/registry.json.
import type { APIRoute } from "astro";
import { item, names, registry, themeItem } from "../../lib/shadcn";

export const getStaticPaths = () => [...names(), "midone-theme", "registry"].map((name) => ({ params: { name } }));

export const GET: APIRoute = ({ params }) => {
  const name = params.name!;
  const body = name === "registry" ? registry() : name === "midone-theme" ? themeItem() : item(name);
  return new Response(JSON.stringify(body, null, 2), { headers: { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" } });
};
