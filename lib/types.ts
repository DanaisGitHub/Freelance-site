export interface ProjectFrontmatter {
  title: string
  slug: string
  description: string
  techStack: string[]
  platform: string
  date: string
  featured: boolean
  type: 'architecture' | 'case-study'
  metrics?: string[]
  heroImage?: string
  github?: string
}

export interface Project extends ProjectFrontmatter {
  content: string
}
