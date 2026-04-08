# Projects Refresh Plan

## TL;DR

> **Quick Summary**: Refresh the portfolio’s projects experience so it presents a unified, darker, more modern Go-first backend/AI/cloud narrative without spilling into unrelated pages.
>
> **Deliverables**:
> - Normalize all 5 `projectsMD/*.md` entries with explicit frontmatter and curated featured ordering
> - Replace the current architecture-vs-case-study split with a single tagged projects experience
> - Refresh project cards, project detail pages, Mermaid/project accent treatment, and homepage featured work with scoped neon-green highlights
>
> **Estimated Effort**: Medium
> **Parallel Execution**: YES - 3 waves
> **Critical Path**: T1 → T5 → T8 → T9 → Final Verification

---

## Context

### Original Request
The user changed positioning direction toward **Go backend engineering with AI integration in the cloud**, dislikes the current site style, added more project markdown files under `projectsMD/`, wants architecture and projects unified through tags, and asked to focus on the **projects area only for now**.

### Interview Summary
**Key Discussions**:
- Scope is limited to projects for this pass.
- This pass should include **content + tags + UI**.
- Non-Go work should remain visible but be **de-emphasized**, not removed.
- All 5 markdown files in `projectsMD/` should be included.
- The refresh should apply to `/projects`, project detail pages, and homepage featured work.
- Visual direction is a dark base with **neon green** accents.
- Metadata should be added explicitly as frontmatter in each project markdown file.
- Automated tests should run **after implementation**, plus agent-executed QA.

**Research Findings**:
- `app/projects/page.tsx` currently splits items into `Case Studies` and `Architecture Docs`.
- `app/projects/[slug]/page.tsx` still renders a `type` badge based on `architecture | case-study`.
- `lib/projects.ts` expects frontmatter, but the current `projectsMD/*.md` files are content-first and need metadata normalization.
- `app/page.tsx` homepage featured work depends on `getFeaturedProjects()`.
- Shared/global site sections outside projects are easy scope-creep traps and should remain untouched.

### Metis Review
**Identified Gaps** (addressed in this plan):
- Current tests reference stale featured expectations (`21d-product-backend`); plan defaults to replacing those expectations with the real curated featured set.
- Accent-color work could bleed across the full site; plan scopes the visual refresh to project surfaces, project prose, and project Mermaid rendering rather than a full-site theme rewrite.
- The new markdown files currently lack frontmatter; plan makes metadata normalization an explicit early task.
- Current tests/scripts are incomplete; plan includes test-harness repair before relying on automated verification.

---

## Work Objectives

### Core Objective
Create a unified projects experience that better communicates Go-first backend, AI-integration, and cloud-system strengths while keeping adjacent-stack work visible and preserving the existing project markdown pipeline.

### Concrete Deliverables
- Frontmatter-backed metadata for all 5 project markdown files
- Updated project schema/loader to support capability tags and Go-first curation
- Unified `/projects` index with no architecture/projects split
- Refreshed project detail presentation with scoped neon-green accent treatment
- Updated homepage featured work aligned to the refreshed project model
- Repaired automated coverage for project loading/rendering expectations

### Definition of Done
- [ ] `projectsMD/*.md` all parse with required metadata and render valid project routes
- [ ] `/projects` renders one unified tagged listing instead of two type sections
- [ ] Homepage featured work reflects the new curated featured set
- [ ] Project detail pages expose capability tags and no longer show architecture/case-study labels
- [ ] Automated tests and build checks pass

### Must Have
- A single projects taxonomy based on capability tags
- Frontmatter added to every shipped project markdown file
- Go-first emphasis without hiding adjacent-stack work
- Scoped neon-green futuristic accents within the projects experience
- Homepage featured work kept in sync with the refreshed project model

### Must NOT Have (Guardrails)
- No changes to About, Contact, nav, footer, or homepage hero/services/CTA sections
- No client-side filter UI, search UI, or new interactive taxonomy controls
- No new dependencies
- No full-site accent/theme overhaul beyond project-related surfaces
- No rewrite of long-form markdown body copy unless needed for metadata alignment or obvious consistency fixes

---

## Verification Strategy

> **ZERO HUMAN INTERVENTION** - ALL verification is agent-executed.

### Test Decision
- **Infrastructure exists**: YES (Node test file exists, but needs repair/alignment)
- **Automated tests**: Tests-after
- **Framework**: Node test runner + existing project tests pattern
- **Agent QA**: Mandatory for every task

### QA Policy
- **Frontend/UI**: Playwright navigation and DOM assertions
- **Project loader/schema**: Bash/Node commands to parse markdown, inspect slugs, and verify structured output
- **Visual detail surfaces**: Playwright assertions against rendered tags, links, headings, and Mermaid containers
- **Evidence path pattern**: `.sisyphus/evidence/task-{N}-{scenario-slug}.{ext}`

---

## Execution Strategy

### Parallel Execution Waves

