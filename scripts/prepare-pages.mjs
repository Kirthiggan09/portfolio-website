// Arranges the static export for GitHub Pages.
// GitHub already serves the artifact under /portfolio-website/, so the export's contents go at the artifact root.
import { cpSync, copyFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const client = path.join(root, "dist/client");
const site = path.join(root, "_site");
const basePath = "portfolio-website";
const exported = path.join(client, basePath);

if (!existsSync(path.join(client, `${basePath}.html`))) {
  throw new Error("Static export not found. Run npm run build:pages first.");
}

rmSync(site, { recursive: true, force: true });
mkdirSync(site, { recursive: true });
cpSync(exported, site, { recursive: true });
copyFileSync(path.join(client, `${basePath}.html`), path.join(site, "index.html"));
if (existsSync(path.join(client, "404.html"))) copyFileSync(path.join(client, "404.html"), path.join(site, "404.html"));
console.log(`Prepared ${site}; Pages serves it at /${basePath}/`);
