#!/usr/bin/env node
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = "content/logs";
const IMAGES_DIR = "public/log-images";

const slugify = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

const today = () => new Date().toISOString().slice(0, 10);

const usage = () => {
  console.log([
    "Uso: node scripts/new-devlog.mjs --title \"Título\" --tag react --tag typescript [--date 2026-11-05] [--image /log-images/slug.webp]",
    "",
    "Cria content/logs/<slug>.md a partir de um template. O slug é gerado a partir do título.",
    "Se o slug já existir, o script recusa sobrescrever.",
  ].join("\n"));
};

const args = process.argv.slice(2);
let title = "";
let date = today();
let tags = [];
let image = "";
let imageAlt = "";
let i = 0;
while (i < args.length) {
  const a = args[i];
  if (a === "--title") { title = args[++i]; }
  else if (a === "--date") { date = args[++i]; }
  else if (a === "--tag") { tags.push(args[++i]); }
  else if (a === "--image") { image = args[++i]; }
  else if (a === "--image-alt") { imageAlt = args[++i]; }
  else if (a === "--help" || a === "-h") { usage(); process.exit(0); }
  i++;
}

if (!title) {
  console.error("Erro: --title é obrigatório.");
  usage();
  process.exit(1);
}

const slug = slugify(title);
const path = join(OUT_DIR, `${slug}.md`);

if (existsSync(path)) {
  console.error(`Erro: "${path}" já existe. Use outro título ou edite o arquivo diretamente.`);
  process.exit(1);
}

const front = [
  "---",
  `title: "${title.replace(/"/g, '\\"')}"`,
  `date: ${date}`,
  `description: "Coloque uma descrição curta do artigo aqui."`,
  ...(image ? [`image: ${image}`] : []),
  ...(imageAlt ? [`imageAlt: "${imageAlt.replace(/"/g, '\\"')}"`] : []),
  `tags: [${tags.join(", ")}]`,
  "---",
  "",
  `# ${title}`,
  "",
  "Escreva o conteúdo do dev log aqui. Use headings `##` e `###`, listas, code blocks, links e imagens.",
  "",
  "Dica: mantenha o tom de registro — o que foi construído, o que deu errado e o que foi aprendido.",
  "",
].join("\n");

writeFileSync(path, front, "utf8");
console.log(`Criado: ${path}`);
console.log(`Slug: ${slug}`);
console.log(`URL: /log/${slug}`);
if (tags.length) console.log(`Tags: ${tags.join(", ")}`);