```
Wave 1 (Start Immediately - foundations + content normalization):
├── T1: Define project metadata contract and curation rules [quick]
├── T2: Normalize frontmatter for AI support + AI document pipeline [quick]
├── T3: Normalize frontmatter for AI CRM + Vimeo projects [quick]
├── T4: Normalize frontmatter for CSV pipeline + filename hygiene [quick]
├── T5: Update project loader/types for capability tags + featured ordering [deep]
└── T6: Repair project test harness and metadata assertions [quick]

Wave 2 (After Wave 1 - UI refresh in parallel):
├── T7: Refresh project card/grid presentation with Go-first emphasis [visual-engineering]
├── T8: Unify /projects index into one tagged projects view [visual-engineering]
├── T9: Refresh project detail page tags and scoped accent surfaces [visual-engineering]
└── T10: Align homepage Featured Work with refreshed project model [quick]

Wave 3 (After Wave 2 - integration verification):
├── T11: Expand automated coverage for routes, featured work, and markdown rendering [unspecified-high]
└── T12: Run integration pass and fix final project-scope regressions [deep]

Wave FINAL (After ALL tasks — 4 parallel reviews):
├── F1: Plan compliance audit (oracle)
├── F2: Code quality review (unspecified-high)
├── F3: Real manual QA execution (unspecified-high)
└── F4: Scope fidelity check (deep)
```

**Critical Path**: T1 → T5 → T8 → T9 → T12 → FINAL

### Dependency Matrix

- **T1**: none → blocks T2, T3, T4, T5, T6
- **T2**: T1 → blocks T5, T6, T11
- **T3**: T1 → blocks T5, T6, T11
- **T4**: T1 → blocks T5, T6, T11
- **T5**: T1-T4 → blocks T7, T8, T9, T10, T11
- **T6**: T1-T5 → blocks T11
- **T7**: T5 → blocks T8, T10, T12
- **T8**: T5, T7 → blocks T12
- **T9**: T5 → blocks T12
- **T10**: T5, T7 → blocks T12
- **T11**: T2-T6 → blocks T12
- **T12**: T7-T11 → blocks FINAL

### Agent Dispatch Summary

- **Wave 1**: T1 `quick`, T2 `quick`, T3 `quick`, T4 `quick`, T5 `deep`, T6 `quick`
- **Wave 2**: T7 `visual-engineering`, T8 `visual-engineering`, T9 `visual-engineering`, T10 `quick`
- **Wave 3**: T11 `unspecified-high`, T12 `deep`
- **FINAL**: F1 `oracle`, F2 `unspecified-high`, F3 `unspecified-high`, F4 `deep`

---

## TODOs

- [ ] T1. Define project metadata contract and curation rules

  **What to do**:
  - Replace the old `type: 'architecture' | 'case-study'` mindset with a capability-tag model suitable for one unified projects collection.
  - Define the minimum frontmatter contract for every project file, including fields required for routing, featured selection, tag display, and Go-first emphasis.
- Lock the curation defaults used across the plan: the three featured projects should be the strongest Go + AI + cloud stories, while adjacent-stack work remains visible and simply left out of the flagship featured set.

  **Must NOT do**:
  - Do not add speculative metadata fields that are not needed by listing, detail, or featured-work surfaces.
  - Do not preserve `architecture` / `case-study` as a visible taxonomy.

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: small schema/contract task that unblocks all downstream work.
  - **Skills**: `[]`
  - **Skills Evaluated but Omitted**:
    - `writing`: unnecessary because this is schema alignment, not prose-heavy docs work.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1
  - **Blocks**: T2, T3, T4, T5, T6
  - **Blocked By**: None

  **References**:
  - `lib/types.ts:1-17` - Current project metadata shape still encodes `type` and lacks capability-tag or Go-emphasis fields.
  - `app/projects/page.tsx:12-16` - Existing index logic depends on `type` to split the collection.
  - `app/projects/[slug]/page.tsx:52-84` - Detail page header currently renders `type`, date, metrics, and tech stack from the project model.
  - `app/page.tsx:17-18,85-99` - Homepage featured work consumes the shared project model through `getFeaturedProjects()`.
  - `lib/projects.test.ts:58-66` - Current featured assertions encode stale expectations and must be realigned to the new curated metadata.

  **Acceptance Criteria**:
  - [ ] New metadata contract is explicit enough to power `/projects`, `/projects/[slug]`, and homepage featured work without relying on `type`.
  - [ ] Curated featured defaults are recorded and replace stale `21d-product-backend` expectations.

  **QA Scenarios**:
  ```
  Scenario: metadata contract supports all project surfaces
    Tool: Bash (node)
    Preconditions: T1 implementation complete
    Steps:
      1. Run a Node script that imports the project type contract and validates required keys used by the loader/list/detail/home surfaces.
      2. Assert the contract includes slug, title, description, date, featured, tech stack, and capability-tag support.
      3. Assert the contract no longer requires a visible `type` taxonomy for rendering.
    Expected Result: Script exits 0 and reports required keys present, old visible taxonomy removed.
    Failure Indicators: Missing tag field, missing featured support, or continued dependence on `type` for page rendering.
    Evidence: .sisyphus/evidence/task-T1-metadata-contract.txt

  Scenario: curated featured defaults are executable
    Tool: Bash (node)
    Preconditions: T1 implementation complete
    Steps:
      1. Run a script that prints the planned featured slugs from the metadata rules.
      2. Assert the output includes exactly three slugs and excludes `21d-product-backend`.
    Expected Result: Exactly three real slugs are emitted and the stale slug is absent.
    Failure Indicators: More/fewer than three featured items or stale slug still referenced.
    Evidence: .sisyphus/evidence/task-T1-featured-curation.txt
  ```

  **Commit**: NO

