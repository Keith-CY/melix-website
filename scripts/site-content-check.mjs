import { readFileSync } from "node:fs";

const files = {
  html: readFileSync("index.html", "utf8"),
  js: readFileSync("app.js", "utf8"),
  css: readFileSync("styles.css", "utf8"),
  spec: readFileSync("docs/melix-site-structure-spec.md", "utf8"),
};

const renderedSite = [files.html, files.js, files.css].join("\n");

const requiredInHtml = [
  'src="logo.svg"',
  "Product",
  "Benchmarks",
  "Docs",
  "Roadmap",
  "About",
  "Get Started",
  "View Benchmarks",
  "GitHub",
  "Your Mac. Your MLX models. One measured workflow.",
  "MLX Model Registry",
  "Built for local MLX operators",
  "melix serve --runtime mlx",
  "melix eval export",
  "why local",
  "workflow ledger",
  "technical surface",
  "status",
  "Local execution changes the development loop.",
  "One local workflow from model to measurement.",
  "Built like a datasheet, not a promise deck.",
  "Alpha software for local-first builders.",
  "Built with ❤️ by",
  "https://www.random-walk.co.jp",
  'target="_blank"',
];

const requiredInSpec = [
  "Melix is for MLX workflows. Do not present GGUF as supported.",
  "use the current site logo from `logo.svg`",
];

const forbiddenEverywhere = [
  "GGUF",
  "gguf",
  "q4_k_m",
  "--quant",
  "llama.cpp",
];

const failures = [];

for (const text of requiredInHtml) {
  if (!files.html.includes(text)) {
    failures.push(`index.html is missing: ${text}`);
  }
}

for (const text of requiredInSpec) {
  if (!files.spec.includes(text)) {
    failures.push(`site structure spec is missing: ${text}`);
  }
}

for (const text of forbiddenEverywhere) {
  if (renderedSite.includes(text)) {
    failures.push(`site still contains forbidden MLX-only conflict: ${text}`);
  }
}

if (files.css.includes("linear-gradient(90deg")) {
  failures.push("styles.css still contains the grid background gradient");
}

if (!files.css.includes("background: var(--paper);")) {
  failures.push("styles.css should use the original plain paper background");
}

if (!files.css.includes("width: 50px") || !files.css.includes("height: 50px")) {
  failures.push("brand logo square should be enlarged to 50px");
}

const orderedSections = [
  "id=\"top\"",
  "id=\"product\"",
  "aria-labelledby=\"thesis-title\"",
  "id=\"workflow-ledger\"",
  "id=\"technical-surface\"",
  "id=\"benchmarks-proof\"",
  "id=\"about\"",
  "id=\"docs\"",
  "id=\"roadmap\"",
  "id=\"status\"",
];

let previousIndex = -1;
for (const marker of orderedSections) {
  const index = files.html.indexOf(marker);
  if (index === -1) {
    failures.push(`section order marker missing: ${marker}`);
  } else if (index < previousIndex) {
    failures.push(`section order marker is out of order: ${marker}`);
  }
  previousIndex = index;
}

if (failures.length > 0) {
  console.error("Site content check failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("Site content check passed.");
