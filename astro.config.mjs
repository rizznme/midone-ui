// The Midone UI site: the components shown live, each in the stack you pick, with their
// docs. It lives in site/ and builds into dist/. `npm run site` to work on it.
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import vue from "@astrojs/vue";
import svelte from "@astrojs/svelte";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://midone-ui.com",
  srcDir: "./site",
  publicDir: "./site/public",
  outDir: "./dist",
  trailingSlash: "always",
  integrations: [react({ include: ["**/*.tsx"] }), vue(), svelte()],
  devToolbar: { enabled: false },
  server: { port: 4330 },
  vite: { plugins: [tailwindcss()] },
});
