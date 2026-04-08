# Mermaid Rendering + Syntax Highlight Reliability (Projects)

## TL;DR

> **Quick Summary**: Fix project-page rendering gaps by combining content normalization and parser hardening for Mermaid blocks, then add explicit `hljs` token styling so code highlighting is visibly applied.
>
> **Deliverables**:
> - Reliable Mermaid rendering on all project detail pages (including `ai-crm-sales-workflow-engine`)
> - Visible syntax token highlighting for fenced code blocks
> - Regression tests for Mermaid conversion + featured project slugs
>
> **Estimated Effort**: Short
> **Parallel Execution**: YES - 2 waves + final verification wave
> **Critical Path**: T2 → T4 → T6 → F1-F4

---

## Context

### Original Request
User reported that Mermaid does not render on every project (explicitly `http://localhost:3000/projects/ai-crm-sales-workflow-engine`) and code syntax is not visually highlighted.

### Interview Summary
**Key Discussions**:
- Root cause found: some diagram fences are unlabeled plain code fences (no language), so current Mermaid transform skips them.
- Root cause found: highlighted HTML classes (`hljs`) are present, but token-level color rules are not visibly applied.
- User selected **Both (Recommended)**: content normalization + parser fallback + highlight styling.

**Research Findings**:
- `projectsMD/03-ai-crm-sales-workflow-engine.md` has unlabeled diagram fences at lines 39 and 77.
- Generated HTML for these blocks remains `<pre><code>flowchart ...</code></pre>` (not converted to `<div class="mermaid">`).
- Go code block does include `hljs language-go` markup, confirming parser output exists and CSS is the missing visual layer.

### Metis Review
**Identified Gaps (addressed in this plan)**:
- Add explicit acceptance criteria for CRM mermaid block count + visual render verification.
- Protect against fallback false positives by matching mermaid keywords at start-of-block after trim.
- Preserve existing mermaid counts for other projects (regression guard).
- Address stale projects tests (featured slug assertions and p95 token assertion drift) in-scope so validation is trustworthy.

---

## Work Objectives

### Core Objective
Make project markdown rendering deterministic and visually correct: Mermaid diagrams should render regardless of missing fence labels (within guarded heuristics), and syntax highlighting should display distinct token colors.

### Concrete Deliverables
- Hardened Mermaid conversion in `lib/projects.ts`.
- Normalized CRM diagram fences in `projectsMD/03-ai-crm-sales-workflow-engine.md`.
- `hljs` token styles added in `app/globals.css`.
- Updated project rendering tests in `lib/projects.test.ts`.

### Definition of Done
- [ ] `npx tsx --test lib/projects.test.ts` passes with updated expectations.
- [ ] `npm run build` passes.
- [ ] `/projects/ai-crm-sales-workflow-engine` shows rendered Mermaid SVGs (not plain flowchart text blocks).
- [ ] `/projects/ai-crm-sales-workflow-engine` Go snippet shows token color variance (keywords/strings/comments not monochrome).

### Must Have
- Mermaid blocks render for all existing project files.
- CRM page mermaid diagrams render for both architecture and main-flow blocks.
- Highlight tokens visibly styled without breaking inline code styling.
- Existing mermaid counts for CSV/Vimeo remain unchanged unless intentionally updated with evidence.

### Must NOT Have (Guardrails)
- Do not broaden scope beyond projects pipeline (`projectsMD`, parser, project-page prose styles, related tests).
- Do not introduce full-site redesign or unrelated content rewrites.
- Do not use loose fallback that converts arbitrary code blocks into Mermaid.
- Do not require human-only validation; all acceptance criteria must be agent-executable.

---

## Verification Strategy (MANDATORY)

> **ZERO HUMAN INTERVENTION** - all verification is command/tool executable.