- [ ] T2. Normalize frontmatter for AI support + AI document pipeline

  **What to do**:
  - Add explicit frontmatter to `01-ai-support-copilot.md` and `02-ai-document-processing-pipeline.md.md` using the new metadata contract.
  - Curate short descriptions, routing slugs, dates, tech stack, capability tags, and featured status to match the new Go-first backend/AI/cloud story.
  - Preserve the markdown body content and diagrams unless a minimal cleanup is required for parsing consistency.

  **Must NOT do**:
  - Do not rewrite the full narrative body beyond minimal consistency edits.
  - Do not introduce tags that conflict with the agreed capability taxonomy.

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: isolated content normalization across two markdown files.
  - **Skills**: `[]`

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with T3, T4 after T1)
  - **Blocks**: T5, T6, T11
  - **Blocked By**: T1

  **References**:
  - `projectsMD/01-ai-support-copilot.md:1-226` - Current content body for the AI support copilot project.
  - `projectsMD/02-ai-document-processing-pipeline.md.md:1-246` - Current content body for the AI document-processing project.
  - `lib/types.ts:1-17` - Metadata contract to satisfy.
  - `lib/projects.ts:97-156` - Loader/featured flow that depends on complete frontmatter.

  **Acceptance Criteria**:
  - [ ] Both files contain valid frontmatter and still render markdown body content.
  - [ ] Slugs are stable, human-readable, and consistent with route generation.
  - [ ] Capability tags and featured flags support the agreed Go-first positioning.

  **QA Scenarios**:
  ```
  Scenario: both normalized files parse with required metadata
    Tool: Bash (node)
    Preconditions: T2 complete and T1 contract available
    Steps:
      1. Run a Node script using gray-matter against `projectsMD/01-ai-support-copilot.md` and `projectsMD/02-ai-document-processing-pipeline.md.md`.
      2. Assert each file exposes slug, title, description, date, featured, techStack, and capability tags.
      3. Assert the content body still starts with the expected project heading after frontmatter removal.
    Expected Result: Both files parse cleanly and required metadata exists.
    Failure Indicators: Frontmatter parse errors, missing keys, or empty content body.
    Evidence: .sisyphus/evidence/task-T2-frontmatter-parse.txt

  Scenario: normalized files remain routable through the loader
    Tool: Bash (node)
    Preconditions: T2 + T5 available in local branch
    Steps:
      1. Import the project loader and request the two expected slugs.
      2. Assert both projects are returned with non-empty title, description, and HTML content.
    Expected Result: Both slugs resolve to valid project objects.
    Failure Indicators: Null response, missing HTML, or slug mismatch.
    Evidence: .sisyphus/evidence/task-T2-loader-resolution.txt
  ```

  **Commit**: YES
  - Message: `content(projects): normalize ai project metadata`

- [ ] T3. Normalize frontmatter for AI CRM + Vimeo projects

  **What to do**:
  - Add explicit frontmatter to `03-ai-crm-sales-workflow-engine.md` and `Vimeo-Video-Platform.md`.
- Ensure the AI CRM project supports featured Go-first positioning and the Vimeo project remains visible as a non-flagship Go/cloud example.
  - Preserve the existing markdown/diagram content and keep route slugs predictable.

  **Must NOT do**:
  - Do not collapse Vimeo into the same emphasis level as the AI-first flagship projects unless the user later overrides the default.
  - Do not change Mermaid body content unless rendering requires it.

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: two-file content normalization with light curation.
  - **Skills**: `[]`

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with T2, T4 after T1)
  - **Blocks**: T5, T6, T11
  - **Blocked By**: T1

  **References**:
  - `projectsMD/03-ai-crm-sales-workflow-engine.md:1-155` - Current CRM workflow project body.
  - `projectsMD/Vimeo-Video-Platform.md:1-400` - Current Vimeo platform project body and diagram density.
  - `lib/projects.test.ts:35-49` - Existing Vimeo rendering assertions that must remain true after metadata normalization.
  - `lib/projects.ts:76-89` - Markdown pipeline for preserving Mermaid/table output.

  **Acceptance Criteria**:
  - [ ] Both files parse with complete frontmatter.
  - [ ] Vimeo remains included but not elevated above the AI-first featured set.
  - [ ] Existing markdown rendering characteristics remain testable.

  **QA Scenarios**:
  ```
  Scenario: CRM and Vimeo metadata parse cleanly
    Tool: Bash (node)
    Preconditions: T3 complete
    Steps:
      1. Parse both files with gray-matter.
      2. Assert required keys exist and slugs equal `ai-crm-sales-workflow-engine` and `vimeo-video-platform`.
      3. Assert Vimeo is not marked as a higher-priority featured item than the AI-first flagship set.
    Expected Result: Metadata is complete and curation rules are respected.
    Failure Indicators: Missing keys, unstable slug, or incorrect featured priority.
    Evidence: .sisyphus/evidence/task-T3-frontmatter-parse.txt

  Scenario: Vimeo markdown features still survive parsing
    Tool: Bash (node)
    Preconditions: T3 + T5 available
    Steps:
      1. Load `vimeo-video-platform` through the project loader.
      2. Count mermaid container output and assert the rendered HTML still includes multiple Mermaid blocks.
    Expected Result: Vimeo project resolves and Mermaid HTML remains present.
    Failure Indicators: Missing loader output or Mermaid containers stripped.
    Evidence: .sisyphus/evidence/task-T3-vimeo-rendering.txt
  ```

  **Commit**: YES
  - Message: `content(projects): normalize crm and vimeo metadata`

