import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeHighlight from 'rehype-highlight'
import rehypeSlug from 'rehype-slug'
import rehypeStringify from 'rehype-stringify'
import type { Project, ProjectFrontmatter } from './types'

const PROJECTS_DIR = path.join(process.cwd(), 'projectsMD')

type AstNode = {
  type?: string
  tagName?: string
  value?: string
  properties?: { className?: string[] | string }
  children?: AstNode[]
}

function rehypeMermaid() {
  const mermaidLanguages = new Set([
    'language-mermaid',
    'language-flowchart',
    'language-sequence',
    'language-class',
    'language-state',
    'language-er',
    'language-gantt',
    'language-pie',
  ])

  return (tree: AstNode) => {
    const visit = (node: AstNode) => {
      if (node.type === 'element' && node.tagName === 'pre') {
        const code = node.children?.[0]
        const className = code?.properties?.className
        const classes = Array.isArray(className)
          ? className
          : typeof className === 'string'
            ? [className]
            : []

        if (
          code?.tagName === 'code' &&
          classes.some((cls) => mermaidLanguages.has(cls))
        ) {
          node.tagName = 'div'
          node.properties = { className: ['mermaid'] }
          node.children = [
            {
              type: 'text',
              value: code.children?.[0]?.value ?? '',
            },
          ]
        }
      }

      node.children?.forEach((child) => visit(child))
    }

    visit(tree)
  }
}

function rehypeTableWrapper() {
  return (tree: AstNode) => {
    const visit = (node: AstNode, index: number, parent: AstNode | null) => {
      if (node.type === 'element' && node.tagName === 'table' && parent?.children) {
        parent.children[index] = {
          type: 'element',
          tagName: 'div',
          properties: { className: ['overflow-x-auto'] },
          children: [node],
        }
      }

      node.children?.forEach((child, i) => visit(child, i, node))
    }

    visit(tree, 0, null)
  }
}

async function markdownToHtml(content: string): Promise<string> {
  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeHighlight as never, { ignoreMissing: true })
    .use(rehypeSlug)
    .use(rehypeMermaid)
    .use(rehypeTableWrapper)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(content)

  return result.toString()
}

export function getAllProjectFiles(): string[] {
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((filename) => filename.endsWith('.md') && filename !== 'README.md')
}

export async function getAllProjects(): Promise<Project[]> {
  const files = getAllProjectFiles()

  const projects = await Promise.all(
    files.map(async (filename) => {
      const filePath = path.join(PROJECTS_DIR, filename)
      const fileContents = fs.readFileSync(filePath, 'utf8')
      const { data, content } = matter(fileContents)
      const htmlContent = await markdownToHtml(content)

      return {
        ...(data as ProjectFrontmatter),
        content: htmlContent,
      }
    }),
  )

  return projects.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const files = getAllProjectFiles()
  const filename = files.find((file) => {
    const filePath = path.join(PROJECTS_DIR, file)
    const { data } = matter(fs.readFileSync(filePath, 'utf8'))
    return data.slug === slug
  })

  if (!filename) {
    return null
  }

  const filePath = path.join(PROJECTS_DIR, filename)
  const fileContents = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(fileContents)
  const htmlContent = await markdownToHtml(content)

  return {
    ...(data as ProjectFrontmatter),
    content: htmlContent,
  }
}

export function getProjectSlugs(): string[] {
  const files = getAllProjectFiles()

  return files
    .map((file) => {
      const filePath = path.join(PROJECTS_DIR, file)
      const { data } = matter(fs.readFileSync(filePath, 'utf8'))
      return data.slug as string
    })
    .filter(Boolean)
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const allProjects = await getAllProjects()
  return allProjects.filter((project) => project.featured)
}
