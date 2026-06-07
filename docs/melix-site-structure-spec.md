# Melix Site Structure Spec

## Purpose

This spec captures the agreed content reorganization for the Melix website. It is intended to guide a future implementation from the current single-page static site into a small multi-page product site.

## Source Evidence

- Product source: [Keith-CY/melix](https://github.com/Keith-CY/melix)
- Core product statement from the source repo: Melix is a local AI operations platform for Apple Silicon Macs that brings serving, fine-tuning, benchmarking, and evaluation into one native app and CLI.
- Advantage to preserve: local AI work is fragmented across scripts, notebooks, servers, and benchmark records; Melix turns that into one local AI studio with privacy, no subscriptions, repeatable results, and a native macOS operator UI.
- Model/runtime boundary: Melix is for MLX workflows. Do not present GGUF as supported.

## Locked Decisions

- Primary audience: prospective customers and technical evaluators.
- Content goal: reorganize the site structure, not only tune copy.
- Opening narrative: problem, then solution, then proof.
- Primary pain: fragmented local AI workflow.
- Site model: small multi-page site.
- Primary CTA: Get Started.
- Secondary CTA: View Benchmarks.
- GitHub treatment: visible header utility link, visually secondary to the main CTA.
- Homepage route model: `/` only; no `/home` alias unless a later legacy-link requirement appears.
- Brand asset: use the current site logo from `logo.svg`; do not invent a new Melix mark.

## Navigation

Primary navigation:

- Product: `/product`
- Benchmarks: `/benchmarks`
- Docs: `/docs`
- Roadmap: `/roadmap`
- About: `/about`

Header actions:

- Primary button: Get Started, linking to `/docs`
- Secondary button or text CTA: View Benchmarks, linking to `/benchmarks`
- Utility link: GitHub, linking to the source repo

The nav should stay short and direct. Avoid adding a standalone Capabilities, Evaluation, Results, or Use Cases item unless future content volume justifies it.

## Page Roles

### Home: `/`

Role: short buyer/developer pitch.

The Home page should not duplicate the Product page. It should explain why Melix exists, prove the workflow is real, and route visitors deeper.

Recommended flow:

1. Problem: local AI work is scattered across serving scripts, notebooks, training commands, benchmark notes, and evaluation exports.
2. Local loop: Melix unifies model registry, server sessions, chat, LoRA fine-tuning, benchmarking, and evaluation on Apple Silicon.
3. Proof: concrete workflow evidence from local server sessions, LoRA training, benchmark matrices, evaluation exports, and the native macOS app.
4. Audience: Apple Silicon AI practitioners, model engineers, privacy-conscious builders, local AI enthusiasts, and contributors.
5. CTA: Get Started first, View Benchmarks second.

Proof on Home should lead with concrete workflow proof. Trust proof and technical proof can support it, but should not replace it.

Retained sections from the previous version should remain after the new homepage narrative:

- Why Local: `Local execution changes the development loop.`
- Workflow Ledger: `One local workflow from model to measurement.`
- Technical Surface: `Built like a datasheet, not a promise deck.`
- Status: `Alpha software for local-first builders.`

These sections should keep the previous neo-brutal, hard-rule visual language and button shadows while respecting the MLX-only runtime boundary.

Preferred homepage order after the hero and Melix Studio visual:

1. Why Local
2. Workflow Ledger
3. Technical Surface
4. Benchmarks proof
5. Built for local MLX operators
6. Docs
7. Roadmap
8. Status

### Product: `/product`

Role: explain the full local AI loop.

The Product page should organize content by workflow stages:

1. Registry: import or download models into a local registry.
2. Serve and chat: start local model servers and chat with registered models.
3. Fine-tune: train LoRA adapters on local datasets.
4. Benchmark: compare models and adapters with repeatable benchmark runs.
5. Evaluate: score outputs and export results.
6. Native app: show the macOS operator surface as a first-class interface, not just a wrapper around CLI commands.

Avoid a pure feature-card catalog as the primary structure. Capabilities can still appear as scannable summaries inside the workflow narrative.

### Benchmarks: `/benchmarks`

Role: proof page.

The Benchmarks page should build credibility for prospective users by showing that Melix can produce and preserve repeatable measurement evidence.

Recommended structure:

1. Results first: lead with benchmark and evaluation outputs, matrices, exports, or credible screenshots.
2. Methodology: explain how comparisons are run and what is being measured.
3. Repeatability: explain why repository-owned formats and local artifacts keep comparisons honest over time.
4. Next action: link to Docs for how to reproduce the run locally.

Avoid turning this page into the main operator guide. Instructions can be linked from Docs.

### Docs: `/docs`

Role: getting started path.

The Docs page should optimize for first successful local use before exposing the full documentation map.

Recommended structure:

1. Requirements: macOS 15+, Apple Silicon, Swift, Python, and uv.
2. Bootstrap: repository setup and protocol generation.
3. Run local stack: service and app startup path.
4. First workflow: register a model, serve it, run chat or measurement.
5. Runbooks: benchmark and LoRA runbook, local install runbook, packaging targets.
6. Docs map: deeper specs, architecture decisions, contributing, and verification.

Avoid leading with contributor documentation. It belongs after the first-run path.

### Roadmap: `/roadmap`

Role: vision-heavy roadmap.

The Roadmap page should describe where Melix is going and why the direction matters. It should be ambitious without getting lost in implementation mechanics.

Recommended structure:

1. Product vision: a local AI studio for Apple Silicon.
2. Current phase: what works today and what the honest boundaries are.
3. Directional milestones: richer runtime operations, stronger evaluation workflows, better packaging, and broader operator polish.
4. Contribution invitations: areas where contributors can help.

Avoid too much technical detail. Link to engineering docs for specs, protocols, and release gates.

### About: `/about`

Role: explain why local-first AI matters.

The About page should emphasize philosophy and positioning:

- Apple Silicon makes serious local AI work possible.
- Local-first execution protects data, model artifacts, and evaluation results.
- Operator-grade tooling matters because model work needs repeatability, not just demos.
- Melix gives builders control over the full local loop.

The page can include project or maintainer story, but the primary angle should be why local-first AI matters.

## SEO And Canonical Rules

- Canonical routes should be exactly `/`, `/product`, `/benchmarks`, `/docs`, `/roadmap`, and `/about`.
- Do not introduce `/home` unless needed for a real compatibility requirement.
- Page titles should combine the page role with the core Melix positioning: local AI workflows on Apple Silicon.
- The current SEO keyword set remains valid:
  - local AI workflows
  - Apple Silicon
  - macOS AI runtime
  - local/private execution
  - model serving
  - LoRA tuning
  - benchmarking
  - evaluation

## Implementation Notes

- Current site state: static landing page with `index.html`, `styles.css`, `app.js`, and copy assets.
- Future implementation can remain a static site if each route is implemented as a static HTML page or equivalent static export.
- The existing visual direction should remain compatible with this structure: instrument-grade editorial OS, warm ivory canvas, black ink, hard rules, original plain-paper background with no grid, and lime status/action signal.
- Implementation copy must be MLX-only. Remove or rewrite any current references to GGUF.
- Header and brand moments should reuse the existing `logo.svg` asset, with the mark enlarged inside its square rather than appearing tiny.
- Footer credit should read `Built with ❤️ by Random Walk`, with `Random Walk` linking to `https://www.random-walk.co.jp` in a new tab.
- Do not make the multi-page version feel like a generic SaaS landing site. Keep it technical, direct, and evidence-led.

## Open Follow-Up Decisions

- Whether the site should stay English/Chinese bilingual across all new pages.
- Whether benchmark proof should use screenshots, static tables, generated report artifacts, or all three.
- Whether Docs should link directly into the source repo documentation or mirror selected content on the website.
- Whether the current one-page sections should be redistributed as page content or rewritten from the repo source material.