- [ ] T4. Normalize frontmatter for CSV pipeline + filename hygiene

  **What to do**:
  - Rename `02-ai-document-processing-pipeline.md.md` to a clean single-extension filename if the implementation path requires filename hygiene; keep slug stability independent from filename.
- Add/normalize frontmatter for `CSV-Import-Data-Processing-Pipeline.md` with explicit adjacent-stack metadata so it stays visible without needing special treatment.
  - Ensure the non-Go project is curated as valid work, not hidden work.

  **Must NOT do**:
  - Do not hide the CSV project.
  - Do not make filename choice part of route identity.

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: isolated markdown/file-hygiene work with low code complexity.
  - **Skills**: `[]`

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with T2, T3 after T1)
  - **Blocks**: T5, T6, T11
  - **Blocked By**: T1

  **References**:
  - `projectsMD/CSV-Import-Data-Processing-Pipeline.md:1-400` - Current adjacent-stack project content.
  - `lib/projects.ts:91-95` - File discovery logic that depends on `.md` naming.
  - `lib/projects.test.ts:10-24,58-66` - Existing file-count and featured expectations affected by rename/curation.

  **Acceptance Criteria**:
  - [ ] CSV project has complete frontmatter and remains publicly available.
  - [ ] Any filename cleanup preserves project discovery and stable slug behavior.
  - [ ] De-emphasis is achieved through metadata/ordering, not removal.

  **QA Scenarios**:
  ```
  Scenario: CSV project remains discoverable after metadata and filename hygiene
    Tool: Bash (node)
    Preconditions: T4 complete
    Steps:
      1. Run the project file discovery function.
      2. Assert it returns 5 markdown files and includes the cleaned CSV/AI pipeline filenames expected by the implementation.
      3. Resolve the CSV project by slug through the loader.
    Expected Result: File discovery stays at 5 and CSV slug resolves.
    Failure Indicators: File count changes unexpectedly or CSV project becomes unreachable.
    Evidence: .sisyphus/evidence/task-T4-discovery.txt

  Scenario: adjacent-stack project is visible but not featured
    Tool: Bash (node)
    Preconditions: T4 + T5 available
    Steps:
      1. Load all projects and featured projects.
      2. Assert `csv-import-data-processing-pipeline` exists in all projects but is absent from the featured subset.
    Expected Result: CSV project is published and de-emphasized via curation.
    Failure Indicators: CSV project missing entirely or included in the flagship featured set.
    Evidence: .sisyphus/evidence/task-T4-curation.txt
  ```

  **Commit**: YES
  - Message: `content(projects): normalize adjacent stack project metadata`

- [ ] T5. Update project loader/types for capability tags and featured ordering

  **What to do**:
  - Update the shared project type/loader path so it consumes the normalized frontmatter contract.
  - Replace old type-based assumptions with capability-tag support and a stable featured-ordering rule for homepage curation.
  - Keep markdown-to-HTML behavior for Mermaid and table handling intact while making route generation deterministic for all 5 projects.

  **Must NOT do**:
  - Do not break Mermaid or table wrapper behavior while changing metadata handling.
  - Do not introduce a second source of truth outside markdown frontmatter for core project metadata.

  **Recommended Agent Profile**:
  - **Category**: `deep`
    - Reason: shared loader/schema work affects routes, featured work, and all project surfaces.
  - **Skills**: `[]`

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Wave 1 critical path
  - **Blocks**: T6, T7, T8, T9, T10, T11
  - **Blocked By**: T1, T2, T3, T4

  **References**:
  - `lib/projects.ts:91-157` - Current file discovery, slug resolution, and featured filtering logic.
  - `lib/types.ts:1-17` - Existing project contract needing replacement of visible `type` taxonomy.
  - `app/projects/page.tsx:12-16` - Index currently depends on `type` split.
  - `app/page.tsx:17-18` - Homepage featured work depends on loader curation.
  - `app/projects/[slug]/page.tsx:8-16` - Static params and metadata depend on valid slugs/descriptions.

  **Acceptance Criteria**:
  - [ ] `getAllProjects`, `getProjectBySlug`, `getProjectSlugs`, and `getFeaturedProjects` work against the new metadata shape.
  - [ ] All 5 slugs resolve deterministically.
  - [ ] Feature curation supports exactly the intended flagship set.
  - [ ] Mermaid/table rendering behavior remains intact.

  **QA Scenarios**:
  ```
  Scenario: project loader resolves all 5 slugs and featured set
    Tool: Bash (node)
    Preconditions: T5 complete
    Steps:
      1. Run a Node script importing `getAllProjects`, `getProjectSlugs`, and `getFeaturedProjects`.
      2. Assert `getProjectSlugs()` returns 5 unique slugs.
      3. Assert `getFeaturedProjects()` returns exactly 3 curated slugs: `ai-support-copilot`, `ai-document-processing-pipeline`, and `ai-crm-sales-workflow-engine`.
    Expected Result: Loader output is complete, unique, and curated correctly.
    Failure Indicators: Missing slugs, duplicate slugs, or wrong featured set.
    Evidence: .sisyphus/evidence/task-T5-loader-summary.txt

  Scenario: markdown transforms still preserve Mermaid and tables
    Tool: Bash (node)
    Preconditions: T5 complete
    Steps:
      1. Resolve `csv-import-data-processing-pipeline` and `vimeo-video-platform` through the loader.
      2. Assert CSV HTML contains `overflow-x-auto` and Vimeo HTML contains `<div class="mermaid">`.
    Expected Result: Existing markdown transformation behaviors survive loader changes.
    Failure Indicators: Missing table wrapper or Mermaid output.
    Evidence: .sisyphus/evidence/task-T5-markdown-transform.txt
  ```

  **Commit**: YES
  - Message: `refactor(projects): adopt capability tag metadata model`

