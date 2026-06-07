# Melix Homepage Design QA

source visual truth paths: `/Users/ChenYu/.codex/generated_images/019ea268-a008-7770-90f5-e460a10d0d8d/ig_09292e6b0c47eeac016a258544f5288191a5e382e96b67666d.png`, `/Users/ChenYu/.codex/generated_images/019ea268-a008-7770-90f5-e460a10d0d8d/ig_0e29c0b2e1b22d7b016a25968158fc8191b25007ad03296983.png`

implementation screenshots: captured desktop and mobile views during QA; temporary screenshot files were removed after verification to avoid leaving untracked artifacts.

viewport: desktop 1440 x 1024, plus mobile 500 x 844 responsive check

state: homepage at top, default benchmark results tab, local static server at `http://127.0.0.1:4173/`

full-view comparison evidence: opened the source visual and captured the rendered implementation in Chrome DevTools. The implementation preserves the selected structure: Melix header, Product / Benchmarks / Docs / Roadmap / About nav, lime Get Started CTA, GitHub utility link, large editorial hero, capability rail, macOS studio preview, command path, local-operator audience section, and benchmark proof band.

focused region comparison evidence: checked the corrected regions specifically: header logo uses `logo.svg`, hero and app copy are MLX-only, model registry rows use MLX-compatible model labels, no rendered text contains GGUF, old quantization labels, or general-runner language, and the `Built for local MLX operators` section now uses the approved operator-path ledger instead of the old audience cards.

**Findings**

- No P0, P1, or P2 findings remain.

**Open Questions**

- The generated source had approximate line icons and a generated Melix mark. The implementation intentionally uses the real `logo.svg` and simpler indexed capability markers so the production page does not invent new brand assets.

**Implementation Checklist**

- Use exact current logo asset: complete.
- Replace generated/general model copy with MLX-only product language: complete.
- Remove GGUF and old quantization terms from rendered files: complete.
- Preserve selected one-page visual hierarchy and proof-led content: complete.
- Confirm desktop and mobile render without horizontal overflow: complete.
- Confirm console is clean after CSP adjustment: complete.
- Confirm restored Why Local, Workflow Ledger, Technical Surface, and Status sections render: complete.
- Confirm Random Walk footer credit resolves to `https://www.random-walk.co.jp/` with `target="_blank"`: complete.
- Confirm background uses plain paper with no grid image: complete.
- Confirm logo square is enlarged to 50px and mark is larger inside it: complete.
- Confirm updated section order: Melix Studio, Why Local, Workflow Ledger, Technical Surface, Proof, Operators, Docs, Roadmap, Status: complete.
- Confirm `Built for local MLX operators` uses operator paths with Task, Melix loop, and Evidence rows: complete.
- Confirm old `CLI / MLX / DOC` operator badges are removed: complete.

**Follow-up Polish**

- Consider replacing the simple indexed capability markers with a vetted icon set later if a package/icon standard is chosen.
- Consider implementing dedicated `/product`, `/benchmarks`, `/docs`, `/roadmap`, and `/about` routes after the homepage direction is approved.

patches made since previous QA pass:

- Replaced current landing page with selected homepage structure.
- Wired header logo to local `logo.svg`.
- Changed all model/runtime copy to MLX-only.
- Added `scripts/site-content-check.mjs` for MLX-only and logo constraints.
- Restored site link config and policy metadata.
- Updated `security-checklist.sh` to ignore SEO metadata/JSON-LD while still scanning for remote runtime assets.
- Restored previous Why Local, Workflow Ledger, Technical Surface, and Status sections below the new homepage narrative.
- Added `Built with ❤️ by Random Walk` footer credit with config-driven external link.
- Fixed mobile overflow in the restored workflow ledger.
- Removed the grid background and restored the original plain background/separator treatment.
- Enlarged the logo square and mark.
- Reordered sections to bring the old explanatory sections directly after the Melix Studio visual.
- Replaced the old `Built for local MLX operators` audience cards with the approved operator-path ledger.

final result: passed
