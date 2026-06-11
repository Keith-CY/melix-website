#!/usr/bin/env bun

const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const site = "https://www.melix.run";

const pages = [
  {
    file: "index.html",
    lang: "en",
    canonical: `${site}/`,
    title: "Melix | Local MLX Workflows on Apple Silicon",
    workflowNeedles: [
      "Expose MLX models as working local endpoints.",
      "Compare throughput, latency, and memory pressure.",
      "Track adapters as local project artifacts.",
      "Score outputs before the workflow moves.",
    ],
  },
  {
    file: "en/index.html",
    lang: "en",
    canonical: `${site}/en/`,
    title: "Melix | Local MLX Workflows on Apple Silicon",
    workflowNeedles: [
      "Expose MLX models as working local endpoints.",
      "Compare throughput, latency, and memory pressure.",
      "Track adapters as local project artifacts.",
      "Score outputs before the workflow moves.",
    ],
  },
  {
    file: "zh/index.html",
    lang: "zh-Hans",
    canonical: `${site}/zh/`,
    title: "Melix | 在 Apple Silicon 上运行本地 AI 工作流",
    workflowNeedles: [
      "把 MLX 模型变成可工作的本地 endpoint。",
      "对比吞吐、延迟和内存压力。",
      "把 adapter 当作本地项目资产追踪。",
      "在工作流继续之前评估输出。",
    ],
  },
];

const failures = [];

function read(file) {
  const fullPath = path.join(root, file);
  if (!fs.existsSync(fullPath)) {
    failures.push(`${file} is missing`);
    return "";
  }
  return fs.readFileSync(fullPath, "utf8");
}

function requireIncludes(haystack, needle, label) {
  if (!haystack.includes(needle)) failures.push(`${label} is missing: ${needle}`);
}

function requireMatch(haystack, pattern, label) {
  if (!pattern.test(haystack)) failures.push(`${label} did not match ${pattern}`);
}

for (const page of pages) {
  const html = read(page.file);
  if (!html) continue;

  requireMatch(html, new RegExp(`<html lang="${page.lang}"`), page.file);
  requireIncludes(html, `<title>${page.title}</title>`, page.file);
  requireIncludes(html, `<link rel="canonical" href="${page.canonical}" />`, page.file);
  requireIncludes(html, `<link rel="alternate" hreflang="en" href="${site}/en/" />`, page.file);
  requireIncludes(html, `<link rel="alternate" hreflang="zh-Hans" href="${site}/zh/" />`, page.file);
  requireIncludes(html, `<link rel="alternate" hreflang="x-default" href="${site}/" />`, page.file);
  requireIncludes(html, `<meta property="og:image" content="${site}/og-melix.png" />`, page.file);
  requireIncludes(html, `<meta property="og:image:width" content="1200" />`, page.file);
  requireIncludes(html, `<meta property="og:image:height" content="630" />`, page.file);
  requireIncludes(html, `<meta name="twitter:card" content="summary_large_image" />`, page.file);

  for (const needle of page.workflowNeedles) {
    requireIncludes(html, needle, `${page.file} static workflow detail`);
  }
}

const sitemap = read("sitemap.xml");
for (const url of [`${site}/`, `${site}/en/`, `${site}/zh/`]) {
  requireIncludes(sitemap, `<loc>${url}</loc>`, "sitemap.xml");
}
requireIncludes(sitemap, `hreflang="en" href="${site}/en/"`, "sitemap.xml");
requireIncludes(sitemap, `hreflang="zh-Hans" href="${site}/zh/"`, "sitemap.xml");

const robots = read("robots.txt");
requireIncludes(robots, `Sitemap: ${site}/sitemap.xml`, "robots.txt");
requireIncludes(robots, `AI-readable site guide: ${site}/llms.txt`, "robots.txt");

const llms = read("llms.txt");
requireIncludes(llms, `[English homepage](${site}/en/)`, "llms.txt");
requireIncludes(llms, `[Chinese homepage](${site}/zh/)`, "llms.txt");

if (!fs.existsSync(path.join(root, "og-melix.png"))) {
  failures.push("og-melix.png is missing");
}

if (failures.length > 0) {
  console.error("SEO check failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("SEO check passed.");
