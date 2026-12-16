import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { FaGithub } from 'react-icons/fa6'
import { Link, useParams } from 'react-router-dom'
import { registerScrollReveals } from '../animations/gsapAnimations'
import PageTransition from '../components/animations/PageTransition'
import Container from '../components/common/Container'
import MagneticButton from '../components/ui/MagneticButton'
import SpotlightCard from '../components/ui/SpotlightCard'
import { PROFILE } from '../data/profile'
import { getNextProject, getProjectBySlug } from '../data/projects'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export default function ProjectDetails() {
  const { slug } = useParams()
  const pageRef = useRef(null)
  const project = getProjectBySlug(slug)
  const nextProject = getNextProject(slug)

  useDocumentMeta({
    title: project ? `${project.title} — Case Study | ${PROFILE.fullName}` : `Project Not Found | ${PROFILE.fullName}`,
    description: project ? project.summary : 'Explore creative development case studies.',
  })

  useEffect(() => {
    if (!project) return undefined
    return registerScrollReveals(pageRef.current)
  }, [project, slug])

  if (!project) {
    return (
      <PageTransition>
        <Container className="py-24 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-text">Case Study Not Found</p>
          <h1 className="mt-3 text-4xl font-medium text-ink sm:text-5xl">
            That project isn&apos;t in the <span className="editorial-italic text-accent-text">archive.</span>
          </h1>
          <div className="mt-8">
            <MagneticButton to="/work" variant="primary" size="md">
              Return to Selected Work
            </MagneticButton>
          </div>
        </Container>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <article ref={pageRef} className="pb-16 pt-6 sm:pb-24 sm:pt-10">
        <Container>
          {/* Breadcrumb */}
          <Link
            to="/work"
            className="group inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-4 py-2 text-xs font-medium text-muted transition-colors hover:border-strong hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to All Projects</span>
          </Link>

          {/* Editorial Title Block */}
          <header className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                <span className="rounded-full bg-accent px-3 py-1 font-semibold text-accent-ink">
                  Case Study {project.id}
                </span>
                <span className="rounded-full border border-hairline bg-surface px-3 py-1 text-muted">
                  {project.category}
                </span>
                <span className="rounded-full border border-hairline bg-surface px-3 py-1 text-muted">
                  {project.year}
                </span>
              </div>

              <h1 className="text-[clamp(2.5rem,7vw,5rem)] font-medium leading-[1.02] tracking-[-0.038em] text-ink">
                {project.title}
              </h1>

              <p className="editorial-italic text-2xl text-accent-text sm:text-3xl">
                {project.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <MagneticButton href={project.liveUrl} external variant="primary" size="md">
                Live Preview
              </MagneticButton>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-hairline bg-surface px-5 text-sm font-medium text-ink transition-colors hover:border-strong hover:text-accent"
              >
                <FaGithub className="h-4 w-4" />
                <span>Source</span>
                <ExternalLink className="h-3.5 w-3.5 text-muted" />
              </a>
            </div>
          </header>

          {/* Structured Metadata Grid */}
          <div className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-hairline bg-surface p-5 sm:grid-cols-4 sm:p-6">
            <div>
              <span className="block text-[11px] uppercase tracking-[0.14em] text-faint">Client</span>
              <span className="mt-1 block text-sm font-medium text-ink">{project.client}</span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-[0.14em] text-faint">Role</span>
              <span className="mt-1 block text-sm font-medium text-ink">{project.role}</span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-[0.14em] text-faint">Timeline</span>
              <span className="mt-1 block text-sm font-medium text-ink">{project.timeline}</span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-[0.14em] text-faint">Discipline</span>
              <span className="mt-1 block text-sm font-medium text-ink">{project.category}</span>
            </div>
          </div>

          {/* Hero Artwork with GSAP Subtle Scroll Parallax */}
          <div
            data-gsap-parallax
            className="mt-8 overflow-hidden rounded-[24px] border border-hairline bg-elevated sm:mt-10 sm:rounded-[32px]"
          >
            <div className="aspect-[16/9] w-full overflow-hidden">
              <img
                src={project.image}
                alt={project.imageAlt}
                width="1600"
                height="900"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Key Impact Metrics Bar */}
          <div
            data-gsap-stagger
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                data-gsap-item
                className="rounded-2xl border border-hairline bg-surface p-6 text-center"
              >
                <div className="text-3xl font-semibold tracking-[-0.03em] text-accent-text sm:text-4xl">
                  {metric.value}
                </div>
                <div className="mt-1.5 text-xs font-medium uppercase tracking-[0.12em] text-muted">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Editorial Narrative Sections */}
          <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-8">
              <section data-gsap-reveal className="space-y-3">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                  01 · Overview
                </h2>
                <p className="text-lg font-medium leading-relaxed text-ink sm:text-xl">
                  {project.overview}
                </p>
              </section>

              <section data-gsap-reveal className="space-y-3 border-t border-hairline pt-8">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                  02 · The Challenge
                </h2>
                <p className="text-sm leading-relaxed text-muted sm:text-base">{project.challenge}</p>
              </section>

              <section data-gsap-reveal className="space-y-3 border-t border-hairline pt-8">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                  03 · Creative & Engineering Approach
                </h2>
                <p className="text-sm leading-relaxed text-muted sm:text-base">{project.approach}</p>
              </section>

              {/* Craft Highlights */}
              <section data-gsap-reveal className="space-y-5 border-t border-hairline pt-8">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                  04 · Key Craft Highlights
                </h2>
                <div className="grid grid-cols-1 gap-4">
                  {project.highlights.map((highlight, idx) => (
                    <SpotlightCard key={highlight.title} className="p-5 sm:p-6">
                      <div className="flex items-start gap-4">
                        <span className="font-mono text-xs font-semibold text-accent-text">0{idx + 1}</span>
                        <div className="space-y-1.5">
                          <h3 className="text-base font-medium text-ink sm:text-lg">
                            {highlight.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-muted">
                            {highlight.description}
                          </p>
                        </div>
                      </div>
                    </SpotlightCard>
                  ))}
                </div>
              </section>
            </div>

            {/* Sticky Side Spec Panel */}
            <aside className="lg:col-span-4">
              <div className="space-y-6 rounded-3xl border border-hairline bg-surface p-6 lg:sticky lg:top-28">
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-faint">
                    Deliverables
                  </h3>
                  <ul className="space-y-2.5">
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-ink">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-text" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 border-t border-hairline pt-6">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-faint">
                    Technologies & Craft
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-hairline bg-elevated px-3 py-1.5 text-xs font-medium text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-hairline pt-6">
                  <p className="text-xs leading-relaxed text-muted">
                    Building something ambitious in this space? Let&apos;s discuss how we can craft it together.
                  </p>
                  <div className="mt-4">
                    <MagneticButton to="/contact" variant="primary" size="md" className="w-full">
                      Start a Similar Project
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* Next Project Navigation */}
          {nextProject && (
            <div data-gsap-reveal className="mt-16 border-t border-hairline pt-12 sm:mt-24">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-faint">
                Next Case Study
              </span>

              <Link
                to={`/work/${nextProject.slug}`}
                className="group mt-4 flex cursor-pointer flex-col justify-between gap-6 rounded-3xl border border-hairline bg-surface p-5 transition-colors hover:border-strong hover:bg-elevated sm:flex-row sm:items-center sm:p-7"
              >
                <div className="flex items-center gap-5">
                  <img
                    src={nextProject.image}
                    alt={nextProject.imageAlt}
                    loading="lazy"
                    width="220"
                    height="140"
                    className="h-20 w-28 shrink-0 rounded-xl border border-hairline object-cover transition-transform duration-500 group-hover:scale-105 sm:h-24 sm:w-40"
                  />
                  <div>
                    <span className="font-mono text-xs font-medium text-accent-text">
                      Case {nextProject.id} · {nextProject.category}
                    </span>
                    <h3 className="mt-1 text-2xl font-medium tracking-[-0.03em] text-ink transition-colors group-hover:text-accent-text sm:text-3xl">
                      {nextProject.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted sm:text-sm">{nextProject.subtitle}</p>
                  </div>
                </div>

                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center self-end rounded-full border border-hairline bg-canvas text-ink transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink sm:self-center">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </Link>
            </div>
          )}
        </Container>
      </article>
    </PageTransition>
  )
}
