import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProjectGrid } from '@/components/projects/ProjectGrid'
import { HEADLINE_METRICS, BIO_PARAGRAPHS } from '@/lib/about-data'
import { getFeaturedProjects } from '@/lib/projects'
import { Zap, GitBranch, Cloud, Link as LinkIcon, TrendingUp } from 'lucide-react'

const SERVICES = [
  { icon: Zap, title: 'Go Backend Development', desc: 'High-performance REST/gRPC APIs in Go, handling 35k+ requests/day with sub-300ms latency.' },
  { icon: GitBranch, title: 'AI Integration', desc: 'Production-ready LLM integrations — RAG, extraction, workflow automation with grounded responses and citations.' },
  { icon: Cloud, title: 'Cloud & Infrastructure', desc: 'AWS/Azure deployment with ECS Fargate, serverless functions, observability, and scalable architecture.' },
  { icon: LinkIcon, title: 'Data Pipelines', desc: 'Async document processing, event-driven workflows, SQS/Kafka with retry logic and dead-letter handling.' },
  { icon: TrendingUp, title: 'Performance Engineering', desc: 'Latency reduction (p95 1200ms→280ms), Redis caching, query optimisation, and cost savings.' },
]

export default async function Home() {
  const featuredProjects = await getFeaturedProjects()

  return (
    <main className="flex flex-col min-h-screen">
      <section className="w-full py-24 lg:py-32 px-6">
        <div className="max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 flex flex-col items-start">
            <span className="inline-block px-3 py-1 text-xs font-medium text-accent bg-accent/10 rounded-full mb-6">
              Available for contract work
            </span>
            <h1 className="text-5xl lg:text-6xl font-bold text-text-primary tracking-tight">
              Danai Zerai
            </h1>
            <p className="text-xl text-text-secondary font-normal tracking-wide mt-4">
              Go Backend Engineer · AI Integration · Cloud
            </p>
            <p className="text-text-secondary mt-4 text-lg max-w-xl leading-relaxed">
              I build production-ready Go backends that integrate AI into real products and workflows, with cloud deployment, observability, and scalable architecture.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link href="/projects">
                <Button size="lg">View Projects</Button>
              </Link>
              <Link href="/contact">
                <Button variant="secondary" size="lg">Get in Touch</Button>
              </Link>
            </div>
          </div>
          <div className="lg:w-1/2 flex justify-center lg:justify-end w-full">
            <img 
              src="/images/dan-profile.webp" 
              alt="Danai Zerai" 
              className="rounded-2xl w-64 h-64 lg:w-80 lg:h-80 object-cover shadow-2xl shadow-accent/20" 
            />
          </div>
        </div>
      </section>

      <section className="w-full bg-surface border-y border-border py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {HEADLINE_METRICS.map((metric, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-4xl lg:text-5xl font-bold text-accent mb-2">{metric.value}</span>
              <span className="text-sm text-text-secondary font-medium uppercase tracking-wider mt-2">{metric.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="w-full py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading className="mb-12">What I Build</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => {
              const Icon = service.icon
              return (
                <div key={i} className="bg-surface border border-border rounded-lg p-6 hover:border-accent/30 transition-colors">
                  <Icon className="text-accent w-8 h-8 mb-4" />
                  <h3 className="font-semibold text-text-primary text-lg">{service.title}</h3>
                  <p className="text-sm text-text-secondary mt-2 leading-relaxed">{service.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="w-full py-24 px-6 bg-surface/50 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <SectionHeading>Featured Work</SectionHeading>
            <Link href="/projects" className="hidden sm:block">
              <Button variant="ghost">View All Projects →</Button>
            </Link>
          </div>
          <ProjectGrid projects={featuredProjects} />
          <div className="mt-8 sm:hidden flex justify-center">
            <Link href="/projects">
              <Button variant="ghost">View All Projects →</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="w-full py-24 px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <img 
            src="/images/dan-profile.webp" 
            alt="Danai Zerai" 
            className="rounded-xl w-48 h-48 object-cover shadow-xl" 
          />
          <div className="flex flex-col items-start">
            <span className="text-accent font-medium mb-2">About Me</span>
            <p className="text-text-primary text-lg leading-relaxed mb-4">
              {BIO_PARAGRAPHS[0]}
            </p>
            <p className="font-normal tracking-wide text-sm text-text-secondary mb-6">
              First Class BSc Computer Science — University of Liverpool
            </p>
            <Link href="/about">
              <Button variant="secondary">Learn More →</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="w-full bg-surface border-y border-border py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto flex flex-col items-center">
          <h2 className="text-3xl font-bold text-text-primary mb-4">Ready to build something great?</h2>
          <p className="text-lg text-text-secondary mb-8">
            I'm available for backend contracts and freelance projects.
          </p>
          <Link href="/contact">
            <Button size="lg">Get in Touch</Button>
          </Link>
        </div>
      </section>
    </main>
  )
}
