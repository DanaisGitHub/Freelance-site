# Freelance Portfolio Website — Build Plan

## TL;DR

> **Quick Summary**: Build a dark, minimal freelance portfolio site for Danai Zerai (UK backend developer, Go/C#/.NET, First Class BSc) that renders architecture docs + real case studies from markdown with Mermaid diagrams and images, includes services, about page with real CV data, and contact form with Calendly. Deploy on Railway, images stored in GitHub repo.
> 
> **Deliverables**:
> - 5 pages: Home, Projects index, Project detail (dynamic from 5 projects), About (real bio + photo), Contact
> - 5 project pages: 2 architecture docs + 3 case studies (21D, WM Reply, Self-Employed)
> - Markdown rendering pipeline with Mermaid diagrams + syntax highlighting + image support
> - Contact form (email to Dan.Zerai22@gmail.com via Resend) + Calendly embed
> - Dark minimal design (linear.app aesthetic)
> - Railway deployment config
> - Blog-ready architecture (not built, just structurally supported)
> 
> **Estimated Effort**: Medium (8 tasks across 4 waves)
> **Parallel Execution**: YES — 4 waves, max 3 concurrent per wave
> **Critical Path**: Task 1 → Task 3 → Task 5 → Task 8

---

## Context

### Original Request
Danai Zerai, 24, Manchester UK, backend developer with First Class BSc Computer Science from University of Liverpool. 2 years professional (WM Reply — Microsoft consultancy, and 21D — product backend) + freelance experience. Wants a freelance portfolio site to attract clients. Has detailed solution architecture markdown files, real case studies from production work, a professional headshot, and complete CV/background info.

### Personal Details (for site content)
- **Name**: Danai Zerai (display as "Danai" or "Dan")
- **Location**: Manchester, UK (willing to relocate)
- **Email**: Dan.Zerai22@gmail.com
- **Phone**: 07787084414
- **Website domain**: DanaiZerai.com
- **Education**: BSc Computer Science (First Class) — University of Liverpool
- **Photo**: `personal_context/pp.webp` — professional headshot, clean purple background, warm/confident look. Copy to `public/images/dan-profile.webp`
- **Interests**: Non-fiction books (biographies), fitness/gym, snowboarding

### Real Work Experience (for About page)
1. **Software Developer — WM Reply** (Sept 2024 – July 2025): Microsoft Partner consultancy. Azure Functions, C#/.NET, serverless CSV processing, AI-driven automation, ASOS as a client. Helped convert trial engagements into year-long contracts.
2. **Backend Engineer — 21D** (product): Owned the backend for a product scaling 0→10,000+ users in weeks. Go on AWS → migrated to C#/.NET on Azure. 99.9% uptime, ~35k API requests/day. Built HubSpot CRM + Vimeo integrations. Reduced p95 latency from 1200ms→280ms.
3. **Full-Stack Developer — Self-Employed** (Jan 2024 – Aug 2024): Built production systems for multiple clients. Next.js, Go, Node.js, Flutter, PostgreSQL. JBaker.uk portfolio (3x more interviews for client). Booking app saving 5 admin hrs/week.

### Real Case Studies (these become project pages alongside the architecture docs)
**Case Study 1: 21D Product Backend** — Go/C#/.NET, Azure, 10k+ users
- Scaled 0→10,000+ users, 35k API req/day, 99.9% uptime
- Migrated Go→C# with zero downtime
- HubSpot OAuth2 + Vimeo integration
- p95 latency: 1200ms→280ms, MTTR: 3hrs→25min, report time: 45s→6s
- Cost savings: ~£320/month

**Case Study 2: WM Reply Azure Serverless** — C#/.NET, Azure Functions
- Large-scale CSV processing, saved 5min per 100k rows
- Saved clients ~£5k/quarter in licensing
- Internal tool for 200 users, 90% satisfaction improvement
- ASOS engagement conversion

**Case Study 3: Self-Employed Client Systems** — Go, Next.js, PostgreSQL, Flutter
- Booking web app with Gmail API integration
- 5 admin hrs/week saved, 70% faster confirmations
- Systems serving 500+ users

### Interview Summary
**Key Discussions**:
- **Project display**: Summary cards on homepage → click through to full rendered markdown page with Mermaid diagrams and images
- **Contact**: Email form (Dan.Zerai22@gmail.com) + Calendly embed for booking calls
- **Hosting**: **Railway** (confirmed)
- **Images**: Stored in GitHub repo at `public/images/` — served directly. Profile photo at `public/images/dan-profile.webp`
- **Blog**: Not now, but structure site so it can be added later with minimal work
- **Design**: Dark + minimal, terminal/engineer aesthetic (think linear.app, vercel.com)
- **Projects**: 2 architecture docs in `projectsMD/` + 3 case studies from `personal_context/` PDFs → these should ALL become project pages
- **Services**: Based on real experience — Backend API Development, System Architecture, Cloud & Azure Solutions, Go/C# Development, API Integration
- **About**: Separate `/about` page with real bio, photo, tech stack, work history from CV

**Research Findings**:
- 2 existing architecture MDs: CSV Pipeline (712 lines, 5 Mermaid diagrams) and Vimeo Platform (633 lines, 8 Mermaid diagrams)
- 3 case studies in PDFs: 21D product backend, WM Reply Azure serverless, Self-employed client systems
- Profile photo: `personal_context/pp.webp` — professional headshot, suitable for hero/about
- **Zero frontmatter** on existing project files — must be added
- **LaTeX expression** on Vimeo line 15 (`$p95 \le 300\text{ms}$`) — must be replaced with plain text
- 5 certifications including Microsoft PL-900
- Dan's target: UK startups, CTOs, hiring managers

### Metis Review
**Identified Gaps** (all addressed):
- LaTeX in Vimeo MD will break rendering → replaced with plain text in Task 2
- No frontmatter on project files → added as Task 2
- 13 Mermaid diagrams need individual verification → QA in Task 7
- Image infrastructure → images stored in repo at `public/images/`, served directly. Profile photo copied from `personal_context/pp.webp`
- Mobile Mermaid rendering → horizontal scroll containers
- OpenGraph tags for LinkedIn sharing → added to Task 5
- Contact form spam → honeypot + rate limiting in Task 6
- Case studies only exist as PDFs → need to be converted to markdown project pages (Task 2)

---

## Work Objectives

### Core Objective
Build a dark, minimal portfolio website for Danai Zerai that dynamically renders architecture docs + real case studies from markdown (with Mermaid diagrams, images, code blocks, tables), showcases real work experience with measurable outcomes, and provides a professional contact path. Deploy on Railway with images served from GitHub repo.

### Concrete Deliverables
- Next.js App Router project with TypeScript + Tailwind CSS
- 5 functional pages: `/`, `/projects`, `/projects/[slug]`, `/about`, `/contact`
- **5 project markdown files** with frontmatter:
  - CSV Import Data Processing Pipeline (existing architecture doc)
  - Vimeo Video Platform (existing architecture doc)
  - 21D Product Backend (new — from case study PDF)
  - WM Reply Azure Serverless (new — from case study PDF)
  - Client Systems / Booking Platform (new — from case study PDF)
- Markdown pipeline: frontmatter parsing + GFM + Mermaid + syntax highlighting + images
- Contact API route (Resend → Dan.Zerai22@gmail.com) + Calendly embed
- Profile photo served from `public/images/dan-profile.webp`
- About page with real bio, work history, tech stack, certifications from CV
- Railway deployment configuration
- Mobile-responsive across all pages

### Definition of Done
- [ ] `next build` completes with zero errors
- [ ] All 5 page routes render without errors
- [ ] All 5 project pages render with correct content
- [ ] All 13 Mermaid diagrams in architecture docs render as SVGs
- [ ] Profile photo loads on home and about pages
- [ ] Images referenced in markdown render correctly
- [ ] Contact form sends email to Dan.Zerai22@gmail.com
- [ ] Calendly widget loads on contact page
- [ ] Mobile layout works at 375px without horizontal page scroll
- [ ] All pages have `<title>` and OpenGraph meta tags
- [ ] Site deployable on Railway

### Must Have
- Dark-only theme (no light mode toggle)
- Projects generated dynamically from `projectsMD/` markdown files at build time
- **5 project pages**: 2 architecture docs + 3 case studies with real metrics/outcomes
- Mermaid diagram rendering with dark theme
- Actual image support in markdown via standard `![alt](path)` syntax — images in `public/images/`
- Dan's profile photo (`pp.webp`) on home hero + about page
- Real bio/experience from CV on about page (not placeholder)
- Real case study metrics (10k+ users, 99.9% uptime, etc.) prominently displayed
- Contact email form sending to Dan.Zerai22@gmail.com with basic spam protection
- Calendly booking embed
- Services section based on real experience (Backend API Dev, System Architecture, Cloud/Azure, Go/C# Dev, API Integration)
- Responsive design (mobile-first)
- OpenGraph tags (critical — Dan shares links on LinkedIn)
- Railway deployment configuration (Dockerfile or nixpacks)

### Must NOT Have (Guardrails)
- ❌ Light/dark theme toggle — dark only
- ❌ Custom CMS, admin panel, or authentication
- ❌ Custom Mermaid theme — use built-in `dark` theme only
- ❌ `next/image` for markdown-embedded images — use standard `<img>` for hosting flexibility
- ❌ Blog implementation — only file-system route structure to support adding later
- ❌ Complex CI/CD beyond Railway auto-deploy from GitHub
- ❌ Framer Motion, GSAP, or animation libraries — Tailwind transitions only
- ❌ E2E test suite or Storybook — unit tests for pipeline + build-time validation only
- ❌ Confirmation emails to contact form senders, CRM integration, or webhooks
- ❌ Internationalization — English only
- ❌ Search functionality
- ❌ Analytics integration (add later)
- ❌ Image optimization pipeline for hypothetical images

---

## Verification Strategy

> **ZERO HUMAN INTERVENTION** — ALL verification is agent-executed. No exceptions.

### Test Decision
- **Infrastructure exists**: NO (greenfield project)
- **Automated tests**: YES (Tests-after for markdown pipeline + contact form API)
- **Framework**: Built-in Next.js testing or Bun test
- **Primary gate**: `next build` — static generation catches markdown parsing errors at build time

### QA Policy
Every task includes agent-executed QA scenarios.
Evidence saved to `.sisyphus/evidence/task-{N}-{scenario-slug}.{ext}`.

- **Pages/UI**: Use Playwright — navigate, assert elements, screenshot
- **API routes**: Use Bash (curl) — send requests, assert status + response
- **Markdown pipeline**: Use Bash (bun/node) — run unit tests, verify output
- **Build**: Use Bash — `next build`, check exit code + output

---

## Execution Strategy

### Parallel Execution Waves

```
Wave 1 (Start Immediately — no dependencies):
├── Task 1: Project scaffolding + config + design tokens [quick]
└── Task 2: Content preparation — frontmatter, case studies, photo, about data [unspecified-high]

Wave 2 (After Wave 1 — core systems):
├── Task 3: Markdown pipeline + project data layer [deep]
└── Task 4: UI components + layout shell [visual-engineering]

Wave 3 (After Wave 2 — all pages):
├── Task 5: All content pages (home, projects, detail, about) [visual-engineering]
├── Task 6: Contact page (form + Calendly + API route) [unspecified-low]
└── Task 8: Railway deployment config [quick]

Wave FINAL (After Wave 3 — verification):
└── Task 7: Integration QA + polish [visual-engineering]

Critical Path: Task 1 → Task 3 → Task 5 → Task 7
Parallel Speedup: ~50% vs sequential (8 tasks in 4 waves)
Max Concurrent: 3
```

### Dependency Matrix

| Task | Depends On | Blocks |
|------|-----------|--------|
| 1 | — | 3, 4, 5, 6, 8 |
| 2 | — | 3, 5 |
| 3 | 1, 2 | 5 |
| 4 | 1 | 5, 6 |
| 5 | 3, 4 | 7 |
| 6 | 1, 4 | 7 |
| 7 | 5, 6, 8 | — |
| 8 | 1 | 7 |

### Agent Dispatch Summary

- **Wave 1**: 2 tasks — T1 → `quick`, T2 → `unspecified-high`
- **Wave 2**: 2 tasks — T3 → `deep`, T4 → `visual-engineering`
- **Wave 3**: 3 tasks — T5 → `visual-engineering`, T6 → `unspecified-low`, T8 → `quick`
- **Wave FINAL**: 1 task — T7 → `visual-engineering`

---

## TODOs

- [ ] 1. Project Scaffolding + Config + Design Tokens

  **What to do**:
  - Initialize Next.js 14+ project with App Router, TypeScript, Tailwind CSS
  - Set up directory structure: `app/`, `app/projects/[slug]/`, `app/about/`, `app/contact/`, `app/api/contact/`, `lib/`, `components/`, `public/images/projects/`
  - Configure Tailwind with dark color palette (zinc/slate-based) and `@tailwindcss/typography` plugin
  - Set up design tokens in `tailwind.config.ts`: background `#0a0a0a`, surface `#141414`, border `#262626`, text primary `#ededed`, text secondary `#a1a1a1`, accent blue `#3b82f6`
  - Configure `next/font` with Inter (body) and JetBrains Mono (code)
  - Create `.env.example` with placeholders: `CONTACT_EMAIL`, `RESEND_API_KEY`, `CALENDLY_URL`
  - Create `.gitignore` including `.env.local`

  **Must NOT do**:
  - Don't install animation libraries (Framer Motion, GSAP)
  - Don't set up Docker, CI/CD, or deploy config
  - Don't install a CMS or database

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with Task 2)
  - **Blocks**: Tasks 3, 4, 5, 6
  - **Blocked By**: None

  **References**:

  **Pattern References**:
  - No existing code — greenfield. Follow Next.js App Router conventions.

  **External References**:
  - Next.js App Router docs: https://nextjs.org/docs/app
  - Tailwind CSS v4 docs: https://tailwindcss.com/docs
  - `@tailwindcss/typography` plugin: https://tailwindcss.com/docs/typography-plugin

  **Acceptance Criteria**:

  **QA Scenarios (MANDATORY):**

  ```
  Scenario: Project builds successfully
    Tool: Bash
    Preconditions: Fresh Next.js project initialized
    Steps:
      1. Run `npx next build`
      2. Check exit code is 0
      3. Verify output contains "Generating static pages"
    Expected Result: Build completes with zero errors
    Evidence: .sisyphus/evidence/task-1-build-success.txt

  Scenario: Directory structure correct
    Tool: Bash
    Preconditions: Project initialized
    Steps:
      1. Run `ls -R app/ lib/ components/ public/`
      2. Verify `app/projects/[slug]/` exists
      3. Verify `app/about/` exists
      4. Verify `app/contact/` exists
      5. Verify `app/api/contact/` exists
      6. Verify `public/images/projects/` exists
    Expected Result: All directories present
    Evidence: .sisyphus/evidence/task-1-dir-structure.txt

  Scenario: Tailwind dark theme configured
    Tool: Bash
    Preconditions: Project initialized
    Steps:
      1. Check `tailwind.config.ts` exists and contains custom color tokens
      2. Check `globals.css` applies dark background by default
    Expected Result: Dark theme colors configured in Tailwind config
    Evidence: .sisyphus/evidence/task-1-tailwind-config.txt
  ```

  **Commit**: YES
  - Message: `chore: initialize Next.js project with App Router, Tailwind, TypeScript`
  - Files: All scaffolded files
  - Pre-commit: `npx next build`

- [ ] 2. Content Preparation — Frontmatter, Case Studies, Photo, About Data

  **What to do**:
  - Create TypeScript interface `ProjectFrontmatter` in `lib/types.ts` with fields: `title` (string), `slug` (string), `description` (string, 1-2 sentence summary), `techStack` (string[]), `platform` (string, e.g. "Azure", "AWS"), `date` (string), `featured` (boolean), `heroImage` (string, optional — path to hero image), `github` (string, optional), `type` (string — "architecture" | "case-study"), `metrics` (optional string[] — key outcome metrics for card display)
  - Add YAML frontmatter to `projectsMD/CSV-Import-Data-Processing-Pipeline.md`
  - Add YAML frontmatter to `projectsMD/Vimeo-Video-Platform.md`
  - **Fix LaTeX**: Replace `$p95 \le 300\text{ms}$` on Vimeo line 15 with `p95 ≤ 300ms` (plain text)
  - **Create 3 new case study markdown files** in `projectsMD/` from the PDF content in `personal_context/`:
    - `projectsMD/21D-Product-Backend.md` — 21D product backend case study. Include: Mission, Constraints, Tech Stack, Architecture Decisions, Key Integrations (HubSpot, Vimeo), Outcomes with real metrics (10k+ users, 99.9% uptime, 35k API req/day, p95 1200ms→280ms, MTTR 3hrs→25min, report 45s→6s, saved £320/month). Source: `personal_context/be-cs.pdf` + `personal_context/Base-contractor-cs.pdf`
    - `projectsMD/WM-Reply-Azure-Serverless.md` — WM Reply Azure consultancy. Include: Mission, Tech Stack, Key Deliverables (CSV processing, internal tool, ASOS engagement), Outcomes (5min saved per 100k rows, £5k/quarter saved, 90% satisfaction, 3hrs/week support reduction). Source: same PDFs
    - `projectsMD/Client-Systems-Booking-Platform.md` — Self-employed client work. Include: Mission, Tech Stack (Go, Next.js, PostgreSQL, Flutter), Key Projects (booking app, fitness tracker, JBaker.uk), Outcomes (5 admin hrs/week saved, 70% faster confirmations, 500+ users, 3x more interviews for client). Source: same PDFs
    - Each case study should be formatted as a compelling portfolio piece: Problem → Approach → Architecture → Outcomes with hard numbers
    - All 3 new files must have YAML frontmatter with `type: "case-study"` and `metrics` array
  - **Copy profile photo**: Copy `personal_context/pp.webp` to `public/images/dan-profile.webp`
  - Create a 1x1 pixel placeholder image at `public/images/projects/test-placeholder.png` (for QA verification)
  - Add one image reference to the CSV Pipeline MD at the end of the "## Mission" section: `![CSV Pipeline Architecture Overview](/images/projects/test-placeholder.png)`
  - Create `projectsMD/README.md` documenting the frontmatter schema for future projects
  - Create `lib/about-data.ts` with Dan's real info exported as constants:
    - Bio text (2-3 paragraphs from CV: First Class CS from Liverpool, WM Reply Microsoft consultancy, 21D product backend, freelance experience)
    - Work experience timeline array (WM Reply, 21D, Self-Employed with dates and highlights)
    - Tech stack categorised: Primary (Go, C#, TypeScript), Cloud (Azure, AWS), Frameworks (.NET, Next.js, Node.js), Databases (PostgreSQL, SQL Server, Redis), Tools (Docker, Git, CI/CD)
    - Certifications array (5 certs from CV)
    - Contact info: email `Dan.Zerai22@gmail.com`, phone `07787084414`
    - Social links: LinkedIn, GitHub (Dan to provide exact URLs)

  **Must NOT do**:
  - Don't modify existing markdown body content beyond: (a) the Vimeo LaTeX fix, (b) adding the single test image reference to CSV Pipeline
  - Don't fabricate metrics — use ONLY numbers from the PDF case studies
  - Don't include Dan's phone number on the public website (email + Calendly + LinkedIn only for public contact). Phone stored in about-data.ts but not rendered.

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`
  - **Skills**: []
  - Reason: Significant content creation (3 new case study MDs from PDFs), not just config

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with Task 1)
  - **Blocks**: Tasks 3, 5
  - **Blocked By**: None

  **References**:

  **Pattern References**:
  - `projectsMD/CSV-Import-Data-Processing-Pipeline.md` — existing architecture doc, add frontmatter. Currently starts at line 1 with `# CSV Import & Data Processing Pipeline - Solution Architecture`
  - `projectsMD/Vimeo-Video-Platform.md` — existing architecture doc, add frontmatter. LaTeX on line 15: `$p95 \le 300\text{ms}$`
  - `personal_context/be-cs.pdf` — case study source: 21D backend (Go→C#, 10k users, 99.9% uptime), WM Reply Azure (CSV processing, ASOS), Self-employed (booking app, fitness tracker)
  - `personal_context/Base-contractor-cs.pdf` — additional case study detail: 21D (HubSpot/Vimeo integration, p95 1200ms→280ms), WM Reply (ASOS engagement, internal tool), Self-employed (Go/Next.js systems)
  - `personal_context/CV-DanaiZerai.pdf` — full CV for about-data.ts: work history, education, skills, certifications
  - `personal_context/pp.webp` — profile photo to copy to `public/images/dan-profile.webp`

  **External References**:
  - YAML frontmatter format: standard `---` delimited block at top of file
  - `gray-matter` npm package for parsing: https://github.com/jonschlinkert/gray-matter

  **Acceptance Criteria**:

  **QA Scenarios (MANDATORY):**

  ```
  Scenario: All 5 project files have frontmatter
    Tool: Bash
    Preconditions: All project MDs exist in projectsMD/
    Steps:
      1. For each of: CSV-Import-Data-Processing-Pipeline.md, Vimeo-Video-Platform.md, 21D-Product-Backend.md, WM-Reply-Azure-Serverless.md, Client-Systems-Booking-Platform.md
      2. Run `head -1 projectsMD/{filename}`
      3. Assert output is `---`
      4. Run `grep -c "^---" projectsMD/{filename}`
      5. Assert count is 2 (opening + closing delimiter)
    Expected Result: All 5 files have valid YAML frontmatter blocks
    Evidence: .sisyphus/evidence/task-2-frontmatter-check.txt

  Scenario: 3 new case study files created with real metrics
    Tool: Bash
    Preconditions: Case study MDs created
    Steps:
      1. Assert `projectsMD/21D-Product-Backend.md` exists and contains "10,000"
      2. Assert `projectsMD/WM-Reply-Azure-Serverless.md` exists and contains "£5k" or "5,000" or "£5,000"
      3. Assert `projectsMD/Client-Systems-Booking-Platform.md` exists and contains "500+"
      4. Assert each file has `type: "case-study"` in frontmatter
    Expected Result: All 3 case studies exist with real metrics
    Evidence: .sisyphus/evidence/task-2-case-studies.txt

  Scenario: LaTeX expression removed
    Tool: Bash
    Preconditions: Vimeo MD updated
    Steps:
      1. Run `grep -c '\$p95' projectsMD/Vimeo-Video-Platform.md`
      2. Assert count is 0
      3. Run `grep 'p95' projectsMD/Vimeo-Video-Platform.md`
      4. Assert line contains `p95 ≤ 300ms` (plain text)
    Expected Result: No LaTeX syntax, plain text equivalent present
    Evidence: .sisyphus/evidence/task-2-latex-removed.txt

  Scenario: Profile photo copied
    Tool: Bash
    Steps:
      1. Assert `public/images/dan-profile.webp` exists
      2. Assert file size > 0
    Expected Result: Profile photo available for the site
    Evidence: .sisyphus/evidence/task-2-photo-copied.txt

  Scenario: About data module exists with real info
    Tool: Bash
    Steps:
      1. Assert `lib/about-data.ts` exists
      2. Assert file contains "University of Liverpool"
      3. Assert file contains "WM Reply"
      4. Assert file contains "Dan.Zerai22@gmail.com"
    Expected Result: About data exports real CV information
    Evidence: .sisyphus/evidence/task-2-about-data.txt

  Scenario: Test image fixture exists and is referenced in markdown
    Tool: Bash
    Steps:
      1. Assert `public/images/projects/test-placeholder.png` exists
      2. Run `grep -c 'test-placeholder.png' projectsMD/CSV-Import-Data-Processing-Pipeline.md`
      3. Assert count is 1
    Expected Result: Placeholder image exists and is referenced
    Evidence: .sisyphus/evidence/task-2-image-fixture.txt
  ```

  **Commit**: YES
  - Message: `feat: add content — case studies, frontmatter, profile photo, about data`
  - Files: `lib/types.ts`, `lib/about-data.ts`, `projectsMD/*.md` (all 5 + README), `public/images/dan-profile.webp`, `public/images/projects/test-placeholder.png`

- [ ] 3. Markdown Pipeline + Project Data Layer

  **What to do**:
  - Build `lib/projects.ts` with functions:
    - `getAllProjects()` — reads all `.md` files from `projectsMD/` (excluding README.md), parses frontmatter with `gray-matter`, returns sorted by date descending
    - `getProjectBySlug(slug)` — returns full parsed content (HTML) + frontmatter for one project
    - `getProjectSlugs()` — returns all slugs for `generateStaticParams`
    - `getFeaturedProjects()` — returns projects where `featured: true`
  - Install and configure unified/remark/rehype pipeline:
    - `gray-matter` — frontmatter parsing
    - `unified` + `remark-parse` + `remark-gfm` — parse markdown with GitHub Flavored Markdown (tables, etc.)
    - `remark-rehype` — convert to HTML AST
    - `rehype-highlight` — syntax highlighting for code blocks (Go, C#, SQL, YAML, JSON)
    - `rehype-stringify` — output HTML string
  - Write a custom rehype plugin to:
    - Detect Mermaid code blocks (` ```mermaid `) and convert to `<div class="mermaid">content</div>` instead of `<pre><code>`
    - Wrap `<table>` elements in `<div class="overflow-x-auto">` for mobile scroll
  - Images in markdown (`![alt](path)`) render as standard `<img>` tags — no special handling needed, just ensure paths work relative to `/public` or absolute URLs
  - Write tests: frontmatter parsing, slug generation, Mermaid block detection, table wrapping, HTML output structure

  **Must NOT do**:
  - Don't use `next/image` for markdown images — standard `<img>` only
  - Don't install `remark-math` or `rehype-katex` (LaTeX is removed in Task 2)
  - Don't build custom remark plugins for features not present in the actual content
  - Don't attempt build-time Mermaid SVG rendering (requires headless browser — too fragile)

  **Recommended Agent Profile**:
  - **Category**: `deep`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with Task 4)
  - **Blocks**: Task 5
  - **Blocked By**: Tasks 1, 2

  **References**:

  **Pattern References**:
  - `projectsMD/CSV-Import-Data-Processing-Pipeline.md` — 712 lines, 5 Mermaid blocks (type: `flowchart LR`, `sequenceDiagram`, `flowchart TD`), multiple tables, code blocks in SQL/C#
  - `projectsMD/Vimeo-Video-Platform.md` — 633 lines, 8 Mermaid blocks (type: `flowchart LR`, `flowchart TD`, `flowchart TB`, `sequenceDiagram`), tables, code blocks
  - `lib/types.ts` (from Task 2) — `ProjectFrontmatter` interface defining the shape

  **External References**:
  - `gray-matter`: https://github.com/jonschlinkert/gray-matter
  - `unified` ecosystem: https://unifiedjs.com/
  - `remark-gfm`: https://github.com/remarkjs/remark-gfm
  - `rehype-highlight`: https://github.com/rehypejs/rehype-highlight

  **Acceptance Criteria**:

  ```
  Scenario: getAllProjects returns both projects with correct frontmatter
    Tool: Bash (bun test or node script)
    Preconditions: Frontmatter added to project MDs (Task 2)
    Steps:
      1. Run test that calls getAllProjects()
      2. Assert result length is 2
      3. Assert first result has title, slug, description, techStack fields
      4. Assert techStack is an array with at least 3 items
    Expected Result: Both projects returned with parsed frontmatter
    Evidence: .sisyphus/evidence/task-3-get-all-projects.txt

  Scenario: getProjectBySlug returns rendered HTML with Mermaid divs
    Tool: Bash (bun test or node script)
    Preconditions: Pipeline built
    Steps:
      1. Call getProjectBySlug('csv-import-data-processing-pipeline')
      2. Assert HTML content contains 5 instances of `<div class="mermaid">`
      3. Assert HTML does NOT contain `<code class="language-mermaid">`
      4. Call getProjectBySlug('vimeo-video-platform')
      5. Assert HTML content contains 8 instances of `<div class="mermaid">`
    Expected Result: Mermaid blocks converted to div elements, not code blocks
    Evidence: .sisyphus/evidence/task-3-mermaid-detection.txt

  Scenario: Tables wrapped for mobile scroll
    Tool: Bash (bun test or node script)
    Preconditions: Pipeline built
    Steps:
      1. Call getProjectBySlug for CSV pipeline
      2. Assert HTML contains `<div class="overflow-x-auto"><table`
    Expected Result: All tables wrapped in scrollable container
    Evidence: .sisyphus/evidence/task-3-table-wrapping.txt

  Scenario: No LaTeX artifacts in output
    Tool: Bash
    Preconditions: Pipeline built, LaTeX fixed in Task 2
    Steps:
      1. Call getProjectBySlug for Vimeo platform
      2. Assert HTML does NOT contain `$p95` or `\le` or `\text`
      3. Assert HTML contains `p95 ≤ 300ms`
    Expected Result: Clean plain text, no LaTeX
    Evidence: .sisyphus/evidence/task-3-no-latex.txt
  ```

  **Commit**: YES
  - Message: `feat: add markdown pipeline with Mermaid detection, syntax highlighting, image support`
  - Files: `lib/projects.ts`, `lib/projects.test.ts`, `package.json` (new deps)
  - Pre-commit: `bun test lib/projects.test.ts`

- [ ] 4. UI Components + Layout Shell

  **What to do**:
  - Build root layout (`app/layout.tsx`):
    - Dark background (`bg-zinc-950 text-zinc-100`)
    - `next/font` configured with Inter + JetBrains Mono
    - Contains Navbar + Footer + `{children}`
  - Build `Navbar` component:
    - Fixed/sticky at top
    - Left: Dan's name or logo text
    - Right: nav links (Home, Projects, About, Contact)
    - Highlights current page
    - Mobile: hamburger menu with slide-out panel
  - Build `Footer` component:
    - Page links, social links (GitHub, LinkedIn, Email), copyright
  - Build reusable components:
    - `ProjectCard` — title, tech stack tags, description excerpt, link to detail page. Optional `heroImage` displayed if present.
    - `TechBadge` — small pill/tag displaying a technology name
    - `SectionHeading` — consistent heading style for page sections
    - `Button` — primary (solid accent) and secondary (outline) variants
    - `MermaidRenderer` — **client component** (`'use client'`): uses `useEffect` + `mermaid.initialize({ theme: 'dark', startOnLoad: false })` + `mermaid.run()` to render all `.mermaid` divs on the page. Wrap in error boundary.
  - Install `mermaid` npm package and `lucide-react` for icons

  **Must NOT do**:
  - No animation libraries — Tailwind `transition-*` utilities only
  - No mega-menus, sidebars, or breadcrumbs
  - No custom Mermaid theme — use built-in `dark` theme
  - No light mode toggle — dark only

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
  - **Skills**: [`frontend-ui-ux`]

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with Task 3)
  - **Blocks**: Tasks 5, 6
  - **Blocked By**: Task 1

  **References**:

  **External References**:
  - Mermaid JS: https://mermaid.js.org/ — use `mermaid.initialize()` and `mermaid.run()` APIs
  - Lucide React: https://lucide.dev/guide/packages/lucide-react
  - Design references: linear.app (dark minimal), vercel.com (clean engineering aesthetic)

  **Design Tokens** (from Task 1 config):
  - Background: `#0a0a0a`, Surface: `#141414`, Border: `#262626`
  - Text primary: `#ededed`, Text secondary: `#a1a1a1`
  - Accent: `#3b82f6`, Accent hover: `#2563eb`

  **Acceptance Criteria**:

  ```
  Scenario: Layout renders with nav and footer
    Tool: Playwright
    Preconditions: Dev server running
    Steps:
      1. Navigate to http://localhost:3000
      2. Assert `nav` element exists
      3. Assert nav contains links: "Home", "Projects", "About", "Contact"
      4. Assert `footer` element exists
      5. Assert footer contains GitHub and LinkedIn links
    Expected Result: Navigation and footer present on page
    Evidence: .sisyphus/evidence/task-4-layout-screenshot.png

  Scenario: Mobile hamburger menu works
    Tool: Playwright
    Preconditions: Dev server running
    Steps:
      1. Set viewport to 375x812
      2. Navigate to http://localhost:3000
      3. Assert hamburger button (`button[aria-label*="menu"]` or similar) is visible
      4. Click hamburger button
      5. Assert nav links become visible
    Expected Result: Mobile menu toggles open/closed
    Evidence: .sisyphus/evidence/task-4-mobile-menu.png

  Scenario: MermaidRenderer component exists and exports
    Tool: Bash
    Preconditions: Component file created
    Steps:
      1. Check `components/MermaidRenderer.tsx` exists
      2. Check file contains `'use client'` directive
      3. Check file imports from `mermaid`
    Expected Result: Client component with mermaid integration
    Evidence: .sisyphus/evidence/task-4-mermaid-component.txt
  ```

  **Commit**: YES
  - Message: `feat: add layout shell, navigation, and reusable UI components`
  - Files: `app/layout.tsx`, `components/**`, `package.json` (mermaid, lucide-react)
  - Pre-commit: `npx next build`

- [ ] 5. All Content Pages — Home, Projects Index, Project Detail, About

  **What to do**:
  - **Home** (`app/page.tsx`):
    - Hero: "Danai Zerai", tagline "Backend Engineer · Solution Architect · Go & C# Specialist", pitch sentence based on real experience ("I build high-performance backend systems that scale. From 0 to 10,000+ users, 99.9% uptime, sub-300ms latency."), photo from `public/images/dan-profile.webp`, two CTA buttons (View Projects → `/projects`, Get in Touch → `/contact`)
    - Key metrics strip: Show 3-4 headline numbers from real work: "10,000+ Users Scaled", "99.9% Uptime", "p95 < 300ms", "£5k+ Quarterly Savings" — these are from the actual case studies
    - Services strip: 5 cards in grid — each with Lucide icon, title, 1-sentence description. Services based on real experience:
      - **Backend API Development** — High-performance REST APIs in Go and C#/.NET, handling 35k+ requests/day
      - **System Architecture** — Solution design for complex data pipelines, event-driven systems, and async processing
      - **Cloud & Azure Solutions** — Serverless functions, Service Bus, Redis caching, Application Insights observability
      - **API Integration** — Third-party integrations (HubSpot, Vimeo, Gmail API) with OAuth2, webhooks, and retry logic
      - **Performance Engineering** — Latency reduction (p95 1200ms→280ms), caching strategies, query optimization
    - Featured projects: use `getFeaturedProjects()`, render 2-3 `ProjectCard` components with metrics. "View All Projects →" link below.
    - About teaser: Dan's real photo, 2-3 sentences from real bio ("First Class CS graduate from Liverpool, building production backends at scale..."), "Learn more →" link to `/about`
  - **Projects index** (`app/projects/page.tsx`):
    - Grid of `ProjectCard` components from `getAllProjects()`
    - 2-3 columns desktop, 1 column mobile
    - Each card: title, tech stack tags, description, optional hero image, click → `/projects/[slug]`
  - **Project detail** (`app/projects/[slug]/page.tsx`):
    - `generateStaticParams()` from `getProjectSlugs()`
    - `generateMetadata()` for title, description, OpenGraph tags
    - Header: title, tech stack badges, mission/summary, optional hero image
    - Body: rendered markdown HTML from `getProjectBySlug()` with `<MermaidRenderer />` included
    - Auto-generated table of contents from H2 headings (sidebar or top)
    - Images in markdown render as standard `<img>` tags — styled to fit content width
    - Back-to-projects link, previous/next navigation
  - **About** (`app/about/page.tsx`):
    - Import data from `lib/about-data.ts` — use REAL content, not placeholders
    - Dan's photo (`public/images/dan-profile.webp`) + "Danai Zerai" + "Available for contract work"
    - Bio section: Real bio from about-data.ts (First Class CS from Liverpool, WM Reply consultancy with ASOS, 21D product backend scaling to 10k users, freelance building production systems)
    - Work experience timeline: WM Reply (Sept 2024 – July 2025), 21D Backend (dates from case study), Self-Employed (Jan 2024 – Aug 2024) — with key highlights per role
    - Tech stack grid from about-data.ts: Primary (Go, C#, TypeScript), Cloud (Azure, AWS), Frameworks (.NET, Next.js, Node.js), Databases (PostgreSQL, SQL Server, Redis), Tools (Docker, Git, CI/CD)
    - Certifications: 5 certs displayed (Backend .NET, OAuth/OIDC, Spring Framework, REST APIs, Microsoft PL-900)
    - Education: BSc Computer Science (First Class) — University of Liverpool
    - CTA: "Interested in working together?" → `/contact`
    - `generateMetadata()` with OpenGraph tags
  - Add `generateMetadata()` with title + description + OG tags to EVERY page

  **Must NOT do**:
  - No blog page or routes
  - No client-side data fetching — all data from `lib/projects.ts` at build time
  - No complex animations
  - No search or filtering (future)

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
  - **Skills**: [`frontend-ui-ux`]

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 3 (with Task 6)
  - **Blocks**: Task 7
  - **Blocked By**: Tasks 3, 4

  **References**:

  **Pattern References**:
  - `lib/projects.ts` (from Task 3) — data layer functions
  - `components/ProjectCard.tsx` (from Task 4) — card component
  - `components/MermaidRenderer.tsx` (from Task 4) — Mermaid client component
  - `app/layout.tsx` (from Task 4) — layout shell wrapping all pages

  **API/Type References**:
  - `lib/types.ts` (from Task 2) — `ProjectFrontmatter` interface

  **External References**:
  - Next.js `generateStaticParams`: https://nextjs.org/docs/app/api-reference/functions/generate-static-params
  - Next.js `generateMetadata`: https://nextjs.org/docs/app/api-reference/functions/generate-metadata
  - Design reference: gonex.xyz (Go freelance site), linear.app (dark aesthetic)

  **Acceptance Criteria**:

  ```
  Scenario: All pages build and render without errors
    Tool: Bash
    Preconditions: All previous tasks complete
    Steps:
      1. Run `npx next build`
      2. Assert exit code is 0
      3. Assert output lists static pages: /, /projects, /projects/csv-import-data-processing-pipeline, /projects/vimeo-video-platform, /about
    Expected Result: All 5+ pages generated statically
    Evidence: .sisyphus/evidence/task-5-build-output.txt

  Scenario: Home page has all sections
    Tool: Playwright
    Preconditions: Dev server running
    Steps:
      1. Navigate to http://localhost:3000
      2. Assert h1 or hero text contains Dan's name
      3. Assert at least 2 CTA buttons/links exist
      4. Assert at least 4 service cards visible
      5. Assert at least 1 ProjectCard visible (featured projects section)
      6. Assert about teaser section exists with link to /about
    Expected Result: All homepage sections present
    Evidence: .sisyphus/evidence/task-5-home-screenshot.png

  Scenario: Project detail page renders Mermaid diagrams
    Tool: Playwright
    Preconditions: Dev server running
    Steps:
      1. Navigate to /projects/csv-import-data-processing-pipeline
      2. Wait for Mermaid rendering (wait for `svg` elements inside `.mermaid` divs, timeout: 10s)
      3. Count `svg` elements within `.mermaid` containers
      4. Assert count is 5 (CSV pipeline has 5 Mermaid diagrams)
      5. Navigate to /projects/vimeo-video-platform
      6. Wait and count — assert 8 SVGs
    Expected Result: All 13 Mermaid diagrams render as SVGs
    Evidence: .sisyphus/evidence/task-5-mermaid-csv.png, .sisyphus/evidence/task-5-mermaid-vimeo.png

  Scenario: Project detail renders images from markdown
    Tool: Playwright
    Preconditions: Dev server running, test placeholder image exists at public/images/projects/test-placeholder.png (created in Task 2), CSV Pipeline MD contains `![CSV Pipeline Architecture Overview](/images/projects/test-placeholder.png)` (added in Task 2)
    Steps:
      1. Navigate to /projects/csv-import-data-processing-pipeline
      2. Assert `img[alt="CSV Pipeline Architecture Overview"]` element exists
      3. Assert img src is `/images/projects/test-placeholder.png`
      4. Assert img loads (naturalWidth > 0)
      5. Assert no broken layout — page does not have horizontal overflow
    Expected Result: Image referenced in markdown renders as `<img>` tag and loads successfully
    Evidence: .sisyphus/evidence/task-5-image-rendering.png

  Scenario: OpenGraph meta tags present
    Tool: Bash (curl)
    Preconditions: Dev server running
    Steps:
      1. Run `curl -s http://localhost:3000/projects/csv-import-data-processing-pipeline | grep 'og:title'`
      2. Assert output contains og:title meta tag with project title
      3. Run same for og:description
    Expected Result: OpenGraph tags present on project pages
    Evidence: .sisyphus/evidence/task-5-og-tags.txt
  ```

  **Commit**: YES
  - Message: `feat: add home, projects, project detail, and about pages with static generation`
  - Files: `app/page.tsx`, `app/projects/page.tsx`, `app/projects/[slug]/page.tsx`, `app/about/page.tsx`
  - Pre-commit: `npx next build`

- [ ] 6. Contact Page — Form + Calendly + API Route

  **What to do**:
  - **Contact page** (`app/contact/page.tsx`):
    - Contact form: fields for Name (required), Email (required), Message (required, textarea)
    - Honeypot hidden field (invisible to users, catches bots)
    - Submit button with loading state (spinner/disabled while submitting)
    - Success message (green): "Message sent! I'll get back to you soon."
    - Error message (red): "Something went wrong. Please try again or email me directly."
    - Calendly embed below the form using `<iframe>` with URL from `CALENDLY_URL` env var
    - Direct contact info section: email, LinkedIn, GitHub links
    - Two-column layout on desktop (form left, Calendly right), stacked on mobile
    - `generateMetadata()` with OG tags
  - **API route** (`app/api/contact/route.ts`):
    - Parse JSON body
    - Validate with Zod schema: name (string, min 1), email (string, email format), message (string, min 1)
    - Check honeypot field — if filled, return 200 silently (don't reveal to bots)
    - Basic rate limit: in-memory Map, 5 requests per IP per 10 minutes
    - Send email via Resend SDK (or similar — use env var for API key)
    - Return `{ success: true }` or `{ error: "message" }` with appropriate status codes
  - Create `.env.example` entry for `RESEND_API_KEY` and `CALENDLY_URL`
  - Write tests for Zod validation schema and rate limit logic

  **Must NOT do**:
  - No confirmation emails back to the sender
  - No CRM/webhook integration
  - No CAPTCHA (honeypot is sufficient for a portfolio site)
  - No database storage of messages
  - No toast notification library — inline success/error messages only

  **Recommended Agent Profile**:
  - **Category**: `unspecified-low`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 3 (with Task 5)
  - **Blocks**: Task 7
  - **Blocked By**: Tasks 1, 4

  **References**:

  **External References**:
  - Resend SDK: https://resend.com/docs/send-with-nextjs
  - Zod validation: https://zod.dev/
  - Calendly embed: https://help.calendly.com/hc/en-us/articles/223147027-Embed-options-overview (inline embed)

  **Acceptance Criteria**:

  ```
  Scenario: Valid contact form submission succeeds
    Tool: Bash (curl)
    Preconditions: Dev server running, RESEND_API_KEY set in .env.local (or mock)
    Steps:
      1. Run: curl -X POST http://localhost:3000/api/contact -H "Content-Type: application/json" -d '{"name":"Test User","email":"test@example.com","message":"Hello, I would like to discuss a project."}'
      2. Assert response status is 200
      3. Assert response body contains `"success":true`
    Expected Result: 200 with success response
    Evidence: .sisyphus/evidence/task-6-form-success.txt

  Scenario: Missing fields return validation error
    Tool: Bash (curl)
    Preconditions: Dev server running
    Steps:
      1. Run: curl -X POST http://localhost:3000/api/contact -H "Content-Type: application/json" -d '{"name":"Test"}'
      2. Assert response status is 400
      3. Assert response body contains error about missing email and message
    Expected Result: 400 with validation errors
    Evidence: .sisyphus/evidence/task-6-form-validation.txt

  Scenario: Honeypot catches bots
    Tool: Bash (curl)
    Preconditions: Dev server running
    Steps:
      1. Run: curl -X POST http://localhost:3000/api/contact -H "Content-Type: application/json" -d '{"name":"Bot","email":"bot@spam.com","message":"Buy now","honeypot":"filled"}'
      2. Assert response status is 200 (silent success — don't reveal to bot)
      3. Assert NO email was actually sent (check logs or mock)
    Expected Result: 200 but silently rejected
    Evidence: .sisyphus/evidence/task-6-honeypot.txt

  Scenario: Calendly embed loads on contact page
    Tool: Playwright
    Preconditions: Dev server running, CALENDLY_URL set
    Steps:
      1. Navigate to http://localhost:3000/contact
      2. Assert `iframe` element exists with src containing "calendly"
      3. Assert contact form with inputs for name, email, message exists
    Expected Result: Both form and Calendly widget present
    Evidence: .sisyphus/evidence/task-6-contact-page.png
  ```

  **Commit**: YES
  - Message: `feat: add contact page with email form, API route, and Calendly embed`
  - Files: `app/contact/page.tsx`, `app/api/contact/route.ts`, `components/contact/*`
  - Pre-commit: `npx next build && bun test`

- [ ] 7. Integration QA + Polish

  **What to do**:
  - Full integration verification across all pages
  - Run `next build` — assert zero errors, all pages generated
  - Verify ALL 13 Mermaid diagrams render (visit both project pages, count SVGs: 5 for CSV, 8 for Vimeo)
  - Verify code syntax highlighting on code blocks (Go, C#, SQL, YAML should have colored syntax)
  - Verify tables are horizontally scrollable on mobile (375px)
  - Verify all navigation links work (no 404s)
  - Verify mobile layout at 375px and 768px — no horizontal page scroll on any page
  - Verify OpenGraph meta tags on all pages via curl
  - Check all images referenced in markdown render or gracefully degrade
  - Verify dark theme consistency — no white flash, no unstyled elements
  - Fix spacing, alignment, text contrast issues
  - Ensure `robots.txt` exists (Next.js generates by default)
  - Take final screenshots of every page at desktop and mobile sizes

  **Must NOT do**:
  - No new features — polish only
  - No blog implementation

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
  - **Skills**: [`frontend-ui-ux`, `playwright`]

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Wave FINAL (solo)
  - **Blocks**: None
  - **Blocked By**: Tasks 5, 6, 8

  **References**:

  **Pattern References**:
  - All previous task outputs — this is the integration verification of everything

  **Acceptance Criteria**:

  ```
  Scenario: Full build passes
    Tool: Bash
    Steps:
      1. Run `npx next build`
      2. Assert exit code is 0
      3. Assert output lists all expected static pages
    Expected Result: Clean build, all pages generated
    Evidence: .sisyphus/evidence/task-7-final-build.txt

  Scenario: All 13 Mermaid diagrams render
    Tool: Playwright
    Steps:
      1. Navigate to /projects/csv-import-data-processing-pipeline
      2. Wait for `svg` elements in `.mermaid` containers (timeout: 15s)
      3. Count SVGs — assert exactly 5
      4. Navigate to /projects/vimeo-video-platform
      5. Wait and count — assert exactly 8
      6. Screenshot both pages
    Expected Result: 13 total Mermaid diagrams rendered as SVGs
    Evidence: .sisyphus/evidence/task-7-mermaid-csv-final.png, .sisyphus/evidence/task-7-mermaid-vimeo-final.png

  Scenario: Mobile responsive — no horizontal scroll
    Tool: Playwright
    Steps:
      1. Set viewport to 375x812
      2. Navigate to each page: /, /projects, /projects/csv-import-data-processing-pipeline, /projects/vimeo-video-platform, /about, /contact
      3. For each page: assert `document.documentElement.scrollWidth <= 375`
      4. Screenshot each page at mobile size
    Expected Result: No page has horizontal overflow at 375px
    Evidence: .sisyphus/evidence/task-7-mobile-home.png, task-7-mobile-projects.png, etc.

  Scenario: OpenGraph tags on all pages
    Tool: Bash (curl)
    Steps:
      1. For each URL (/, /projects, /projects/csv-..., /projects/vimeo-..., /about, /contact):
      2. Run `curl -s [url] | grep -c 'og:title'`
      3. Assert count >= 1 for each
    Expected Result: All pages have OpenGraph meta tags
    Evidence: .sisyphus/evidence/task-7-og-verification.txt

  Scenario: Contact form end-to-end
    Tool: Playwright
    Steps:
      1. Navigate to /contact
      2. Fill name input with "Integration Test"
      3. Fill email input with "test@integration.com"
      4. Fill message textarea with "Testing the contact form"
      5. Click submit button
      6. Wait for success message (text contains "sent" or "success", timeout: 10s)
    Expected Result: Form submits and shows success message
    Evidence: .sisyphus/evidence/task-7-contact-form.png
  ```

  **Commit**: YES
  - Message: `fix: integration polish — responsive fixes, Mermaid verification, meta tags`
  - Pre-commit: `npx next build`

- [ ] 8. Railway Deployment Configuration

  **What to do**:
  - Create `railway.json` or `railway.toml` configuration for Railway deployment
  - Configure for Next.js standalone output: set `output: 'standalone'` in `next.config.ts`
  - Create a `Dockerfile` optimized for Railway:
    - Multi-stage build: deps → build → runtime
    - Use `node:20-alpine` as base
    - Copy standalone output + public folder + .next/static
    - Expose port 3000, set `PORT` env var
  - Ensure `RESEND_API_KEY` and `CALENDLY_URL` are documented as required Railway environment variables
  - Update `.env.example` with Railway deployment notes
  - Verify `next build` produces standalone output correctly
  - Ensure images in `public/images/` are included in the build output (they should be by default with standalone)

  **Must NOT do**:
  - Don't set up custom domain (Dan does this in Railway dashboard)
  - Don't commit API keys or secrets
  - Don't set up complex CI/CD — Railway auto-deploys from GitHub

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 3 (with Tasks 5, 6)
  - **Blocks**: Task 7
  - **Blocked By**: Task 1

  **References**:

  **External References**:
  - Railway Next.js deployment: https://docs.railway.app/guides/nextjs
  - Next.js standalone output: https://nextjs.org/docs/app/api-reference/config/next-config-js/output

  **Acceptance Criteria**:

  ```
  Scenario: Next.js standalone build succeeds
    Tool: Bash
    Steps:
      1. Verify `next.config.ts` contains `output: 'standalone'`
      2. Run `npx next build`
      3. Assert `.next/standalone` directory exists
      4. Assert `.next/standalone/server.js` exists
    Expected Result: Standalone build output produced
    Evidence: .sisyphus/evidence/task-8-standalone-build.txt

  Scenario: Dockerfile builds successfully
    Tool: Bash
    Steps:
      1. Assert `Dockerfile` exists in project root
      2. Run `docker build -t freelance-site .` (if Docker available) or verify Dockerfile syntax
      3. Assert build completes without errors
    Expected Result: Docker image builds
    Evidence: .sisyphus/evidence/task-8-docker-build.txt

  Scenario: Railway config exists
    Tool: Bash
    Steps:
      1. Assert `railway.json` or `railway.toml` exists
      2. Verify it references the Dockerfile or nixpacks
      3. Verify `.env.example` documents required env vars: RESEND_API_KEY, CALENDLY_URL
    Expected Result: Railway deployment config present and documented
    Evidence: .sisyphus/evidence/task-8-railway-config.txt
  ```

  **Commit**: YES
  - Message: `feat: add Railway deployment config with Dockerfile and standalone output`
  - Files: `Dockerfile`, `railway.json`, `next.config.ts` (updated), `.env.example` (updated)
  - Pre-commit: `npx next build`

---

## Final Verification Wave

After ALL implementation tasks complete, run Task 7 (Integration QA). This task acts as the final verification gate — all pages, all Mermaid diagrams, all responsive breakpoints, all meta tags verified via Playwright and build checks.

Present results to user for explicit approval before marking complete.

---

## Commit Strategy

| Wave | Commit | Message |
|------|--------|---------|
| 1 | 1 | `chore: initialize Next.js project with App Router, Tailwind, TypeScript` |
| 1 | 2 | `feat: add content — case studies, frontmatter, profile photo, about data` |
| 2 | 3 | `feat: add markdown pipeline with Mermaid detection, syntax highlighting, image support` |
| 2 | 4 | `feat: add layout shell, navigation, and reusable UI components` |
| 3 | 5 | `feat: add home, projects, project detail, and about pages with static generation` |
| 3 | 6 | `feat: add contact page with email form, API route, and Calendly embed` |
| 3 | 8 | `feat: add Railway deployment config with Dockerfile and standalone output` |
| 4 | 7 | `fix: integration polish — responsive fixes, Mermaid verification, meta tags` |

---

## Success Criteria

### Verification Commands
```bash
npx next build                    # Expected: zero errors, all static pages generated
curl http://localhost:3000         # Expected: 200, HTML with hero section
curl http://localhost:3000/projects # Expected: 200, HTML with project cards
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Hello"}' 
                                   # Expected: 200, {"success":true}
```

### Final Checklist
- [ ] All "Must Have" items present
- [ ] All "Must NOT Have" items absent (no theme toggle, no CMS, no animations lib, etc.)
- [ ] `next build` passes
- [ ] All 13 Mermaid diagrams render as SVGs
- [ ] Images in markdown render (or gracefully degrade)
- [ ] Mobile responsive at 375px — no horizontal page scroll
- [ ] OpenGraph tags on all pages
- [ ] Contact form functional
- [ ] Calendly embed loads
