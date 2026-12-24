// The sitemap search engines read (robots.txt points here): every page meant to be found,
// built from the same lists as the pages, so a new component or template is in it by itself.
// Left out: the discussions (their comments load by script), admin, thanks and the API.
import type { APIRoute } from "astro";
import { guides } from "../lib/guides";
import { blockEntries, entries } from "../lib/catalog";
import { SITE } from "../lib/seo";
import { TEMPLATES } from "../lib/store";
import { MOCKUPS } from "../lib/mockups";
import { blockGroups, templateBlocks } from "../lib/template-blocks";

export const GET: APIRoute = () => {
  const paths = [
    "/",
    "/components/",
    "/docs/start/",
    "/docs/mcp/",
    ...entries().map((e) => `/docs/${e.name}/`),
    "/blocks/",
    ...blockGroups().map((g) => `/blocks/category/${g.slug}/`),
    ...blockEntries().map((b) => `/blocks/${b.name}/`),
    ...templateBlocks.map((b) => `/blocks/${b.slug}/`),
    "/mockups/",
    ...MOCKUPS.map((m) => `/mockups/${m.name}/`),
    "/templates/",
    ...TEMPLATES.flatMap((t) => (t.family === "midone" ? [`/templates/${t.id}/`, `/templates/${t.id}/docs/`] : [`/templates/${t.id}/`])),
    "/templates/license/",
    "/changelog/",
    "/roadmap/",
    "/guides/",
    ...guides.map((g) => `/guides/${g.slug}/`),
    "/compare/",
    "/refund/",
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
};