- [ ] T6. Repair project test harness and metadata assertions

  **What to do**:
  - Repair the existing project test entry point so it can execute reliably in the current repo.
  - Replace stale expectations with assertions grounded in the normalized 5-project dataset and new featured set.
  - Add explicit test coverage for metadata presence, slug discovery, and existing markdown rendering behaviors.

  **Must NOT do**:
  - Do not leave the stale `21d-product-backend` assertion behind.
  - Do not add broad app-level tests outside the projects scope.

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: bounded test-harness repair and targeted assertions.
  - **Skills**: `[]`

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Wave 1 late
  - **Blocks**: T11
  - **Blocked By**: T1, T5

  **References**:
  - `lib/projects.test.ts:1-66` - Existing project tests, including stale featured assertion.
  - `package.json:5-10` - Current scripts section missing a test script.
  - `lib/projects.ts:97-156` - Functions under test.

  **Acceptance Criteria**:
  - [ ] Project tests run from a documented command.
  - [ ] Metadata, slug, featured, Mermaid, and table-wrapper assertions all target the real normalized dataset.
  - [ ] No stale slug or broken import assumptions remain.

  **QA Scenarios**:
  ```
  Scenario: project tests execute successfully from the repo root
    Tool: Bash
    Preconditions: T6 complete
    Steps:
      1. Run the project test command from `package.json` or the documented node test entry.
      2. Capture stdout/stderr.
      3. Assert exit code 0 and all listed project tests pass.
    Expected Result: Tests execute cleanly with a passing summary.
    Failure Indicators: Module resolution errors, missing script, or failing assertions.
    Evidence: .sisyphus/evidence/task-T6-test-command.txt

  Scenario: stale featured slug removed from automated expectations
    Tool: Bash (node)
    Preconditions: T6 complete
    Steps:
      1. Search the test file content for `21d-product-backend`.
      2. Assert zero matches.
    Expected Result: No stale featured slug remains in tests.
    Failure Indicators: Any remaining reference to the stale slug.
    Evidence: .sisyphus/evidence/task-T6-stale-slug.txt
  ```

  **Commit**: YES
  - Message: `test(projects): repair project loader coverage`

- [ ] T7. Refresh project card/grid presentation with Go-first emphasis

  **What to do**:
  - Update the project card presentation so it highlights capability tags and curated Go-first positioning instead of the old architecture/case-study badge.
- Keep adjacent-stack work visible without adding bespoke secondary styling; the simpler route is to let featured curation do the de-emphasis.
  - Adjust grid/card styling using project-local patterns rather than changing shared badge behavior globally unless absolutely necessary.

  **Must NOT do**:
  - Do not modify shared badge styling in a way that unintentionally restyles About or unrelated pages.
  - Do not add filter controls or interaction-heavy project browsing UI.

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: card hierarchy, emphasis, and accent treatment are the core of this task.
  - **Skills**: `[]`

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2
  - **Blocks**: T8, T10, T12
  - **Blocked By**: T5

  **References**:
  - `components/projects/ProjectCard.tsx:5-52` - Existing card structure, type badge, metrics, and CTA.
  - `components/projects/ProjectGrid.tsx:4-10` - Existing grid wrapper that should remain simple/responsive.
  - `components/ui/TechBadge.tsx:1-8` - Shared badge component; avoid global side effects unless absolutely necessary.
  - `app/page.tsx:85-99` - Homepage featured-work section consumes `ProjectGrid` styling.

  **Acceptance Criteria**:
  - [ ] Cards no longer display architecture/case-study labels.
  - [ ] Cards surface capability tags clearly and stay consistent with the curated featured ordering.
  - [ ] Adjacent-stack work remains visible in the same unified system.

  **QA Scenarios**:
  ```
  Scenario: project cards show tags instead of old type badge
    Tool: Playwright
    Preconditions: T7 complete and app running locally
    Steps:
      1. Open `/projects`.
      2. Locate the first project card via `main a[href^="/projects/"]`.
      3. Assert card text does not contain `Architecture` or `Case Study`.
      4. Assert the card shows at least one capability tag such as `Go`, `AI Integration`, or `Cloud`.
    Expected Result: Cards render tag-based metadata and old type labels are absent.
    Failure Indicators: Old type badge still visible or no tags shown.
    Evidence: .sisyphus/evidence/task-T7-card-tags.png

  Scenario: adjacent-stack card remains visible without special-case styling
    Tool: Playwright
    Preconditions: T7 complete and app running locally
    Steps:
      1. Open `/projects`.
      2. Locate the card linking to `/projects/csv-import-data-processing-pipeline`.
      3. Assert it exists in the grid.
      4. Assert the first featured/lead card is not the CSV project and the CSV card still uses the same base card system as the rest of the list.
    Expected Result: CSV project is present, routable, and simply not promoted into the flagship featured set.
    Failure Indicators: CSV project missing or accidentally promoted as flagship featured work.
    Evidence: .sisyphus/evidence/task-T7-adjacent-stack.png
  ```

  **Commit**: YES
  - Message: `feat(projects): refresh project cards and grid`

