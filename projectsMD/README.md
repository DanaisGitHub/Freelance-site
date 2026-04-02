# Projects Markdown Schema

Each project markdown file in this directory should start with YAML frontmatter.

## Frontmatter Fields

```yaml
---
title: "Human readable project title"
slug: "url-safe-slug"
description: "1-2 sentence summary"
techStack: ["Go", "PostgreSQL", "Redis"]
platform: "Azure / AWS / etc"
date: "YYYY-MM-DD"
featured: true
type: "architecture" # or "case-study"
metrics: ["Optional headline metric strings"]
heroImage: "/images/projects/example.webp" # optional
github: "https://github.com/org/repo" # optional
---
```

## TypeScript Reference

Schema is defined in `lib/types.ts`:
- `ProjectFrontmatter`
- `Project` (`ProjectFrontmatter` + markdown `content`)

## Notes

- Keep the body as markdown content below frontmatter.
- Prefer concise, measurable outcomes in `metrics`.
- Use unique `slug` values across all project files.
