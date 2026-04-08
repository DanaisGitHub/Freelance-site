# Draft: Projects Refresh

## Requirements (confirmed)
- Portfolio direction should position the user as a **Go backend engineer focused on AI integration and cloud deployment**.
- Go is the primary language, but the positioning should not imply Go is the only language they can use.
- The current website style is not working; desired direction is **dark primary colours with at least one bright futuristic accent** (examples given: neon green or bright yellow for lines/borders/highlights).
- Additional project content has been added in `projectsMD/`.
- The distinction between "architecture" and "projects" should eventually be unified, likely using tags instead of separate buckets.
- The contact section should remove "send a message" and keep direct contact only.
- About page dates are wrong and should later be corrected from the CV.
- **Current focus only: projects.**
- Projects-only pass should include **content + tags + UI**.
- Non-Go projects should be kept, but **de-emphasized** relative to the Go-led work.
- All 5 current files in `projectsMD/` should be included in this pass.
- Mermaid diagrams must render reliably on **all** project pages (including `ai-crm-sales-workflow-engine`).
- Code syntax highlighting must visibly work on project detail pages.

## Technical Decisions
- Planning scope is currently narrowed to the projects area only; other requested site changes are deferred.
- Current preferred direction is a unified projects experience with tags replacing the architecture-vs-project split.
- Homepage featured projects needs alignment with the projects refresh.
- Pages in scope: `/projects`, project detail pages, and homepage featured work.
- Tag direction: capability tags.
- Accent direction: neon green over the existing dark base.
- Metadata strategy: add explicit frontmatter to each markdown file.
- Automated test strategy: tests after implementation.
- Default assumption to avoid scope creep: neon-green restyling is scoped to project surfaces and project-specific presentation first, not a full-site theme overhaul.
- Default assumption for de-emphasis: keep it simple — non-Go work stays visible, is not hidden, and is de-emphasized only through curation/featured ordering rather than special visual treatment.

## Research Findings
- `projectsMD/` currently contains 5 markdown entries:
  - `01-ai-support-copilot.md`
  - `02-ai-document-processing-pipeline.md.md`
  - `03-ai-crm-sales-workflow-engine.md`
  - `CSV-Import-Data-Processing-Pipeline.md`
  - `Vimeo-Video-Platform.md`
- Content direction across these files is strongly backend / systems / cloud architecture oriented, with repeated themes around:
  - `Go` + `AWS` + `PostgreSQL` / `Redis`
  - AI-assisted workflows and LLM integrations
  - async pipelines, observability, auth, and scalable backend design
- Not every project is purely Go:
  - `CSV-Import-Data-Processing-Pipeline.md` is `C#` / `ASP.NET Core` on `Azure`
  - this supports the user's note that Go is primary, not exclusive
- A background codebase-mapping task has been launched to identify where the current projects / architecture sections are rendered and which files would be affected by a projects-only refresh.
- Codebase mapping result:
  - `app/page.tsx` renders homepage featured work.
  - `app/projects/page.tsx` currently splits content into `caseStudies` and `architectureDocs` and renders two separate sections.
  - `app/projects/[slug]/page.tsx` renders the project detail template and currently shows a type badge.
  - `lib/projects.ts` loads `projectsMD/*.md` and expects frontmatter-driven project metadata.
  - `lib/types.ts`, `components/projects/ProjectCard.tsx`, `components/projects/ProjectGrid.tsx`, and `lib/projects.test.ts` are core files for a projects-only refresh.
- Recommended safe project-only boundary:
  - IN: `projectsMD/*`, `app/projects/*`, `components/projects/*`, `lib/projects.ts`, `lib/types.ts`, `lib/projects.test.ts`, and likely `app/page.tsx` if homepage featured work needs alignment.
  - OUT unless unavoidable: `about`, `contact`, shared layout/navigation, and shared badge styling that would affect unrelated pages.
- Render investigation (`/projects/ai-crm-sales-workflow-engine`):
  - The architecture diagrams in that markdown file are fenced as plain triple backticks (no language), e.g.:
    - ```
      flowchart LR
      ...
      ```
  - Current mermaid transform depends on language classes (e.g. `language-mermaid`), so unlabeled fences are not converted into `.mermaid` containers.
  - Code blocks *do* contain highlight markup (`hljs` classes present in generated HTML for Go snippet), but visible colouring is muted because project CSS currently overrides code colours and does not style highlight token classes.

## Technical Decisions
- Mermaid reliability approach needs one explicit decision:
  1) content normalization (update markdown fences to `mermaid`),
  2) parser fallback (auto-detect unlabeled mermaid-like fences), or
  3) both (recommended for robustness).
- Syntax highlighting fix direction: preserve existing `rehype-highlight` output and add explicit `hljs` token styling in project/global prose styles.

## Open Questions
- Remaining plan note: current tests reference a stale slug (`21d-product-backend`) according to Metis; planning default is to treat this as outdated test data and replace it with the real curated featured set unless the user later says otherwise.
- User indicated: "okay lets move on" after Mermaid/syntax discussion; next priority item now needs explicit confirmation.

## Test Strategy Decision
- **Infrastructure exists**: YES (basic project test file exists, though it likely needs repair/alignment)
- **Automated tests**: YES (after implementation)
- **Framework**: Node test runner / current `lib/projects.test.ts` pattern
- **Agent-Executed QA**: ALWAYS

## Scope Boundaries
- INCLUDE: project content, project grouping/tags, and potentially project-section presentation if confirmed.
- EXCLUDE (for now): contact section changes, about-page date fixes, full-site positioning rewrite outside projects unless user expands scope.
- EXCLUDE: hero copy, services section, about page, contact page, nav/footer/global layout, and any unrelated full-site redesign.
