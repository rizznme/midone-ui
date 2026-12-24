// A component's page as Markdown (lib/component-md.ts), at /docs/<name>.md.
import type { APIRoute } from "astro";
import { entries, type Entry } from "../../lib/catalog";
import { componentMarkdown } from "../../lib/component-md";

export const getStaticPaths = () => entries().map((entry) => ({ params: { name: entry.name }, props: { entry } }));

export const GET: APIRoute = ({ props }) =>
  new Response(componentMarkdown((props as { entry: Entry }).entry), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