### Test Decision
- **Infrastructure exists**: YES (`lib/projects.test.ts` + build workflow)
- **Automated tests**: YES (tests-after)
- **Framework**: `node:test` executed via `tsx` (`npx tsx --test lib/projects.test.ts`)
- **Agent-Executed QA**: YES (CLI validation + browser verification)

### QA Policy
- Parser and markdown changes verified by targeted automated tests.
- Build/type safety verified with `npm run build`.
- Browser-level behavior verified against local `/projects/[slug]` pages with screenshot evidence.

Evidence directory target: `.sisyphus/evidence/task-{N}-{scenario-slug}.{ext}`

---

## Execution Strategy

### Parallel Execution Waves

Wave 1 (Start Immediately - high-parallel edits):
- T1 Markdown fence normalization in CRM project file
- T2 Mermaid parser fallback heuristics + safe keyword detection
- T3 Syntax highlighting visual token styles (`hljs`) in prose CSS
- T4 Test suite updates for mermaid counts, fallback coverage, and current featured slugs
- T5 Mermaid renderer regression guard (ensure client render runs after `.mermaid` exists and remains stable)

Wave 2 (After Wave 1 - integration + validation):
- T6 Automated verification run (`tsx` tests + `next build`) and failure triage
- T7 Browser QA run for CRM + one control page (e.g. Vimeo) with evidence capture
- T8 Regression sweep across all project slugs for mermaid container presence and non-regression summary

Wave FINAL (After ALL tasks — 4 parallel reviews, then user okay):
- F1 Plan compliance audit
- F2 Code quality review
- F3 Real manual QA execution
- F4 Scope fidelity check

Critical Path: T2 → T4 → T6 → F1-F4
Parallel Speedup: ~55% vs strict sequential execution
Max Concurrent: 5 (Wave 1)

### Dependency Matrix

- **T1**: Blocked By: None | Blocks: T8
- **T2**: Blocked By: None | Blocks: T4, T8
- **T3**: Blocked By: None | Blocks: T7
- **T4**: Blocked By: T2 | Blocks: T6
- **T5**: Blocked By: None | Blocks: T7
- **T6**: Blocked By: T2, T3, T4 | Blocks: F1-F4
- **T7**: Blocked By: T3, T5 | Blocks: F3
- **T8**: Blocked By: T1, T2 | Blocks: F1, F4
- **F1**: Blocked By: T6, T8
- **F2**: Blocked By: T6
- **F3**: Blocked By: T6, T7
- **F4**: Blocked By: T6, T8

### Agent Dispatch Summary

- **Wave 1 (5 tasks)**: T1 `quick`, T2 `unspecified-high`, T3 `visual-engineering`, T4 `quick`, T5 `quick`
- **Wave 2 (3 tasks)**: T6 `unspecified-high`, T7 `unspecified-high` (+ `playwright`), T8 `deep`
- **FINAL (4 tasks)**: F1 `oracle`, F2 `unspecified-high`, F3 `unspecified-high`, F4 `deep`

---

## TODOs

