const copy = {
  en: {
    skip: "Skip to content",
    brandStatus: "local engine v0.1 alpha",
    navWorkflow: "Workflow",
    navInstrument: "Instrument",
    navSpecs: "Specs",
    navStatus: "Status",
    headerCta: "github_clone --arm64",
    languageToggle: "中文",
    heroEyebrow: "LOCAL AI RUNTIME / APPLE SILICON",
    heroTitle: "Run local AI workflows on Apple Silicon.",
    heroLede:
      "Melix provides a native macOS runtime for serving local models, tuning LoRA adapters, benchmarking Apple Silicon runs, and evaluating model outputs. Designed for local-first development, with workflow artifacts kept on the Mac you control.",
    primaryCta: "Start locally",
    secondaryCta: "Inspect workflow evidence",
    proofCloud: "LLM API keys",
    proofLoop: "workflow phases",
    proofTarget: "native Apple Silicon target",
    thesisKicker: "why local",
    thesisTitle: "Local execution changes the development loop.",
    thesisOneTitle: "Local execution by default",
    thesisOneBody: "Run model serving, adapter tuning, benchmarks, and evaluations on your Mac. Keep prompts, adapters, benchmark outputs, and eval artifacts in a local workflow.",
    thesisTwoTitle: "Fast iteration",
    thesisTwoBody: "Serve a model, test an adapter, run an evaluation, and compare results without waiting on hosted inference queues or remote experiment infrastructure.",
    thesisThreeTitle: "Reproducible workflow state",
    thesisThreeBody: "Track the model, target hardware, adapter, benchmark settings, eval set, and output metrics behind each run.",
    workflowKicker: "workflow ledger",
    workflowTitle: "One local workflow from model to measurement.",
    workflowIntro:
      "Serve the model, attach the adapter, benchmark the run, evaluate the output, and inspect the evidence locally.",
    ledgerServeTitle: "Model serving",
    ledgerServeMeta: "local endpoint / model config / native Apple Silicon target",
    ledgerBenchmarkTitle: "Apple Silicon run benchmarking",
    ledgerBenchmarkMeta: "throughput / latency / memory pressure",
    ledgerLoraTitle: "LoRA adapter workflow",
    ledgerLoraMeta: "dataset / rank / checkpoint tracking",
    ledgerEvaluateTitle: "Evaluation runs",
    ledgerEvaluateMeta: "eval set / output score / regression delta",
    specsKicker: "technical surface",
    specsTitle: "Built like a datasheet, not a promise deck.",
    specRuntime: "Runtime",
    specTraining: "LoRA",
    specMeasurement: "Measurement",
    statusKicker: "status",
    statusTitle: "Alpha software for local-first builders.",
    statusBody:
      "Melix is early, explicit, and local-first. The product is built around a concrete developer workflow: serve the model on your Mac, tune or attach an adapter, benchmark the run, evaluate the output, and inspect the evidence locally.",
    statusCta: "Inspect the repository",
    footerCredit: "Built with ❤️ by Random Walk",
    backTop: "Back to top",
  },
  zh: {
    skip: "跳到正文",
    brandStatus: "本地引擎 v0.1 alpha",
    navWorkflow: "工作流",
    navInstrument: "仪表台",
    navSpecs: "规格",
    navStatus: "状态",
    headerCta: "github_clone --arm64",
    languageToggle: "EN",
    heroEyebrow: "本地 AI Runtime / Apple Silicon",
    heroTitle: "在 Apple Silicon 上运行本地 AI 工作流。",
    heroLede:
      "Melix 是 macOS 原生本地 AI 运行时，用于本地模型服务、LoRA 适配器调优、Apple Silicon 运行基准测试和模型输出评测。面向本地优先开发，工作流产物保留在你控制的 Mac 上。",
    primaryCta: "本地开始",
    secondaryCta: "检查工作流证据",
    proofCloud: "LLM API 密钥",
    proofLoop: "工作流阶段",
    proofTarget: "原生 Apple Silicon 目标",
    thesisKicker: "为什么本地",
    thesisTitle: "本地执行会改变开发循环。",
    thesisOneTitle: "默认本地执行",
    thesisOneBody: "在你的 Mac 上运行模型服务、adapter 调优、基准测试和评测。Prompt、adapter、benchmark 输出和 eval 产物保留在本地工作流里。",
    thesisTwoTitle: "快速迭代",
    thesisTwoBody: "服务模型、测试 adapter、运行评测并对比结果，不再等待 hosted inference 队列或远端实验基础设施。",
    thesisThreeTitle: "可复现的工作流状态",
    thesisThreeBody: "追踪每次运行背后的模型、目标硬件、adapter、benchmark 设置、eval set 和输出指标。",
    workflowKicker: "工作流 ledger",
    workflowTitle: "从模型到度量的一条本地工作流。",
    workflowIntro:
      "服务模型、挂载 adapter、benchmark 运行、评测输出，并在本地检查证据。",
    ledgerServeTitle: "模型服务",
    ledgerServeMeta: "本地 endpoint / 模型配置 / 原生 Apple Silicon 目标",
    ledgerBenchmarkTitle: "Apple Silicon 运行基准测试",
    ledgerBenchmarkMeta: "吞吐 / 延迟 / 内存压力",
    ledgerLoraTitle: "LoRA 适配器工作流",
    ledgerLoraMeta: "数据集 / rank / checkpoint 追踪",
    ledgerEvaluateTitle: "评测运行",
    ledgerEvaluateMeta: "eval set / output score / regression delta",
    specsKicker: "技术表面",
    specsTitle: "像 datasheet，而不是承诺型 deck。",
    specRuntime: "Runtime",
    specTraining: "LoRA",
    specMeasurement: "Measurement",
    statusKicker: "状态",
    statusTitle: "给 local-first builder 的 alpha 软件。",
    statusBody:
      "Melix 仍然早期、明确、本地优先。产品围绕一个具体开发者工作流构建：在 Mac 上服务模型、调优或挂载 adapter、benchmark 运行、评测输出，并在本地检查证据。",
    statusCta: "查看仓库",
    footerCredit: "由 Random Walk 用 ❤️ 构建",
    backTop: "回到顶部",
  },
};

