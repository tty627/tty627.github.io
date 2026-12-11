---
version: 1
slug: "source-index-html"
primary_target: "source/index.html"
related_targets: ["source/projects/index.html","source/about/index.html"]
---

# Surface Brief: Homepage & Unified Engineering Portfolio

- **Scope**: `/` (`source/index.html`), unified with `/projects/` (`source/projects/index.html`) and `/about/` (`source/about/index.md`).
- **Visitor Mode**: Experience (portfolio and technical evidence showcase; the work itself leads from the first viewport).
- **Audience & Job**: Hiring managers, technical interviewers, lab advisors, and AI/Kaggle/open-source peers rapidly inspecting engineering rigor, internships, measured system proofs, and links to repositories and resume.
- **Approved Comp**: `.impeccable/mocks/comp-2.png` (Two-Column Monograph Rail, Clean Engineer Standard).
- **Craft Bar**: Minimalist AI researcher homepages (Lilian Weng, Andrej Karpathy), high-craft modern developer personal sites (Paco Coursey, Lee Robinson), and publication-grade technical surfaces (Linear, Stripe, Vercel, Anthropic Research).
- **Memorable Moment**: The quiet structural split—a fixed cool-gray identity rail pinning Tianye Tan’s GitHub avatar, affiliation, and index beside a pure white evidence column where every project pairs concise technical summary directly against a crisp monospace tabular proof cell (`Recall@K 0.583 → 0.938`, `CI: 234 passed, 9 skipped`, explicit verification boundaries).
- **Constraints**: Hexo 8 static build passing `npm run check` (`tools/check-links.mjs`); English-first copy with Chinese name (`谭天晔`) and honest `Resume PDF (ZH)` labeling; remove all anime backdrops/galleries/quotes/easter eggs while retaining only `/assets/avatar-github.jpg`; keep SiliconFlow public description high-level; never publish phone number; keep `/notes/` out of primary nav while unpublished; unify `/`, `/projects/`, `/about/` under the exact same two-column rail system.

## Direction contract

THESIS: A formal, zero-gimmick two-column monograph homepage that replaces the discarded anime student site and refuses both flashy SaaS marketing heroes and unstyled plain-text CVs by placing verifiable engineering evidence beside every system claim from the first viewport.

OWN-WORLD: Pure white main field (`#FFFFFF`) paired with a quiet cool-gray left identity rail and tabular evidence cells (`#F8F9FA`), continuous `1px` neutral structural hairlines (`#E5E7EB`), deep slate-ink typography (`#111827`) with calm secondary ink (`#4B5563`), and restrained cobalt blue (`#2563EB`) strictly for links and active navigation; self-hosted crisp neo-grotesque display/body paired with tabular monospace strictly for dates, metrics, and CI counts; zero drop shadows, gradients, glass blur, or decorative chrome.

STORY: Within seconds a recruiter, lab advisor, or AI peer recognizes Tianye Tan (ShanghaiTech CS sophomore, SiliconFlow SWE Intern, ex-Pujiang Lab LLM Eval, Kaggle), verifies concrete engineering rigor through measured outcomes and explicit scope boundaries on AI Airlock, Octopus, AgentCompass/Rubric Pipeline, DeepSeek Harness plugins, and Pintos, and clicks straight to GitHub, the claims ledger, full `/projects/`, `/about/`, or the PDF resume.

FIRST VIEWPORT: Asymmetric two-column desktop viewport split by one continuous `1px` vertical hairline: left cool-gray rail (~28% width) holds the framed square GitHub avatar, `Tianye Tan`, `谭天晔 · @tty627`, concise affiliation stack, section index (`Experience`, `Selected Systems`, `Skills & Interests`), and cobalt links (`Resume PDF (ZH) ↗`, `GitHub ↗`, `ttyinzg@gmail.com`); right pure-white column (~72% width) carries a minimal right-aligned top route bar (`Overview`, `Projects`, `About`) above a hairline divider, opening immediately into `EXPERIENCE` (SiliconFlow & Pujiang Lab with right-aligned monospace dates) and `SELECTED SYSTEMS` (`AI Airlock`, `Octopus`, start of `Pintos`) where each system pairs description and repository link on the left with a bordered `#F8F9FA` tabular monospace evidence cell on the right.

FORM: Clean Engineer Standard (Category Canon chosen on purpose in Round 2, executed in Option 2 Two-Column Monograph Rail composition); seed:c4a05c063294d808.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