- [ ] 1. Normalize CRM Mermaid Fence Labels

  **What to do**:
  - Update `projectsMD/03-ai-crm-sales-workflow-engine.md` so both diagram-open fences use explicit ` ```mermaid ` labels (the two currently unlabeled flowchart blocks).
  - Preserve diagram bodies and surrounding prose exactly; only fix fence language labels and required spacing.

  **Must NOT do**:
  - Do not rewrite project narrative, metrics, or Go code example.
  - Do not alter other markdown files in this task.

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: single-file, deterministic content normalization.
  - **Skills**: `[]`
    - No additional skill needed for simple markdown normalization.
  - **Skills Evaluated but Omitted**:
    - `playwright`: not needed for content-edit task.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with T2, T3, T4, T5)
  - **Blocks**: T8
  - **Blocked By**: None

  **References**:
  - `projectsMD/03-ai-crm-sales-workflow-engine.md:39-60` - First unlabeled flowchart fence currently not converted to Mermaid.
  - `projectsMD/03-ai-crm-sales-workflow-engine.md:77-86` - Second unlabeled flowchart fence currently not converted.
  - `lib/projects.ts:23-55` - Mermaid conversion relies on language classification.

  **Acceptance Criteria**:
  - [ ] `grep -n '^```mermaid$' projectsMD/03-ai-crm-sales-workflow-engine.md` returns exactly 2 opening Mermaid fences.
  - [ ] `npx tsx -e "import { getProjectBySlug } from './lib/projects.ts'; (async()=>{const p=await getProjectBySlug('ai-crm-sales-workflow-engine'); console.log((p?.content.match(/<div class=\\\"mermaid\\\">/g)||[]).length);})();"` returns `2`.

  **QA Scenarios**:
  ```
  Scenario: CRM diagrams render after fence normalization
    Tool: Bash (tsx)
    Preconditions: Markdown file saved with explicit mermaid fence labels
    Steps:
      1. Run getProjectBySlug('ai-crm-sales-workflow-engine') via npx tsx.
      2. Count <div class="mermaid"> matches in generated HTML.
      3. Assert exact count equals 2.
    Expected Result: Output count is exactly 2.
    Failure Indicators: Count is 0 or 1; output still includes raw <pre><code>flowchart.
    Evidence: .sisyphus/evidence/task-1-crm-mermaid-count.txt

  Scenario: Non-mermaid Go block remains code block
    Tool: Bash (tsx)
    Preconditions: Same generated HTML as above
    Steps:
      1. Check generated HTML for `<code class="hljs language-go">`.
      2. Assert presence is true.
    Expected Result: Go code block remains syntax-highlightable code, not mermaid.
    Failure Indicators: Go block missing or converted to `.mermaid`.
    Evidence: .sisyphus/evidence/task-1-go-block-preserved.txt
  ```

  **Commit**: YES (groups with T2)
  - Message: `fix(projects): normalize crm mermaid fences`
  - Files: `projectsMD/03-ai-crm-sales-workflow-engine.md`
  - Pre-commit: `npm run build`

- [ ] 2. Harden Mermaid Parser Fallback for Unlabeled Blocks

  **What to do**:
  - Extend `rehypeMermaid()` in `lib/projects.ts` to support unlabeled mermaid-like fences by guarded first-line detection (`flowchart`, `graph`, `sequenceDiagram`, `classDiagram`, `stateDiagram`, `erDiagram`, `gantt`, `pie`).
  - Keep existing language-class path (`language-mermaid`, `language-flowchart`, etc.) intact.
  - Ensure extracted text is robust even when code children contain nested nodes.

  **Must NOT do**:
  - Do not convert arbitrary code blocks based on loose substring checks.
  - Do not reorder markdown pipeline plugins unless strictly necessary.

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`
    - Reason: parser logic with regression risk and AST edge cases.
  - **Skills**: `[]`
    - No additional skill required.
  - **Skills Evaluated but Omitted**:
    - `playwright`: parser behavior verified by unit/CLI checks, not browser-only.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with T1, T3, T4, T5)
  - **Blocks**: T4, T6, T8
  - **Blocked By**: None

  **References**:
  - `lib/projects.ts:23-55` - Current `rehypeMermaid` conversion logic and class-based gate.
  - `lib/projects.ts:76-86` - Parser pipeline ordering (highlight → slug → mermaid → stringify).
  - `projectsMD/03-ai-crm-sales-workflow-engine.md:39-86` - Real-world unlabeled diagram input to support.

  **Acceptance Criteria**:
  - [ ] Unlabeled mermaid-like block starting with `flowchart` is converted to `<div class="mermaid">`.
  - [ ] Non-mermaid fenced code (e.g., Go block) remains regular code block.
  - [ ] Existing labeled mermaid diagrams in CSV and Vimeo continue to convert with existing counts.

  **QA Scenarios**:
  ```
  Scenario: Fallback converts valid unlabeled mermaid content
    Tool: Bash (tsx)
    Preconditions: Parser fallback logic implemented
    Steps:
      1. Render slug 'ai-crm-sales-workflow-engine' through getProjectBySlug.
      2. Count `.mermaid` containers in generated HTML.
      3. Assert count >= 2 and no raw leading `flowchart` code block remains.
    Expected Result: Mermaid containers present for both CRM diagram blocks.
    Failure Indicators: flowchart remains inside plain <pre><code> without conversion.
    Evidence: .sisyphus/evidence/task-2-fallback-conversion.txt

  Scenario: Fallback does not over-match regular code
    Tool: Bash (tsx)
    Preconditions: Same render output
    Steps:
      1. Confirm `<code class="hljs language-go">` exists for CRM code sample.
      2. Confirm go block text is not wrapped inside `.mermaid` container.
    Expected Result: Go code remains normal highlighted code block.
    Failure Indicators: Unexpected `.mermaid` conversion for code sample.
    Evidence: .sisyphus/evidence/task-2-no-overmatch.txt
  ```

  **Commit**: YES (groups with T1)
  - Message: `fix(projects): add guarded mermaid fallback for unlabeled fences`
  - Files: `lib/projects.ts`
  - Pre-commit: `npx tsx --test lib/projects.test.ts`