const ledger = {
  en: {
    serve: {
      label: "01 / serve",
      title: "Expose local models as working endpoints.",
      body: "Melix keeps model configuration, native Apple Silicon target, memory profile, and localhost routing in one place so app loops can call the same local runtime repeatedly.",
      stats: [
        ["endpoint", "localhost:8080"],
        ["model", "llama-3.1-8b-q4"],
        ["target", "Metal / arm64"],
      ],
      command: "$ melix serve --model llama-3.1-8b --quant q4_k_m --target metal",
    },
    benchmark: {
      label: "02 / benchmark",
      title: "Compare throughput, latency, and memory pressure.",
      body: "Run local benchmark profiles across models, adapters, and settings before deciding which loop is actually better on the Mac in front of you.",
      stats: [
        ["tokens/sec", "61.8"],
        ["p95 latency", "184 ms"],
        ["memory", "18.4 GB"],
      ],
      command: "$ melix bench run --suite local-loop --compare baseline",
    },
    lora: {
      label: "03 / lora",
      title: "Track adapters as local project artifacts.",
      body: "LoRA runs stay tied to dataset path, rank, checkpoint, and serve-time comparison instead of becoming loose files scattered across terminals and notebooks.",
      stats: [
        ["adapter", "support-tone-v07"],
        ["rank", "16"],
        ["checkpoint", "4200"],
      ],
      command: "$ melix lora tune --dataset ./data/support --rank 16 --checkpoint local",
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
      command: "$ melix eval run regression-core --model current --compare baseline",
    },
  },
  zh: {
    serve: {
      label: "01 / serve",
      title: "把本地模型变成可复用 endpoint。",
      body: "Melix 把模型配置、原生 Apple Silicon 目标、内存 profile 和 localhost 路由放在同一处，让应用循环反复调用同一个本地 runtime。",
      stats: [["endpoint", "localhost:8080"], ["model", "llama-3.1-8b-q4"], ["target", "Metal / arm64"]],
      command: "$ melix serve --model llama-3.1-8b --quant q4_k_m --target metal",
    },
    benchmark: {
      label: "02 / benchmark",
      title: "对比吞吐、延迟和内存压力。",
      body: "在你手上的 Mac 上，对不同模型、adapter 和设置运行本地 benchmark，再判断哪个循环真的更好。",
      stats: [["tokens/sec", "61.8"], ["p95 latency", "184 ms"], ["memory", "18.4 GB"]],
      command: "$ melix bench run --suite local-loop --compare baseline",
    },
    lora: {
      label: "03 / lora",
      title: "把 adapter 当作本地项目资产追踪。",
      body: "LoRA 运行绑定数据集路径、rank、checkpoint 和服务时对比，不再散落在终端和 notebook 里。",
      stats: [["adapter", "support-tone-v07"], ["rank", "16"], ["checkpoint", "4200"]],
      command: "$ melix lora tune --dataset ./data/support --rank 16 --checkpoint local",
    },
    evaluate: {
      label: "04 / evaluate",
      title: "在工作流继续之前评估输出。",
      body: "评估和 runtime 放在一起：离线 eval set、regression delta 和输出 notes 都可以在 prompt、模型或 adapter 变更前对比。",
      stats: [["eval set", "regression-core"], ["pass rate", "92.4%"], ["delta", "+7.4%"]],
      command: "$ melix eval run regression-core --model current --compare baseline",
    },
  },
};

let currentLang = new URLSearchParams(window.location.search).get("lang") === "zh" ? "zh" : "en";
let activeLedger = "serve";

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (copy[lang][key]) node.textContent = copy[lang][key];
  });
  document.title = lang === "zh" ? "Melix | 在 Apple Silicon 上运行本地 AI 工作流" : "Melix | Local AI Workflows on Apple Silicon";
  const meta = document.querySelector('meta[name="description"]');
  if (meta) {
    meta.content = lang === "zh"
      ? "Melix 是 macOS 原生本地 AI 运行时，用于本地模型服务、LoRA 适配器调优、Apple Silicon 运行基准测试和模型输出评测。"
      : "Melix is a macOS-native local AI runtime for serving local models, tuning LoRA adapters, benchmarking Apple Silicon runs, and evaluating model outputs on your Mac.";
  }
  renderLedger(activeLedger);
}

function renderLedger(key) {
  activeLedger = key;
  const detail = document.getElementById("ledgerDetail");
  const item = ledger[currentLang][key];
  if (!detail || !item) return;
  detail.innerHTML = `
    <span class="detail-label">${item.label}</span>
    <h3>${item.title}</h3>
    <p>${item.body}</p>
    <div class="detail-stats">
      ${item.stats
        .map(([label, value], index) => `<div class="detail-stat ${index === 2 ? "positive" : ""}"><span>${label}</span><strong>${value}</strong></div>`)
        .join("")}
    </div>
    <pre class="detail-command"><code>${item.command}</code></pre>
  `;
}

document.querySelectorAll("[data-ledger]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-ledger]").forEach((row) => {
      row.classList.toggle("active", row === button);
      row.setAttribute("aria-selected", row === button ? "true" : "false");
    });
    renderLedger(button.dataset.ledger);
  });
});

const languageToggle = document.getElementById("languageToggle");
if (languageToggle) {
  languageToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "zh" : "en");
  });
}

applyLanguage(currentLang);
