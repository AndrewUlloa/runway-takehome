import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

/** The pages of apps/platform. `pnpm dev` runs both apps, and this makes them
 * one site at localhost:4321, as vercel.json does online. */
const PLATFORM =
  "^(/(ja|ko|fr|pt-br))?/(playground|sign-up|console/\\w+)/?(\\?.*)?$|^/(_next|__nextjs)";

export default defineConfig({
  site: "https://first-call-demo.vercel.app",
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    server: {
      proxy: { [PLATFORM]: { target: "http://127.0.0.1:4322", ws: true } },
    },
  },
  devToolbar: { enabled: false },
  redirects: {
    "/": "/guides/quickstart",
    "/api-details/api_changelog": "/changelog",
  },
});
