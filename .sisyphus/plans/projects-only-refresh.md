# Projects Refresh Plan

## Scope

Implement only the projects/work changes for now. Do not change the home page, about page, contact flow, or global theme in this pass.

## Goals

1. Turn the current split between architecture docs and projects into one unified work collection.
2. Show tech/domain tags on cards instead of splitting the page into separate sections.
3. Normalize the markdown files in `projectsMD/` so the existing project loader can parse and render them reliably.
4. Ensure project detail pages continue to work for every item in the unified collection.

## Findings Driving The Work

- `app/projects/page.tsx` currently splits items into `case-study` and `architecture` sections.
- `components/projects/ProjectCard.tsx` and `app/projects/[slug]/page.tsx` currently display a type badge based on `project.type`.
- `lib/projects.ts` expects structured metadata (`title`, `slug`, `description`, `techStack`, `platform`, `date`, `featured`, `type`, etc.) via `gray-matter`.
- The files in `projectsMD/` currently start directly with markdown headings and need metadata normalization so the loader has stable data.
- One file has a double extension: `02-ai-document-processing-pipeline.md.md`.

## Planned Changes

### 1. Normalize project content files

- Add consistent frontmatter to each file in `projectsMD/`.
- Fix the double-extension filename.
- Preserve the markdown body content; only normalize metadata and file naming.

#### QA for step 1

- Run `npx tsx --test lib/projects.test.ts` and confirm the project loader tests pass against the normalized files.
- Run `npm run lint` and confirm the metadata/file rename work did not introduce import or path issues.

### 2. Update the project data model for unified work

- Keep a single shared project model for all work items.
- Shift the UI emphasis from the current architecture/case-study split to card-level tech/domain tags.
- Keep any metadata needed for rendering stable detail pages, sorting, and featured selection.

#### QA for step 2

- Run `npm run lint` after updating `lib/types.ts`, `lib/projects.ts`, or related project components.
- Run `npx tsx --test lib/projects.test.ts` and confirm the loader still returns valid slugs, featured items, and rendered markdown output.

### 3. Rework the projects index page

- Remove the separate “Case Studies” and “Architecture Docs” sections.
- Render one unified grid of work items.
- Update page copy so the collection reads as one body of work.

#### QA for step 3

- Run `npm run build` and confirm `/projects` statically generates without errors.
- Run `npm run dev`, then use Playwright to open `http://localhost:3000/projects`.
- In Playwright, assert the page shows one unified projects/work listing, all five cards are present, and the old split headings are absent.

### 4. Rework project cards and detail headers

- Replace the current type-first presentation with tech/domain tag presentation.
- Make card summaries feel consistent across all five items.
- Keep metrics, tech stack, and detail-page content intact.

#### QA for step 4

- Run `npm run lint` after the card/detail component updates.
- With `npm run dev` still running, use Playwright to open each route listed below.
- In Playwright, assert each detail page returns a visible title, summary text, and tag group for the project.
- In Playwright, assert cards on `/projects` and headers on each detail page show tech/domain tags rather than the old architecture/case-study emphasis.

## Proposed slugs for verification

- `ai-support-copilot`
- `ai-document-processing-pipeline`
- `ai-crm-sales-workflow-engine`
- `csv-import-data-processing-pipeline`
- `vimeo-video-platform`

## Validation

1. `npx tsx --test lib/projects.test.ts` passes.
2. `npm run lint` passes on the updated project system.
3. `npm run build` passes.
4. `/projects` renders a single unified grid containing all five items.
5. After `npm run dev`, Playwright opens `/projects` and confirms all five items appear in one grid with no split-section headings.
6. After `npm run dev`, Playwright opens each of the five slug routes and confirms the page title, summary, and tag group render.
7. Tags render consistently on cards and detail headers.

## Out Of Scope

- Homepage/about/contact copy changes
- Contact form removal
- Date corrections from CV
- Global visual redesign / accent-color changes
- Hydration-warning handling
