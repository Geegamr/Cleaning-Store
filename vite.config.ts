import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves this repo from https://geegamr.github.io/Cleaning-Store/,
// so production builds and `npm run preview` use that subpath. `npm run dev`
// stays at the root.
export default defineConfig(({ mode }) => ({
  base: mode === "development" ? "/" : "/Cleaning-Store/",
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
  },
}));
