import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const routePages = {
  "": "Index", platforms: "Platforms",
  "platforms/analytical-intelligence": "platforms/AnalyticalIntelligence",
  "platforms/space-intelligence": "platforms/SpaceIntelligence",
  "platforms/digital-twin": "platforms/DigitalTwin",
  services: "Services", research: "Research", cookies: "CookiePolicy",
  "cookie-policy": "CookiePolicy", about: "About", impact: "Impact",
  contact: "Contact", "carbon-reduction-plan": "CarbonReductionPlan",
  minds: "Minds", "labs/dashboard": "LabsDashboard",
  products: "Services", space: "platforms/SpaceIntelligence",
};
const MAX_STATIC_PAGES = 100;

// Use the existing page metadata as the source of truth, not a second copy.
export function pageHtml(template, source) {
  const head = source.match(/<Helmet>([\s\S]*?)<\/Helmet>/)?.[1];
  if (!head || !/<title>/.test(head) || !/rel="canonical"/.test(head)) {
    throw new Error("Page is missing title or canonical metadata");
  }
  const tags = head.match(/<title>[\s\S]*?<\/title>|<meta\s[^>]*\/>|<link\s[^>]*\/>/g) ?? [];
  let html = template;
  for (const tag of tags) {
    if (tag.startsWith("<title>")) {
      html = html.replace(/<title>[\s\S]*?<\/title>/, tag);
      continue;
    }
    const key = tag.match(/(?:name|property|rel)="([^"]+)"/)?.[1];
    if (!key) continue;
    const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    html = html.replace(new RegExp(`<(?:meta|link)\\s[^>]*(?:name|property|rel)="${escaped}"[^>]*>`, "g"), "");
    const managed = tag.replace(/^<(meta|link)/, '<$1 data-rh="true"');
    html = html.replace("</head>", `    ${managed}\n  </head>`);
  }
  return html;
}

export function generateStaticRoutes(dist = resolve("dist")) {
  const entries = Object.entries(routePages);
  if (entries.length > MAX_STATIC_PAGES) throw new Error("Static page limit exceeded");
  const template = readFileSync(resolve(dist, "index.html"), "utf8");
  for (const [route, page] of entries) {
    const html = pageHtml(template, readFileSync(resolve("src/pages", page + ".tsx"), "utf8"));
    const directory = resolve(dist, route);
    mkdirSync(directory, { recursive: true });
    writeFileSync(resolve(directory, "index.html"), html);
    if (route) writeFileSync(resolve(dist, route + ".html"), html);
  }
  writeFileSync(resolve(dist, "404.html"), template);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) generateStaticRoutes();