- [ ] 3. Add Visible `hljs` Token Styling for Prose Code Blocks

  **What to do**:
  - Add explicit `hljs` token styles in `app/globals.css` for code blocks rendered inside `.prose pre code`.
  - Ensure token selectors (e.g., keyword, string, comment, function, literal, type, number) have distinct contrast on dark background.
  - Keep inline code (`.prose code` outside pre) visually unchanged.

  **Must NOT do**:
  - Do not remove existing inline code chip styling.
  - Do not import a broad external stylesheet that restyles unrelated components unexpectedly.

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: this is visual styling and contrast tuning for readability.
  - **Skills**: `[]`
    - No extra skill required.
  - **Skills Evaluated but Omitted**:
    - `frontend-ui-ux`: optional but not required for narrow token-color patch.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with T1, T2, T4, T5)
  - **Blocks**: T6, T7
  - **Blocked By**: None

  **References**:
  - `app/globals.css:42-63` - Current inline vs block code styling, including monochrome block color override.
  - `app/projects/[slug]/page.tsx:104-107` - Prose container where highlighted HTML is rendered.
  - `lib/projects.ts:81` - `rehype-highlight` already enabled; styling layer is the missing piece.

  **Acceptance Criteria**:
  - [ ] Rendered code block includes visible token color variance (keyword/string/comment).
  - [ ] Inline markdown backticks remain neon-chip style.
  - [ ] No contrast regressions against dark background.

  **QA Scenarios**:
  ```
  Scenario: Go code tokens are visibly highlighted
    Tool: Playwright
    Preconditions: Local app running at http://localhost:3000
    Steps:
      1. Navigate to /projects/ai-crm-sales-workflow-engine.
      2. Locate code block selector `.prose pre code.hljs`.
      3. Query selectors `.hljs-keyword`, `.hljs-string`, `.hljs-comment` and capture computed color values.
      4. Assert at least two token classes have colors different from base text color.
    Expected Result: Token classes show distinct non-monochrome styling.
    Failure Indicators: All token colors equal base `#e6edf3`.
    Evidence: .sisyphus/evidence/task-3-hljs-token-colors.json

  Scenario: Inline code styling remains unchanged
    Tool: Playwright
    Preconditions: Same page loaded
    Steps:
      1. Locate inline code in body copy (e.g., stack list backticks).
      2. Capture computed background and text color.
      3. Assert inline chip still uses accent background treatment.
    Expected Result: Inline code remains chip-styled and readable.
    Failure Indicators: Inline code inherits block-only hljs styles or loses chip styling.
    Evidence: .sisyphus/evidence/task-3-inline-code-regression.json
  ```

  **Commit**: YES (groups with T4)
  - Message: `style(projects): apply hljs token palette for prose blocks`
  - Files: `app/globals.css`
  - Pre-commit: `npm run build`

- [ ] 4. Repair and Extend Project Rendering Regression Tests

  **What to do**:
  - Update `lib/projects.test.ts` to reflect current project dataset and expectations.
  - Add CRM-specific mermaid rendering test (expects 2 mermaid blocks for slug `ai-crm-sales-workflow-engine`).
  - Add parser safety assertion that CRM Go code remains a highlighted code block (`hljs language-go`).
  - Replace stale featured-project slug assertions (`21d-product-backend`) with current featured slugs from frontmatter.
  - Resolve/replace brittle `'$p95'` assertion with a stable transformation assertion tied to current desired output behavior.

  **Must NOT do**:
  - Do not delete regression coverage for CSV/Vimeo mermaid counts.
  - Do not weaken assertions to non-actionable checks.

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: narrow test-file edits with explicit expected values.
  - **Skills**: `[]`
  - **Skills Evaluated but Omitted**:
    - `deep`: unnecessary for straightforward assertion updates.

  **Parallelization**:
  - **Can Run In Parallel**: YES (partial)
  - **Parallel Group**: Wave 1 (with T1, T2, T3, T5)
  - **Blocks**: T6
  - **Blocked By**: T2 (for final fallback-aware assertions)

  **References**:
  - `lib/projects.test.ts:26-42` - Existing mermaid count tests for CSV/Vimeo to preserve.
  - `lib/projects.test.ts:44-49` - Brittle p95 assertion currently failing against live content.
  - `lib/projects.test.ts:58-65` - Featured slugs currently stale.
  - `projectsMD/03-ai-crm-sales-workflow-engine.md:39-86` - CRM diagram blocks for new count assertions.
  - `projectsMD/*:8` - Source of truth for `featured: true|false` expectations.

  **Acceptance Criteria**:
  - [ ] `npx tsx --test lib/projects.test.ts` passes.
  - [ ] Tests include CRM mermaid count + go-code preservation checks.
  - [ ] Existing CSV/Vimeo mermaid count checks still pass unchanged unless explicitly justified.

  **QA Scenarios**:
  ```
  Scenario: Projects regression suite passes end-to-end
    Tool: Bash
    Preconditions: Test updates applied
    Steps:
      1. Run `npx tsx --test lib/projects.test.ts`.
      2. Confirm all tests pass (0 failures).
    Expected Result: Test runner reports all PASS.
    Failure Indicators: Any assertion failure, especially mermaid count or featured slug mismatch.
    Evidence: .sisyphus/evidence/task-4-project-tests.txt

  Scenario: CRM-specific assertions fail if conversion regresses
    Tool: Bash (tsx)
    Preconditions: Tests include CRM count assertion
    Steps:
      1. Execute only CRM-related tests (or grep test output for CRM case names).
      2. Confirm expected count is exactly 2 and go block is preserved.
    Expected Result: CRM tests pass with precise expected values.
    Failure Indicators: Count mismatch or missing `hljs language-go` marker.
    Evidence: .sisyphus/evidence/task-4-crm-assertions.txt
  ```

  **Commit**: YES (groups with T3)
  - Message: `test(projects): add crm mermaid coverage and refresh stale expectations`
  - Files: `lib/projects.test.ts`
  - Pre-commit: `npx tsx --test lib/projects.test.ts`

- [ ] 5. Stabilize Client Mermaid Runtime on Project Navigation

  **What to do**:
  - Validate `components/MermaidRenderer.tsx` behavior across first load + route transitions.
  - If needed, tighten rerender guard so mermaid runs when `.mermaid` nodes exist and avoids redundant loops.
  - Keep current neon theme variables aligned with site palette.

  **Must NOT do**:
  - Do not introduce polling loops with unbounded CPU churn.
  - Do not alter non-project page behavior.

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: focused lifecycle guard task in one client component.
  - **Skills**: `[]`
  - **Skills Evaluated but Omitted**:
    - `ultrabrain`: complexity does not justify it.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with T1, T2, T3, T4)
  - **Blocks**: T7
  - **Blocked By**: None

  **References**:
  - `components/MermaidRenderer.tsx:6-63` - Existing mutation-observer based run strategy.
  - `app/projects/[slug]/page.tsx:104-110` - Render flow (`dangerouslySetInnerHTML` then `MermaidRenderer`).
  - `lib/projects.ts` mermaid conversion output (`<div class="mermaid">`) as runtime input.

  **Acceptance Criteria**:
  - [ ] Mermaid SVGs render on direct page load and client-side navigation between two project pages.
  - [ ] No console errors from repeated mermaid init/run calls.
  - [ ] Render path remains deterministic for CRM page.

  **QA Scenarios**:
  ```
  Scenario: Mermaid renders on initial load and route transition
    Tool: Playwright
    Preconditions: Local app running
    Steps:
      1. Open /projects/ai-crm-sales-workflow-engine.
      2. Assert at least 2 `.mermaid svg` nodes exist.
      3. Navigate to /projects/vimeo-video-platform via in-app link.
      4. Assert `.mermaid svg` nodes exist on second page too.
    Expected Result: SVG diagrams present on both pages with no refresh hacks.
    Failure Indicators: Missing SVGs or only raw text blocks after navigation.
    Evidence: .sisyphus/evidence/task-5-navigation-mermaid.png

  Scenario: Runtime stability under observer-triggered updates
    Tool: Playwright
    Preconditions: Devtools console capture enabled
    Steps:
      1. Reload CRM page.
      2. Capture browser console entries during render.
      3. Assert no mermaid runtime errors/warnings indicating duplicate processing failures.
    Expected Result: No mermaid runtime exceptions.
    Failure Indicators: Console errors like parse failures due duplicate render attempts.
    Evidence: .sisyphus/evidence/task-5-console-log.txt
  ```

  **Commit**: YES (groups with T6)
  - Message: `fix(projects): stabilize mermaid runtime across project navigation`
  - Files: `components/MermaidRenderer.tsx` (if changes needed)
  - Pre-commit: `npm run build`

- [ ] 6. Run Automated Integration Verification and Resolve Failing Gates

  **What to do**:
  - Execute full verification commands after T1-T5.
  - Resolve any remaining parser/test/style integration failures within scope.
  - Produce pass/fail artifact log for the verification wave.

  **Must NOT do**:
  - Do not bypass failing checks.
  - Do not defer known failures to final verification.

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`
    - Reason: integration triage across parser, styles, and tests.
  - **Skills**: `[]`
  - **Skills Evaluated but Omitted**:
    - `writing`: not a doc task.

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Wave 2 (sequential gate opener)
  - **Blocks**: F1, F2, F3, F4
  - **Blocked By**: T2, T3, T4

  **References**:
  - `package.json:5-10` - Available build/lint scripts.
  - `lib/projects.test.ts` - Regression gate for markdown parser output.
  - `app/globals.css`, `lib/projects.ts`, `projectsMD/03-...` - expected change set.

  **Acceptance Criteria**:
  - [ ] `npx tsx --test lib/projects.test.ts` returns PASS.
  - [ ] `npm run build` returns PASS.
  - [ ] Verification logs captured in evidence directory.

  **QA Scenarios**:
  ```
  Scenario: Automated gates pass after integration
    Tool: Bash
    Preconditions: T1-T5 complete
    Steps:
      1. Run `npx tsx --test lib/projects.test.ts`.
      2. Run `npm run build`.
      3. Capture outputs and exit codes.
    Expected Result: Both commands exit 0.
    Failure Indicators: Any non-zero exit, failing assertions, or type/build errors.
    Evidence: .sisyphus/evidence/task-6-automation-gates.txt

  Scenario: Gate failure is diagnosed and fixed before proceeding
    Tool: Bash
    Preconditions: Introduce/observe any failing gate during implementation
    Steps:
      1. Identify first failing command and exact error line.
      2. Apply in-scope fix.
      3. Re-run failing command until pass.
    Expected Result: No unresolved failing gate remains.
    Failure Indicators: Proceeding to final wave with known failing checks.
    Evidence: .sisyphus/evidence/task-6-failure-triage.txt
  ```

  **Commit**: NO
  - Message: N/A (verification task)
  - Files: evidence only
  - Pre-commit: N/A

- [ ] 7. Browser QA Validation for CRM + Control Project

  **What to do**:
  - Perform browser-level validation using Playwright on:
    - `/projects/ai-crm-sales-workflow-engine` (primary failure target)
    - `/projects/vimeo-video-platform` (control/regression page)
  - Validate both diagram rendering and syntax token visibility.
  - Capture screenshots and structured assertion output.

  **Must NOT do**:
  - Do not rely on visual-only statements without assertions/evidence files.
  - Do not test only CRM and skip one regression control page.

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`
    - Reason: end-to-end behavior verification with concrete assertions.
  - **Skills**: [`playwright`]
    - `playwright`: needed for deterministic browser automation and screenshot capture.
  - **Skills Evaluated but Omitted**:
    - `dev-browser`: optional alternative, not required when Playwright is available.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with T8)
  - **Blocks**: F3
  - **Blocked By**: T3, T5

  **References**:
  - `app/projects/[slug]/page.tsx:104-110` - DOM region where markdown/mermaid output is mounted.
  - `components/MermaidRenderer.tsx` - runtime rendering trigger for `.mermaid` nodes.
  - `app/globals.css` hljs token selectors - expected token contrast behavior.

  **Acceptance Criteria**:
  - [ ] CRM page has at least 2 `.mermaid svg` nodes.
  - [ ] CRM page has visible tokenized code (`.hljs-keyword` etc. colored distinctly).
  - [ ] Vimeo page still renders mermaid diagrams after changes.

  **QA Scenarios**:
  ```
  Scenario: CRM page renders diagrams and highlighted code
    Tool: Playwright
    Preconditions: Local server running, T1-T6 complete
    Steps:
      1. Navigate to /projects/ai-crm-sales-workflow-engine.
      2. Assert `.mermaid svg` count >= 2.
      3. Assert `.prose pre code.hljs` exists.
      4. Capture computed colors for keyword/string tokens and assert they differ.
      5. Take screenshot of the architecture section and code section.
    Expected Result: Diagrams + token colors both visible.
    Failure Indicators: No SVG output, or tokens all same base color.
    Evidence: .sisyphus/evidence/task-7-crm-browser-qa.png

  Scenario: Control project remains healthy
    Tool: Playwright
    Preconditions: Same session
    Steps:
      1. Navigate to /projects/vimeo-video-platform.
      2. Assert `.mermaid svg` exists.
      3. Verify no fatal rendering errors in console.
    Expected Result: Vimeo diagrams render with no regression.
    Failure Indicators: Missing diagrams or runtime errors.
    Evidence: .sisyphus/evidence/task-7-vimeo-regression.png
  ```

  **Commit**: NO
  - Message: N/A (QA validation task)
  - Files: evidence only
  - Pre-commit: N/A

- [ ] 8. Cross-Slug Mermaid Regression Sweep + Summary

  **What to do**:
  - Run a script-based sweep across all project slugs returned by `getProjectSlugs()`.
  - For each slug, compute mermaid container count and ensure pages expected to have diagrams still have non-zero counts.
  - Produce a compact summary artifact mapping slug → mermaidCount + notes.

  **Must NOT do**:
  - Do not hardcode assumptions without reading slugs from loader.
  - Do not silently ignore zero-count results for known-diagram projects.

  **Recommended Agent Profile**:
  - **Category**: `deep`
    - Reason: cross-project regression analysis and structured synthesis.
  - **Skills**: `[]`
  - **Skills Evaluated but Omitted**:
    - `playwright`: CLI-based sweep is sufficient for count-level regression summary.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with T7)
  - **Blocks**: F1, F4
  - **Blocked By**: T1, T2

  **References**:
  - `lib/projects.ts:142-152` - source-of-truth slug enumeration.
  - `lib/projects.ts:119-140` - HTML generation per slug.
  - `lib/projects.test.ts:26-42` - baseline count expectations for CSV/Vimeo.

  **Acceptance Criteria**:
  - [ ] Sweep report generated for all slugs.
  - [ ] CRM shows expected mermaid count of 2.
  - [ ] CSV and Vimeo counts remain at 5 and 8 respectively (unless intentionally updated with rationale).

  **QA Scenarios**:
  ```
  Scenario: Full slug sweep produces stable mermaid counts
    Tool: Bash (tsx)
    Preconditions: Parser/content changes complete
    Steps:
      1. Fetch all slugs from getProjectSlugs().
      2. Render each slug via getProjectBySlug().
      3. Count `.mermaid` containers and print table.
      4. Assert expected counts for CRM/CSV/Vimeo.
    Expected Result: Count table matches expected baseline and new CRM target.
    Failure Indicators: Unexpected zero counts or drift in baseline projects.
    Evidence: .sisyphus/evidence/task-8-slug-sweep.txt

  Scenario: Sweep catches missing conversion after parser/content regressions
    Tool: Bash (tsx)
    Preconditions: Same script with assertion mode
    Steps:
      1. Run assertion-enabled sweep.
      2. Verify command exits non-zero on mismatch.
    Expected Result: Script fails fast if counts regress.
    Failure Indicators: Script reports pass while counts are incorrect.
    Evidence: .sisyphus/evidence/task-8-assertion-mode.txt
  ```

  **Commit**: NO
  - Message: N/A (analysis/report task)
  - Files: evidence/report only
  - Pre-commit: N/A

---

## Final Verification Wave (MANDATORY — after ALL implementation tasks)

- [ ] F1. **Plan Compliance Audit** — `oracle`
  - Validate all Must Have / Must NOT Have items.
  - Verify evidence files exist and match declared scenarios.
  - Output: `Must Have [N/N] | Must NOT Have [N/N] | Tasks [N/N] | VERDICT`

- [ ] F2. **Code Quality Review** — `unspecified-high`
  - Run build/lint/tests, inspect changed files for anti-patterns and slop.
  - Output: `Build [PASS/FAIL] | Lint [PASS/FAIL] | Tests [PASS/FAIL] | VERDICT`

- [ ] F3. **Real Manual QA** — `unspecified-high` (+ `playwright` skill if UI)
  - Execute all QA scenarios exactly, capture screenshots/terminal output.
  - Output: `Scenarios [N/N pass] | Integration [N/N] | Edge Cases [N tested] | VERDICT`

- [ ] F4. **Scope Fidelity Check** — `deep`
  - Ensure implementation is 1:1 with tasks and no scope creep.
  - Output: `Tasks [N/N compliant] | Unaccounted changes [0/N] | VERDICT`

---

## Commit Strategy

- Commit 1: `fix(projects): normalize crm mermaid fences and harden parser fallback`
- Commit 2: `style(projects): add hljs token theming for prose code blocks`
- Commit 3: `test(projects): update mermaid and featured slug regressions`

---

## Success Criteria

### Verification Commands
```bash
npx tsx --test lib/projects.test.ts
npm run build
```

### Final Checklist
- [ ] CRM page mermaid diagrams render as SVG (not plain text code blocks)
- [ ] Go code on CRM page has visible tokenized syntax highlighting
- [ ] No regression in CSV/Vimeo mermaid rendering counts
- [ ] All verification commands pass