- [ ] T8. Unify `/projects` index into one tagged projects view

  **What to do**:
  - Remove the current two-section `Case Studies` / `Architecture Docs` split.
  - Replace it with one projects index that communicates the Go-first backend/AI/cloud focus through copy, ordering, and tag display.
  - Keep the layout efficient and readable without adding filters/search.

  **Must NOT do**:
  - Do not add multi-section type grouping.
  - Do not alter unrelated homepage or global layout structure.

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: this is a page-level information architecture and presentation refresh.
  - **Skills**: `[]`

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2
  - **Blocks**: T12
  - **Blocked By**: T5, T7

  **References**:
  - `app/projects/page.tsx:6-47` - Current metadata/copy and two-section split to replace.
  - `components/projects/ProjectGrid.tsx:4-10` - Existing listing container for the unified view.
  - `components/ui/SectionHeading.tsx:1-7` - Existing section-heading pattern.

  **Acceptance Criteria**:
  - [ ] `/projects` renders a single unified listing.
  - [ ] Page copy aligns with the Go-first backend + AI/cloud positioning.
  - [ ] No architecture/case-study section headings remain.

  **QA Scenarios**:
  ```
  Scenario: /projects renders a single unified projects section
    Tool: Playwright
    Preconditions: T8 complete and app running locally
    Steps:
      1. Open `/projects`.
      2. Assert there is one main listing area containing 5 project links.
      3. Assert the page does not contain the text `Case Studies` or `Architecture Docs`.
    Expected Result: One tagged project index is visible with all 5 projects.
    Failure Indicators: Two-section split remains or project count is incorrect.
    Evidence: .sisyphus/evidence/task-T8-projects-index.png

  Scenario: projects intro copy reflects the new positioning
    Tool: Playwright
    Preconditions: T8 complete and app running locally
    Steps:
      1. Open `/projects`.
      2. Read the intro paragraph beneath the `Projects` heading.
      3. Assert it includes Go/backend/AI/cloud-oriented language and does not describe the page as architecture docs vs case studies.
    Expected Result: Intro copy reflects the refreshed positioning.
    Failure Indicators: Old wording remains or new positioning is absent.
    Evidence: .sisyphus/evidence/task-T8-projects-copy.txt
  ```

  **Commit**: YES
  - Message: `feat(projects): unify projects index`

- [ ] T9. Refresh project detail page tags and scoped accent surfaces

  **What to do**:
  - Replace the old type badge on project detail pages with capability-tag-led metadata.
  - Introduce scoped neon-green accents across project detail surfaces that matter: metrics chips, links, project-local prose accents, and Mermaid rendering.
  - Preserve existing markdown rendering, hero image support, and project route behavior.

  **Must NOT do**:
  - Do not perform a full-site accent replacement.
  - Do not break project detail metadata generation or markdown rendering.

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: page-level styling hierarchy plus Mermaid/project prose integration.
  - **Skills**: `[]`

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2
  - **Blocks**: T12
  - **Blocked By**: T5

  **References**:
  - `app/projects/[slug]/page.tsx:8-125` - Detail-page metadata, type badge, metrics, tech stack, article, and footer CTA.
  - `components/MermaidRenderer.tsx:10-25` - Mermaid theme variables currently using blue-heavy defaults.
  - `app/globals.css:24-95` - Project prose, blockquote, and Mermaid container styling using existing accent colors.

  **Acceptance Criteria**:
  - [ ] Detail pages no longer show architecture/case-study labels.
  - [ ] Capability tags are visible on detail pages.
  - [ ] Project detail accent treatment reads neon-green while staying scoped to project-related surfaces.
  - [ ] Mermaid and table/prose rendering still work.

  **QA Scenarios**:
  ```
  Scenario: project detail page renders tags and green-accent project surfaces
    Tool: Playwright
    Preconditions: T9 complete and app running locally
    Steps:
      1. Open `/projects/ai-support-copilot`.
      2. Assert the header does not contain `Architecture` or `Case Study`.
      3. Assert capability tags are visible near the title/metadata area.
      4. Assert at least one accent element (metric chip or link) has neon-green-leaning computed styling rather than the prior blue accent.
    Expected Result: Detail page uses tag-based metadata and green-accent project surfaces.
    Failure Indicators: Old type badge remains, tags missing, or accent surfaces still blue.
    Evidence: .sisyphus/evidence/task-T9-detail-header.png

  Scenario: Mermaid/project prose rendering still works after accent refresh
    Tool: Playwright
    Preconditions: T9 complete and app running locally
    Steps:
      1. Open `/projects/vimeo-video-platform`.
      2. Assert at least one `.mermaid svg` element renders.
      3. Assert prose blockquotes/links/code styling render without broken contrast or missing containers.
    Expected Result: Mermaid and prose remain functional after scoped accent changes.
    Failure Indicators: Mermaid missing, broken contrast, or prose styling regression.
    Evidence: .sisyphus/evidence/task-T9-mermaid-prose.png
  ```

  **Commit**: YES
  - Message: `feat(projects): refresh project detail styling`

