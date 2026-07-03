import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves from https://<user>.github.io/<repo>/
const repo = process.env.GITHUB_PAGES === "true" ? "/kurdish-underground-railroad/" : "/";

export default defineConfig({
  plugins: [react()],
  base: repo,
});
