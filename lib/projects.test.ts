import test from 'node:test'
import assert from 'node:assert/strict'
import {
  getAllProjectFiles,
  getFeaturedProjects,
  getProjectBySlug,
  getProjectSlugs,
} from './projects'

test('getAllProjectFiles returns 5 markdown project files', () => {
  const files = getAllProjectFiles()

  assert.equal(files.length, 5)
  assert.ok(files.every((file) => file.endsWith('.md')))
  assert.ok(!files.includes('README.md'))
})

test('getProjectSlugs returns expected slugs', () => {
  const slugs = getProjectSlugs()

  assert.equal(slugs.length, 5)
  assert.ok(slugs.includes('csv-import-data-processing-pipeline'))
  assert.ok(slugs.includes('vimeo-video-platform'))
})

test('csv pipeline renders exactly 5 mermaid blocks', async () => {
  const project = await getProjectBySlug('csv-import-data-processing-pipeline')

  assert.ok(project)
  const mermaidCount =
    project.content.match(/<div class="mermaid">/g)?.length ?? 0
  assert.equal(mermaidCount, 5)
})

test('vimeo platform renders exactly 8 mermaid blocks', async () => {
  const project = await getProjectBySlug('vimeo-video-platform')

  assert.ok(project)
  const mermaidCount =
    project.content.match(/<div class="mermaid">/g)?.length ?? 0
  assert.equal(mermaidCount, 8)
})

test('vimeo platform output does not contain LaTeX p95 token', async () => {
  const project = await getProjectBySlug('vimeo-video-platform')

  assert.ok(project)
  assert.ok(!project.content.includes('$p95'))
})

test('csv pipeline tables are wrapped in overflow container', async () => {
  const project = await getProjectBySlug('csv-import-data-processing-pipeline')

  assert.ok(project)
  assert.ok(project.content.includes('overflow-x-auto'))
})

test('getFeaturedProjects returns 3 featured projects', async () => {
  const featured = await getFeaturedProjects()
  const featuredSlugs = featured.map((project) => project.slug)

  assert.equal(featured.length, 3)
  assert.ok(featuredSlugs.includes('csv-import-data-processing-pipeline'))
  assert.ok(featuredSlugs.includes('vimeo-video-platform'))
  assert.ok(featuredSlugs.includes('21d-product-backend'))
})
