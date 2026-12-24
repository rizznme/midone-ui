// The demos for the blocks gallery while the site runs locally (`npm run site`): demo.midone-ui.com
// passed through on http://localhost:4347, with this checkout's site/public/embed/isolate.js in
// each page, so the gallery's live frames show one block before isolate.js is on the server. The
// site's frames use it in dev (lib/template-blocks.ts FRAME_BASE).
//
//   node scripts/demo-proxy.mjs
import http from "node:http";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(import.meta.url), "../..");
const DEMO = "https://demo.midone-ui.com";
const PORT = Number(process.env.PORT ?? 4347);

http
  .createServer(async (req, res) => {
    try {
      const upstream = await fetch(DEMO + req.url, { headers: { "accept-encoding": "identity", accept: req.headers.accept ?? "*/*" }, redirect: "manual" });
      const headers = Object.fromEntries([...upstream.headers].filter(([k]) => !["content-encoding", "content-length", "transfer-encoding", "connection"].includes(k)));
      if (headers.location) headers.location = headers.location.replace(DEMO, `http://localhost:${PORT}`);
      if ((upstream.headers.get("content-type") ?? "").includes("text/html")) {
        // Read fresh each time, so an edit shows on the next load. Inline, it runs before the app.
        const isolate = readFileSync(join(ROOT, "site/public/embed/isolate.js"), "utf8");
        const html = (await upstream.text()).replace("</body>", `<script>${isolate}</script></body>`);
        res.writeHead(upstream.status, headers).end(html);
      } else {
        res.writeHead(upstream.status, headers).end(Buffer.from(await upstream.arrayBuffer()));
      }
    } catch (error) {
      res.writeHead(502).end(String(error));
    }
  })
  // On every address, IPv4 and IPv6, so "localhost" reaches it whichever the browser tries first.
  .listen(PORT, "::", () => console.log(`demo proxy on http://localhost:${PORT}`));