- [ ] T10. Align homepage Featured Work with refreshed project model

  **What to do**:
  - Update only the homepage featured-work section to use the refreshed card/tag presentation and curated featured ordering.
  - Keep the rest of the homepage untouched.
  - Ensure the section still links cleanly into the unified `/projects` experience.

  **Must NOT do**:
  - Do not change homepage hero, services, about, or CTA sections.
  - Do not broaden the neon-green accent across unrelated homepage blocks.

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: tightly scoped homepage alignment task with limited file surface.
  - **Skills**: `[]`

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2
  - **Blocks**: T12
  - **Blocked By**: T5, T7

  **References**:
  - `app/page.tsx:17-18,85-99` - Featured-work data dependency and section markup.
  - `components/projects/ProjectGrid.tsx:4-10` - Shared project-grid presentation.
  - `components/projects/ProjectCard.tsx:5-52` - Shared card rendering used on homepage.

  **Acceptance Criteria**:
  - [ ] Homepage featured work shows the curated flagship set.
  - [ ] Section appearance matches the refreshed project card system.
  - [ ] No unrelated homepage sections change.

  **QA Scenarios**:
  ```
  Scenario: homepage featured section shows curated flagship projects
    Tool: Playwright
    Preconditions: T10 complete and app running locally
    Steps:
      1. Open `/`.
      2. Scroll to the `Featured Work` section.
      3. Assert exactly 3 project links appear there.
      4. Assert the visible slugs/titles correspond to the curated flagship set and exclude the CSV project.
    Expected Result: Homepage highlights only the intended flagship projects.
    Failure Indicators: Wrong project count, stale slug, or adjacent-stack project incorrectly featured.
    Evidence: .sisyphus/evidence/task-T10-featured-work.png

  Scenario: homepage changes are limited to Featured Work
    Tool: Playwright
    Preconditions: T10 complete and app running locally
    Steps:
      1. Open `/`.
      2. Capture hero, services, and featured-work sections.
      3. Assert visual/tag changes appear in Featured Work while hero/services copy remains unchanged.
    Expected Result: Only the featured-work section reflects the projects refresh.
    Failure Indicators: Hero/services/about/CTA content or styling changed unintentionally.
    Evidence: .sisyphus/evidence/task-T10-scope-check.png
  ```

  **Commit**: YES
  - Message: `feat(projects): align homepage featured work`

