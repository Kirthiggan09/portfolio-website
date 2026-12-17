// Prefixes a path under /public with the deployment base path (empty locally, "/portfolio-website" on GitHub Pages).
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
