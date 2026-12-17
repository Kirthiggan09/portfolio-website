// Arranges the static export so GitHub Pages can serve it from /portfolio-website/.
import { cpSync, copyFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const client = path.join(root, "dist/client");
const site = path.join(root, "_site");
const basePath = "portfolio-website";

if (!existsSync(path.join(client, `${basePath}.html`))) {
  throw new Error("Static export not found. Run GITHUB_PAGES=1 npx vite build first.");
}

rmSync(site, { recursive: true, force: true });
mkdirSync(path.join(site, basePath), { recursive: true });
cpSync(path.join(client, basePath), path.join(site, basePath), { recursive: true });
copyFileSync(path.join(client, `${basePath}.html`), path.join(site, basePath, "index.html"));
if (existsSync(path.join(client, "404.html"))) copyFileSync(path.join(client, "404.html"), path.join(site, "404.html"));
console.log(`Prepared ${site} for GitHub Pages at /${basePath}/`);
