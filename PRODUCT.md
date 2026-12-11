# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Hiring managers, technical interviewers, and research lab advisors** arriving from a resume, GitHub profile, or referral. Their job is to quickly evaluate real engineering rigor, LLM/Agent evaluation experience, systems fundamentals, and verify claims through concrete deliverables, commits, and resume details.
- **AI, Kaggle, and open-source community peers** arriving from repositories, competitions, or technical communities. Their job is to understand active technical focus, inspect public tools and experiments, and find reliable contact channels.

## Product Purpose

Personal engineering homepage and project archive for Tianye Tan (谭天晔 / `@tty627`) at `https://tty627.github.io/`. It replaces an informal student/anime-styled site with a formal, publication-grade engineering presence as external visibility grows. Success means a technical reviewer or peer grasps identity, current work, and proof of engineering craft within a minute, with direct paths to code, verification evidence, and the resume.

## Positioning

Evidence-backed engineering craft from a ShanghaiTech CS sophomore: every featured internship and project pairs concrete technical architecture with verifiable artifacts (commit diffs, frozen benchmark results with explicit scope limits, CI test counts, and audit records) rather than generic student summaries or inflated claims.

## Operating Context

- Visitors arrive from resume links, GitHub (`github.com/tty627`), Kaggle, or direct referrals on both desktop and mobile browsers.
- **English-first** copy oriented toward international engineering, AI, and academic audiences, pairing the Chinese name (`谭天晔`) cleanly for identity continuity and transparently labeling Chinese-language assets (such as the current PDF resume).
- All primary routes (`/`, `/projects/`, `/about/`) belong to one unified site architecture, eliminating the visual split between custom pages and the default Hexo Fluid blog shell while keeping Hexo static generation ready for future `/notes/` writing.

## Capabilities and Constraints

- Static site built with Hexo 8 and verified in GitHub Actions via `npm run check` (`hexo clean && hexo generate --bail && node tools/check-links.mjs`), deployed automatically to `gh-pages`.
- Never commit `public/`. Every internal link, fragment anchor, and static asset path must resolve cleanly in `tools/check-links.mjs`.
- Preserve existing public URLs (`/`, `/projects/`, `/about/`, `/files/tianye-tan-resume.pdf`, and alias `/2026/08/13/2026-08-14-github-projects/index.html -> /#work`). Keep `/notes/` out of top navigation while zero posts are published.
- Strict factual and public-boundary discipline: respect NDA/confidentiality limits on internships (keep current SiliconFlow internship description high-level unless specifics are explicitly provided), always state evaluation scope/non-goals next to metrics, and attribute personal contribution boundaries on team projects (`Pintos`) and forks (`llm-fingerprint-detector`).
- Do not publish the personal phone number listed inside the PDF resume on public HTML pages.
- Undecided: timeline for publishing `/notes/` posts and whether an English resume PDF will later supplement or replace the current Chinese PDF.

## Brand Commitments

- Name and identity: **Tianye Tan** (`谭天晔`, `@tty627`), Computer Science undergraduate at ShanghaiTech University (Class of 2029).
- Binding asset decision: **Remove** all anime backdrops (`backdrop-roxy.jpg`, `backdrop-shinobu.jpg`), anime art galleries (`art-shinobu.jpg`, `art-roxy.jpg`), light-novel quote switcher, donut/sparkle easter egg, and `Kissshot` role branding. **Retain only** the GitHub avatar (`/assets/avatar-github.jpg`) as an understated personal identifier.
- Voice: formal, concise, technically precise, and unpretentious — avoiding both casual student vibe/novelty and stiff corporate marketing language.
- Standing visual commitment: clean, formal, zero-gimmick software engineer homepage (**Clean Engineer Standard** — explicitly rejecting flashy, overly themed, or novelty aesthetics).
- Craft bar benchmarks: minimalist AI researcher homepages (Lilian Weng, Andrej Karpathy), high-craft modern developer sites (Paco Coursey, Lee Robinson, Brian Lovin), publication-grade technical engineering/research surfaces (Linear, Stripe, Vercel, Anthropic Research), and crisp systems-engineer project indices.

## Evidence on Hand

- Resume PDF (`source/files/tianye-tan-resume.pdf`, Chinese, 2 pages): authoritative factual record of education, internships, project benchmarks, and skills.
- GitHub avatar (`source/assets/avatar-github.jpg`).
- **Education**: ShanghaiTech University, B.S. in Computer Science and Technology (2025.09 – Present). Coursework: Operating Systems I, Computer Security I, Computer Programming, Introduction to Information Science and Technology.
- **Current Internship**: SiliconFlow (硅基流动) — Software Engineering Intern (Ongoing); engineering and development work (public details intentionally scoped).
- **Prior Internship**: Shanghai AI Laboratory / Pujiang Lab (浦江实验室) — LLM Evaluation Intern (2026.08 – 2026.09):
  - *AgentCompass — Agent Instruction-Following Evaluation*: injected against-prior trajectory constraints into Terminal-Bench 2.1 Verified tasks; tested GLM-5.2 and internal models to select difficulty-graded, discriminating constraints; wrote behavior/state-based independent verifiers avoiding brittle command-sequence matching.
  - *Rubric Pipeline* (`https://github.com/tty627/rubrics`): staged zero-start rubric generation, diagnosis, frozen evaluation, cross-model grading/verification, and traceable JSONL/XLSX/manifest audit outputs.
