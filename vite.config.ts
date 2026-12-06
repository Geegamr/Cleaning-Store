import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves this repo from https://geegamr.github.io/Cleaning-Store/,
// so production builds use that subpath. `npm run dev` stays at the root.
const pagesBase = "/Cleaning-Store/";

// Prerendered HTML bakes in the date; the client starts from the same value.
const buildTime = new Date().toISOString();

export default defineConfig(({ command }) => ({
  base: command === "build" ? pagesBase : "/",
  define: {
    __BUILD_TIME__: JSON.stringify(buildTime),
  },
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
  },
}));
