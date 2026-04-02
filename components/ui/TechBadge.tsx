export function TechBadge({ tech, size = 'md' }: { tech: string, size?: 'sm' | 'md' }) {
  const sizeClasses = size === 'sm' ? 'text-[10px] px-1.5 py-0.5' : 'text-xs px-2 py-0.5'
  return (
    <span className={`font-sans text-xs uppercase tracking-wider rounded bg-surface border border-border text-text-secondary ${sizeClasses}`}>
      {tech}
    </span>
  )
}
