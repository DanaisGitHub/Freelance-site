import Link from 'next/link'
import { ProjectFrontmatter } from '@/lib/types'
import { TechBadge } from '@/components/ui/TechBadge'

export function ProjectCard({ project, className = "" }: { project: ProjectFrontmatter, className?: string }) {
  const displayTech = project.techStack.slice(0, 4)
  const remainingTech = project.techStack.length - 4
  const displayTags = project.tags.slice(0, 3)

  return (
    <Link 
      href={`/projects/${project.slug}`}
      className={`block bg-surface border border-border rounded-lg p-6 hover:border-accent/50 hover:shadow-accent-sm transition-all group ${className}`}
    >
      <div className="flex flex-wrap gap-2 mb-4">
        {displayTags.map((tag) => (
          <span 
            key={tag} 
            className="text-[10px] font-sans font-medium px-2 py-0.5 rounded bg-accent/10 border border-accent/30 text-accent uppercase tracking-wider"
          >
            {tag}
          </span>
        ))}
      </div>
      
      <h3 className="text-lg font-semibold text-text-primary group-hover:text-accent transition-colors">
        {project.title}
      </h3>
      
      <p className="text-sm text-text-secondary mt-2 line-clamp-2">
        {project.description}
      </p>

      {project.metrics && project.metrics.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {project.metrics.slice(0, 2).map((metric, i) => (
            <span key={i} className="text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded">
              {metric}
            </span>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-1 mt-4">
        {displayTech.map((tech) => (
          <TechBadge key={tech} tech={tech} size="sm" />
        ))}
        {remainingTech > 0 && (
          <span className="text-[10px] font-sans uppercase tracking-wider px-1.5 py-0.5 rounded bg-surface border border-border text-text-secondary">
            +{remainingTech} more
          </span>
        )}
      </div>

      <div className="mt-4 text-sm font-medium text-accent flex items-center gap-1">
        View Project <span className="group-hover:translate-x-1 transition-transform">→</span>
      </div>
    </Link>
  )
}
