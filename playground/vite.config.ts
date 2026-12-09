import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import vue from "@vitejs/plugin-vue";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";

// All four stacks on one page, so each component can be seen, and tested, side by side.
export default defineConfig({
  root: new URL(".", import.meta.url).pathname,
  plugins: [tailwindcss(), react({ include: /\.tsx$/ }), vue(), svelte()],
  server: { port: 5320 },
});