- [ ] T11. Expand automated coverage for routes, featured work, and markdown rendering

  **What to do**:
  - Extend automated coverage so it verifies the normalized project set end-to-end: slugs, featured curation, route lookup, and markdown transforms.
  - Preserve or improve the existing Mermaid/table assertions.
  - Add assertions that enforce the new single-taxonomy model and curated featured set.

  **Must NOT do**:
  - Do not add broad browser test suites outside project scope unless needed for smoke coverage.
  - Do not weaken existing markdown-rendering checks.

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`
    - Reason: this is broader verification stitching across loader logic, routes, and rendered content.
  - **Skills**: `[]`

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 3
  - **Blocks**: T12
  - **Blocked By**: T2, T3, T4, T5, T6

  **References**:
  - `lib/projects.test.ts:10-66` - Existing baseline assertions to retain and expand.
  - `lib/projects.ts:97-156` - Loader functions that should be covered directly.
  - `app/projects/[slug]/page.tsx:8-31` - Route param + metadata generation depending on slugs/descriptions.
  - `app/page.tsx:85-99` - Featured-work data dependency to validate from the loader side.

  **Acceptance Criteria**:
  - [ ] Automated coverage asserts all 5 slugs, 3 featured items, and key markdown transforms.
  - [ ] Tests enforce the absence of stale featured slug expectations.
  - [ ] Coverage reflects the unified tag-based project system.

  **QA Scenarios**:
  ```
  Scenario: automated coverage validates the normalized project dataset
    Tool: Bash
    Preconditions: T11 complete
    Steps:
      1. Run `node --test lib/projects.test.ts`.
      2. Capture output summary.
      3. Assert tests cover slug count, featured count, and markdown-rendering behaviors.
    Expected Result: Test run passes and confirms the normalized dataset.
    Failure Indicators: Missing assertions, failing tests, or stale expectations.
    Evidence: .sisyphus/evidence/task-T11-node-tests.txt

  Scenario: route generation inputs remain valid
    Tool: Bash (node)
    Preconditions: T11 complete
    Steps:
      1. Import `getProjectSlugs()`.
      2. Assert the returned array exactly matches the expected 5 normalized slugs.
      3. Assert all values are unique strings.
    Expected Result: Static route generation inputs are valid and complete.
    Failure Indicators: Missing, duplicate, or malformed slugs.
    Evidence: .sisyphus/evidence/task-T11-route-slugs.txt
  ```

  **Commit**: YES
  - Message: `test(projects): expand route and rendering coverage`

- [ ] T12. Run integration pass and fix final project-scope regressions

  **What to do**:
  - Run the integrated project area end to end after content, loader, and UI updates land.
  - Fix only regressions inside the approved project scope.
  - Verify no contamination into About, Contact, global navigation, or unrelated homepage sections.

  **Must NOT do**:
  - Do not use this task as a catch-all for unrelated redesign requests.
  - Do not reopen schema/content decisions already settled in earlier tasks unless tests prove a blocker.

  **Recommended Agent Profile**:
  - **Category**: `deep`
    - Reason: integration pass needs careful, cross-file reasoning while respecting scope boundaries.
  - **Skills**: `[]`

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Wave 3 final
  - **Blocks**: FINAL
  - **Blocked By**: T7, T8, T9, T10, T11

  **References**:
  - `app/projects/page.tsx:11-50` - Unified index target.
  - `app/projects/[slug]/page.tsx:34-125` - Detail page target.
  - `app/page.tsx:85-99` - Homepage featured-work target.
  - `lib/projects.ts:97-156` - Loader integration target.
  - `app/globals.css:24-95` and `components/MermaidRenderer.tsx:10-25` - Project-local accent/prose rendering surfaces.

  **Acceptance Criteria**:
  - [ ] Build, lint, and project tests all pass together.
  - [ ] `/`, `/projects`, and all 5 project detail routes work together.
  - [ ] No out-of-scope page or section was modified.

  **QA Scenarios**:
  ```
  Scenario: integrated project experience works across home, index, and detail routes
    Tool: Playwright
    Preconditions: T12 complete and app running locally
    Steps:
      1. Open `/` and verify the Featured Work section renders 3 curated projects.
      2. Navigate to `/projects` via the featured section CTA.
      3. Open `/projects/ai-support-copilot`, `/projects/ai-document-processing-pipeline`, `/projects/ai-crm-sales-workflow-engine`, `/projects/vimeo-video-platform`, and `/projects/csv-import-data-processing-pipeline`.
      4. Assert each page returns a visible `h1` and rendered content body.
    Expected Result: All key project routes load and connect correctly.
    Failure Indicators: 404s, missing headings, or missing rendered content.
    Evidence: .sisyphus/evidence/task-T12-route-walkthrough.png

  Scenario: out-of-scope surfaces remain untouched
    Tool: Playwright
    Preconditions: T12 complete and app running locally
    Steps:
      1. Open `/` and inspect hero/services sections.
      2. Open `/about` and `/contact`.
      3. Assert those pages/sections do not display the new projects-specific tag treatment or changed copy unexpectedly.
    Expected Result: Project refresh remains contained to the agreed surfaces.
    Failure Indicators: Unexpected styling/copy changes outside project scope.
    Evidence: .sisyphus/evidence/task-T12-scope-guard.png
  ```

  **Commit**: YES
  - Message: `fix(projects): resolve integration regressions`

---

## Final Verification Wave

- [ ] F1. **Plan Compliance Audit** — `oracle`
  - Verify every in-scope deliverable exists and every out-of-scope page remains unchanged.
  - Confirm evidence files exist for all task scenarios.
  - Output: `Must Have [N/N] | Must NOT Have [N/N] | VERDICT`

- [ ] F2. **Code Quality Review** — `unspecified-high`
  - Run build/tests/lint and inspect changed files for slop, dead code, generic naming, and unfinished logic.
  - Output: `Build [PASS/FAIL] | Lint [PASS/FAIL] | Tests [PASS/FAIL] | VERDICT`

- [ ] F3. **Real Manual QA** — `unspecified-high`
  - Execute all UI and loader QA scenarios with evidence capture under `.sisyphus/evidence/final-qa/`.
  - Output: `Scenarios [N/N] | Integration [PASS/FAIL] | VERDICT`

- [ ] F4. **Scope Fidelity Check** — `deep`
  - Compare final diff against this plan and confirm no contamination into About/Contact/global layout work.
  - Output: `Tasks [N/N compliant] | Contamination [CLEAN/N issues] | VERDICT`

---

## Commit Strategy

- `content(projects): normalize markdown metadata and featured ordering`
- `refactor(projects): replace type split with capability-tag model`
- `test(projects): repair project loader coverage and route assertions`
- `feat(projects): refresh project cards, detail pages, and featured work styling`
- `fix(projects): resolve final integration regressions`

---

## Success Criteria

### Verification Commands
```bash
npm run build
npm run lint
node --test lib/projects.test.ts
```

### Final Checklist
- [ ] All 5 project markdown files load successfully with explicit metadata
- [ ] `/projects` is unified and capability-tag based
- [ ] Homepage featured work reflects curated Go-first positioning
- [ ] Project detail pages show capability tags and scoped neon-green visual accents
- [ ] Build, lint, and project tests pass
