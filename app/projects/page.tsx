import { Metadata } from 'next'
import { getAllProjects } from '@/lib/projects'
import { ProjectGrid } from '@/components/projects/ProjectGrid'
import { SectionHeading } from '@/components/ui/SectionHeading'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Production-ready backend systems with AI integration, cloud deployment, and scalable architecture.',
}

export default async function ProjectsPage() {
  const projects = await getAllProjects()

  return (
    <main className="flex flex-col min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto w-full">
        <div className="mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-text-primary tracking-tight mb-4">
            Projects
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl">
            Production-ready backend systems with AI integration, cloud deployment, and scalable architecture.
          </p>
        </div>

        <section>
          <div className="flex items-center gap-4 mb-8">
            <SectionHeading>All Work</SectionHeading>
            <div className="h-px bg-border flex-1"></div>
          </div>
          <ProjectGrid projects={projects} />
        </section>
      </div>
    </main>
  )
}