- **Selected Projects**:
  - *AI Airlock* (`https://github.com/tty627/ai-airlock`, 2026.08): local context-security gateway for AI agents (sensitive data & prompt-injection detection/isolation + OpenVINO reranking into budget-bounded Safe Context Capsules). Mean Recall@K improved from `0.583` to `0.938` over rule baseline (scoped to rc.1's 12 frozen synthetic relevance tasks, with latency logged); rc.7 standalone install & CLI verified with `234 passed, 9 skipped` on Windows/Ubuntu CI (excluding live end-to-end agent host acceptance).
  - *Octopus* (`https://github.com/tty627/octopus`, 2026): Windows local research retrieval & evidence workbench built on SQLite FTS5 across PDF, Office, image, and ZIP archives; page/paragraph/table/cell grounding, read-only sources, verification/re-check, and export (manuscript, BibTeX, snapshot, provenance manifest). Excellence Award at 2nd ShanghaiTech AI Innovation Competition.
  - *DeepSeek Harness Trajectory Plugins* (`https://github.com/tty627/dsh-trajectory-control`, `https://github.com/tty627/trajectory-workspace-plugin`, 2026.08): intermediate-event sub-session branching with new instructions while preserving original trajectories; fixed unclaimed `replacement` event blank rendering and `Session.append` `ignorable` writes; dockable/floating/resizable workspace panel reusing official `TrajectoryView`.
  - *LLM Model Audit Toolkit* (`https://github.com/tty627/llm-fingerprint-detector`, `https://github.com/tty627/llm-relay-auditor`, 2026.08 – 2026.09): TypeScript library/CLI + FastAPI batch audit workbench comparing single-token behavioral distributions across OpenAI-compatible endpoints; 3-round reference snapshots, JSD and bootstrap 95% CI; explicitly scoped as uncalibrated exploratory evidence.
  - *Pintos* (`https://github.com/tty627/pintos`, 2026): two-person x86 OS kernel course project covering priority scheduling & nested priority donation, syscalls & exec/wait sync, demand paging/swap/mmap with Clock replacement & frame pinning, multi-level extensible filesystem, subdirectories, and 64-sector buffer cache; personal commits linked for extensible filesystem (`160e9eacb1f138a267f92f0e209e7edd562af51d`) and VM concurrency fix (`60a6837b018a3930d0c9cb6d4c371faa70d52d16`).
- **Additional Public Repositories**: BeforeTibo, MatchUs, crypto-quant, CS100-Tank, cs100-hw8-zombie, tty627.github.io.
- **Technical Skills & Focus**: Python, C/C++, TypeScript; LLM/Agent evaluation & context security; Linux, Git, pytest, Ruff, GitHub Actions; FastAPI, SQLite FTS5, OpenVINO; active Kaggle competitor; research interests in Multimodal Agents and 3D Vision / Generation.
- **Contact**: GitHub (`https://github.com/tty627`), Gmail (`ttyinzg@gmail.com`), ShanghaiTech email (`tanty2025@shanghaitech.edu.cn`).
- **Explicit Absences (must not be fabricated)**: No published articles/notes yet, no Kaggle medal/rank claims, no internal SiliconFlow metrics, no testimonials, no press quotes, and no unverified benchmark numbers.

## Product Principles

- **Evidence over adjectives**: Pair every claim with verifiable engineering mechanisms, measured numbers, or direct repository/commit links.
- **Explicit boundaries build credibility**: State evaluation scope, non-goals, and team attribution directly beside outcomes.
- **Formal, independent engineer tone**: Project technical maturity and clarity without falling into either casual student novelty or generic corporate boilerplate.
- **Cohesive single-system site**: Unify `/`, `/projects/`, and `/about/` under one navigation, layout grammar, and voice.
- **Fast scan with deep drill-down**: Allow recruiters and peers to grasp identity and key work in under a minute, then inspect technical specifics, repositories, or the PDF resume without friction.

## Accessibility & Inclusion

- Semantic HTML structure with keyboard skip links, clear heading hierarchy, visible focus states, WCAG AA text contrast across themes, `prefers-reduced-motion` support, and full desktop-to-mobile responsiveness.
