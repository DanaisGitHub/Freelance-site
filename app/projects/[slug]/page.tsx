import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProjectBySlug, getProjectSlugs } from '@/lib/projects'
import { TechBadge } from '@/components/ui/TechBadge'
import MermaidRenderer from '@/components/MermaidRenderer'

export async function generateStaticParams() {
  const slugs = getProjectSlugs()
  return slugs.map(slug => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)
  
  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: { 
      title: project.title, 
      description: project.description, 
      type: 'article' 
    }
  }
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = await getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  return (
    <main className="flex flex-col min-h-screen py-24 px-6">
      <div className="max-w-3xl mx-auto w-full">
        <Link 
          href="/projects" 
          className="inline-flex items-center text-sm font-medium text-text-secondary hover:text-text-primary transition-colors mb-12"
        >
          <span className="mr-2">←</span> Back to Projects
        </Link>

        <header className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span 
                  key={tag} 
                  className="text-xs font-sans font-medium px-2.5 py-1 rounded bg-accent/10 border border-accent/30 text-accent uppercase tracking-wider"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="text-sm text-text-secondary">
              {new Date(project.date).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
            </span>
          </div>

          <h1 className="text-3xl lg:text-4xl font-bold text-text-primary tracking-tight mb-4">
            {project.title}
          </h1>
          
          <p className="text-xl text-text-secondary leading-relaxed mb-8">
            {project.description}
          </p>

          {project.metrics && project.metrics.length > 0 && (
            <div className="flex flex-wrap gap-3 mb-8">
              {project.metrics.map((metric, i) => (
                <span key={i} className="text-sm font-medium text-accent bg-accent/10 px-3 py-1.5 rounded-md border border-accent/20">
                  {metric}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <TechBadge key={tech} tech={tech} />
            ))}
          </div>
        </header>

        {project.heroImage && (
          <div className="mb-16 rounded-xl overflow-hidden border border-border bg-surface">
            <img 
              src={project.heroImage} 
              alt={project.title} 
              className="w-full h-auto object-cover"
            />
          </div>
        )}

        <article 
          className="prose prose-invert max-w-none prose-headings:text-text-primary prose-p:text-text-secondary prose-a:text-accent hover:prose-a:text-accent-hover prose-strong:text-text-primary prose-code:text-accent prose-code:bg-accent/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none prose-pre:bg-surface prose-pre:border prose-pre:border-border"
          dangerouslySetInnerHTML={{ __html: project.content }} 
        />

        <MermaidRenderer />

        <div className="mt-24 pt-8 border-t border-border flex justify-between items-center">
          <Link 
            href="/projects" 
            className="text-text-secondary hover:text-text-primary transition-colors font-medium"
          >
            ← All Projects
          </Link>
          {project.github && (
            <a 
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-accent-hover transition-colors font-medium"
            >
              View Source →
            </a>
          )}
        </div>
      </div>
    </main>
  )
}
