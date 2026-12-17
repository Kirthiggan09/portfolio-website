import { defineConfig } from "vite";
import vinext from "vinext";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages serves a project repo under /<repo-name>/, and it needs a static export.
// Local development and the default build stay at the site root.
const pagesBasePath = process.env.GITHUB_PAGES === "1" ? "/portfolio-website" : "";

export default defineConfig({
  base: pagesBasePath ? `${pagesBasePath}/` : "/",
  plugins: [
    vinext(
      pagesBasePath
        ? { nextConfig: { basePath: pagesBasePath, output: "export" } }
        : {},
    ),
    tailwindcss(),
  ],
});
