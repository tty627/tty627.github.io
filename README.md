# tty627.github.io

Personal engineering homepage and project archive for Tianye Tan (谭天晔), published at <https://tty627.github.io/>.

## Structure

- `/` (`source/index.html`) — Unified two-column monograph overview: identity, internships (SiliconFlow, Pujiang Lab), selected systems (AI Airlock, Octopus, Pintos, DeepSeek Harness Plugins, LLM Model Audit Toolkit), and technical profile.
- `/projects/` (`source/projects/index.html`) — Full public repository archive organized by featured systems, internship deliverables, exploration, and coursework.
- `/about/` (`source/about/index.html`) — Detailed background, internship methodology, education, and contact channels.
- Hexo 8 + Fluid remain configured for `/404.html` and future `/notes/` publishing (omitted from primary navigation while zero posts are published).

## Local Development

Requires Node.js 20.19+.

```bash
npm ci
npm run dev
```

Production check (clean, strict Hexo build, and internal link/asset verification):

```bash
npm run check
```

## Deployment

Do not commit `public/`. Pushes to `main` trigger GitHub Actions to run `npm run check` and publish `public/` to `gh-pages`.
