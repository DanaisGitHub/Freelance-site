export function SectionHeading({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  return (
    <h2 className={`text-2xl font-bold text-text-primary tracking-tight ${className}`}>
      {children}
    </h2>
  )
}
