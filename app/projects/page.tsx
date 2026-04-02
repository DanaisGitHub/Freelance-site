import { Metadata } from 'next'
import { getAllProjects } from '@/lib/projects'
import { ProjectGrid } from '@/components/projects/ProjectGrid'
import { SectionHeading } from '@/components/ui/SectionHeading'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Architecture docs and case studies from real production work.',
}

export default async function ProjectsPage() {
  const projects = await getAllProjects()
  
  const caseStudies = projects.filter(p => p.type === 'case-study')
  const architectureDocs = projects.filter(p => p.type === 'architecture')

  return (
    <main className="flex flex-col min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto w-full">
        <div className="mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-text-primary tracking-tight mb-4">
            Projects
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl">
            Architecture docs and case studies from real production work.
          </p>
        </div>

        {caseStudies.length > 0 && (
          <section className="mb-20">
            <div className="flex items-center gap-4 mb-8">
              <SectionHeading>Case Studies</SectionHeading>
              <div className="h-px bg-border flex-1"></div>
            </div>
            <ProjectGrid projects={caseStudies} />
          </section>
        )}

        {architectureDocs.length > 0 && (
          <section>
            <div className="flex items-center gap-4 mb-8">
              <SectionHeading>Architecture Docs</SectionHeading>
              <div className="h-px bg-border flex-1"></div>
            </div>
            <ProjectGrid projects={architectureDocs} />
          </section>
        )}
      </div>
    </main>
  )
}
