const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const siteLinksNode = document.getElementById("site-links");
const ledger = {
  serve: {
    label: "01 / serve",
    title: "Expose MLX models as working local endpoints.",
    body: "Melix keeps model configuration, native Apple Silicon target, memory profile, and localhost routing in one place so app loops can call the same local MLX runtime repeatedly.",
    stats: [
      ["endpoint", "localhost:8080"],
      ["model", "Mistral-7B-Instruct-v0.3"],
      ["target", "MLX / Metal"],
    ],
    command: "$ melix serve --runtime mlx --model Mistral-7B-Instruct-v0.3",
  },
  benchmark: {
    label: "02 / benchmark",
    title: "Compare throughput, latency, and memory pressure.",
    body: "Run local benchmark profiles across MLX models, adapters, and settings before deciding which loop is actually better on the Mac in front of you.",
    stats: [
      ["tokens/sec", "112.6"],
      ["p95 latency", "112 ms"],
      ["memory", "18.4 GB"],
    ],
    command: "$ melix benchmark run --suite local-loop --compare baseline",
  },
  lora: {
    label: "03 / lora",
    title: "Track adapters as local project artifacts.",
    body: "LoRA runs stay tied to dataset path, rank, checkpoint, and serve-time comparison instead of becoming loose files scattered across terminals and notebooks.",
    stats: [
      ["adapter", "support-tone-lora-r16"],
      ["rank", "16"],
      ["checkpoint", "4200"],
    ],
    command: "$ melix lora train --dataset ./data/support --rank 16 --checkpoint local",
  },
  evaluate: {
    label: "04 / evaluate",
    title: "Score outputs before the workflow moves.",
    body: "Evaluation lives beside the runtime: offline eval sets, regression deltas, and output notes can be compared before a prompt, model, or adapter change ships.",
    stats: [
      ["eval set", "regression-core"],
      ["pass rate", "92.4%"],
      ["delta", "+7.4%"],
    ],
    command: "$ melix eval export --format report.md,json",
  },
};

if (siteLinksNode) {
  try {
    const siteLinks = JSON.parse(siteLinksNode.textContent || "{}");
    document.querySelectorAll("[data-site-link]").forEach((link) => {
      const key = link.dataset.siteLink;
      if (key && siteLinks[key]) {
        link.href = siteLinks[key];
      }
    });
  } catch {
    document.querySelectorAll("[data-site-link]").forEach((link) => {
      link.setAttribute("aria-disabled", "true");
    });
  }
}

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll(".tabs button").forEach((button) => {
  button.addEventListener("click", () => {
    const group = button.closest(".tabs");
    if (!group) return;

    group.querySelectorAll("button").forEach((tab) => {
      const isActive = tab === button;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });
  });
});

function renderLedger(key) {
  const detail = document.getElementById("ledgerDetail");
  const item = ledger[key];
  if (!detail || !item) return;

  detail.innerHTML = `
    <span class="detail-label">${item.label}</span>
    <h3>${item.title}</h3>
    <p>${item.body}</p>
    <div class="detail-stats">
      ${item.stats
        .map(
          ([label, value], index) =>
            `<div class="detail-stat ${index === 2 ? "positive" : ""}"><span>${label}</span><strong>${value}</strong></div>`,
        )
        .join("")}
    </div>
    <pre class="detail-command"><code>${item.command}</code></pre>
  `;
}

document.querySelectorAll("[data-ledger]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-ledger]").forEach((row) => {
      const isActive = row === button;
      row.classList.toggle("active", isActive);
      row.setAttribute("aria-selected", String(isActive));
    });
    renderLedger(button.dataset.ledger);
  });
});

const chatForm = document.querySelector(".chat-form");
const chatInput = document.getElementById("chatInput");

if (chatForm && chatInput) {
  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = chatInput.value.trim();
    if (!value) return;

    const message = document.createElement("div");
    message.className = "chat-message user";
    message.textContent = value;
    chatForm.before(message);
    chatInput.value = "";
  });
}

renderLedger("serve");
