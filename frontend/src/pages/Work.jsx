import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { EASE_EDITORIAL } from '../animations/motionVariants'
import PageTransition from '../components/animations/PageTransition'
import Container from '../components/common/Container'
import ProjectCard from '../components/ui/ProjectCard'
import { PROFILE } from '../data/profile'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import ContactCTA from '../sections/ContactCTA'
import { cn } from '../utils/cn'

export default function Work() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [viewMode, setViewMode] = useState('grid')

  useDocumentMeta({
    title: `Selected Work — ${PROFILE.fullName}`,
    description: 'Explore case studies in creative development, product UI/UX, editorial web experiences, and motion engineering.',
  })

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS
    return PROJECTS.filter((project) => project.category === selectedCategory)
  }, [selectedCategory])

  return (
    <PageTransition>
      <section className="pb-10 pt-8 sm:pb-16 sm:pt-12">
        <Container>
          {/* Editorial Page Header */}
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-xs font-medium text-muted">
              <span className="text-accent font-semibold">Archive</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-strong" />
              <span>{PROJECTS.length} Case Studies</span>
            </div>

            <h1 className="text-[clamp(2.4rem,6.4vw,4.7rem)] font-medium leading-[1.03] tracking-[-0.035em] text-ink">
              Selected projects &{' '}
              <span className="editorial-italic font-normal text-accent">case studies.</span>
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Each engagement pairs thoughtful information design with responsive frontend
              engineering — click any project to explore the challenge, craft decisions, and measurable outcome.
            </p>
          </div>

          {/* Filter & Layout Controls */}
          <div className="mt-8 flex flex-col gap-4 border-y border-hairline py-4 sm:mt-10 md:flex-row md:items-center md:justify-between">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-1.5"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const active = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      'relative min-h-[38px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors',
                      active ? 'text-inverse-ink' : 'text-muted hover:text-ink',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="work-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-inverse"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                )
              })}
            </div>

            <div className="flex items-center justify-between gap-3 md:justify-end">
              <span className="text-xs text-faint">
                Showing {filteredProjects.length} of {PROJECTS.length}
              </span>
              <div className="inline-flex rounded-full border border-hairline bg-surface p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                  className={cn(
                    'inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors',
                    viewMode === 'grid'
                      ? 'bg-inverse text-inverse-ink'
                      : 'text-muted hover:text-ink',
                  )}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="Editorial list view"
                  aria-pressed={viewMode === 'list'}
                  className={cn(
                    'inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors',
                    viewMode === 'list'
                      ? 'bg-inverse text-inverse-ink'
                      : 'text-muted hover:text-ink',
                  )}
                >
                  <List className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Projects Display */}
          <AnimatePresence mode="wait">
            {viewMode === 'grid' ? (
              <motion.div
                key={`grid-${selectedCategory}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-10 lg:gap-7"
              >
                {filteredProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key={`list-${selectedCategory}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                className="mt-8 divide-y divide-hairline overflow-hidden rounded-3xl border border-hairline bg-surface"
              >
                {filteredProjects.map((project) => (
                  <Link
                    key={project.slug}
                    to={`/work/${project.slug}`}
                    data-cursor="View"
                    className="group grid grid-cols-1 items-center gap-5 p-5 transition-colors hover:bg-elevated sm:p-6 lg:grid-cols-12"
                  >
                    <div className="flex items-center gap-4 lg:col-span-5">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        width="160"
                        height="100"
                        className="h-16 w-24 shrink-0 rounded-xl border border-hairline object-cover transition-transform duration-500 group-hover:scale-105 sm:h-20 sm:w-32"
                      />
                      <div>
                        <span className="font-mono text-[11px] text-accent">
                          {project.id} · {project.year}
                        </span>
                        <h2 className="text-lg font-medium text-ink transition-colors group-hover:text-accent sm:text-xl">
                          {project.title}
                        </h2>
                        <p className="text-xs text-muted">{project.category}</p>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-muted lg:col-span-4">
                      {project.summary}
                    </p>

                    <div className="flex items-center justify-between gap-3 lg:col-span-3 lg:justify-end">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-hairline bg-canvas px-2.5 py-1 text-[11px] text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-canvas text-ink transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </Container>
      </section>

      <ContactCTA />
    </PageTransition>
  )
}
