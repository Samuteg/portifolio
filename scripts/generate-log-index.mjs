import { readdir, readFile, writeFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const logsDir = join(projectRoot, "content/logs");
const indexPath = join(projectRoot, "src/content/logIndex.json");
const sitemapPath = join(projectRoot, "public/sitemap.xml");

// Official domain: index.html canonical/OG already used it and the domain
// answers on Vercel, while samuteg.vercel.app returns DEPLOYMENT_NOT_FOUND.
const SITE_URL = "https://portifoliosamuteg.vercel.app";

// Project slugs come from src/content/projects.ts (the source of truth),
// so the sitemap cannot drift when a project is added or renamed there.
const projectsSource = await readFile(
  join(projectRoot, "src/content/projects.ts"),
  "utf8",
);
const PROJECT_SLUGS = [
  ...new Set(
    [...projectsSource.matchAll(/^\s*slug:\s*"([^"]+)"/gm)].map((match) => match[1]),
  ),
];

const unquote = (value) => value.replace(/^"(.*)"$/, "$1");

const parseMeta = (raw) => {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };
  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z-]+):\s*(.*)$/);
    if (kv) meta[kv[1].toLowerCase()] = kv[2].trim();
  }
  return { meta, body: match[2] };
};

const readingTime = (body) => {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
};

const escapeXml = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const files = (await readdir(logsDir))
  .filter((file) => file.endsWith(".md"))
  .sort();

const posts = [];
for (const file of files) {
  const raw = await readFile(join(logsDir, file), "utf8");
  const { meta, body } = parseMeta(raw);
  if (meta.draft === "true") continue;

  const parsedDate = meta.date ? new Date(`${meta.date}T00:00:00Z`) : null;
  posts.push({
    slug: basename(file, ".md"),
    title: unquote(meta.title ?? "Sem título"),
    date: parsedDate && !Number.isNaN(parsedDate.getTime()) ? meta.date : null,
    description: unquote(meta.description ?? ""),
    ...(meta.image ? { image: meta.image } : {}),
    ...(meta.imageAlt ? { imageAlt: unquote(meta.imageAlt) } : {}),
    tags: (meta.tags ?? "")
      .replace(/^\[|\]$/g, "")
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
    readingTime: readingTime(body),
  });
}

posts.sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));

await writeFile(indexPath, `${JSON.stringify(posts, null, 2)}\n`, "utf8");

const urlEntry = (path, priority, lastmod) =>
  [
    "  <url>",
    `    <loc>${escapeXml(`${SITE_URL}${path}`)}</loc>`,
    ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
    `    <priority>${priority}</priority>`,
    "  </url>",
  ].join("\n");

const urls = [
  urlEntry("/", "1.0"),
  urlEntry("/certificados", "0.9"),
  urlEntry("/devlogs", "0.9"),
  urlEntry("/projetos", "0.9"),
  ...PROJECT_SLUGS.map((slug) => urlEntry(`/projetos/${slug}`, "0.8")),
  ...posts.map((post) => urlEntry(`/log/${post.slug}`, "0.7", post.date)),
];

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  "</urlset>",
  "",
].join("\n");

await writeFile(sitemapPath, sitemap, "utf8");

process.stdout.write(
  `Generated src/content/logIndex.json (${posts.length} posts) and public/sitemap.xml\n`,
);
