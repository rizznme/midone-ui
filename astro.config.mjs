// The Midone UI site: the components shown live, each in the stack you pick, with their
// docs. It lives in site/ and builds into dist/. `npm run site` to work on it.
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import vue from "@astrojs/vue";
import svelte from "@astrojs/svelte";
import tailwindcss from "@tailwindcss/vite";

/**
 * In dev, Astro turns away any path without a trailing slash (trailingSlash: "always") before
 * Vite's proxy sees it, so /api/session would never reach the backend. This adds the slash to
 * the backend's paths first; the backend answers either way. Production has nginx, not this.
 */
const backend = process.env.MIDONE_BACKEND ?? "http://127.0.0.1:8030";

const backendPaths = {
  name: "midone-backend-paths",
  configureServer(server) {
    // Astro puts its checks at the front of the stack after the server is set up; this goes in
    // front of them the same way, a moment later.
    return () => {
      server.middlewares.stack.unshift({
        route: "",
        handle(req, _res, next) {
          const [path, query] = (req.url ?? "").split("?");
          if (/^\/(api|auth)\//.test(path) && !path.endsWith("/")) req.url = `${path}/${query ? `?${query}` : ""}`;
          next();
        },
      });
    };
  },
};

export default defineConfig({
  site: "https://midone-ui.com",
  srcDir: "./site",
  publicDir: "./site/public",
  outDir: "./dist",
  trailingSlash: "always",
  integrations: [react({ include: ["**/*.tsx"] }), vue(), svelte()],
  devToolbar: { enabled: false },
  server: { port: 4330 },
  // The backend (backend/, cargo run): its API and the sign-in. MIDONE_BACKEND points
  // elsewhere when 8030 is taken (with SERVER_PORT set to match on the backend).
  vite: { plugins: [backendPaths, tailwindcss()], server: { proxy: { "/api": backend, "/auth": backend } } },
});
