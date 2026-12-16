import { SparklesIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { runHeroEntrance } from '../animations/gsapAnimations'
import BackgroundShapes from '../components/common/BackgroundShapes'
import Container from '../components/common/Container'
import MagneticButton from '../components/ui/MagneticButton'
import { PROFILE } from '../data/profile'
import { PROJECTS } from '../data/projects'

export default function Hero() {
  const heroRef = useRef(null)
  const latestProject = PROJECTS[0]
  const marqueeItems = [...PROJECTS, ...PROJECTS]

  useEffect(() => {
    return runHeroEntrance(heroRef.current)
  }, [])

  return (
    <section ref={heroRef} aria-label="Introduction" className="px-3 pb-10 pt-3 sm:px-5 sm:pb-16 sm:pt-5">
      <div className="bg-dot-grid relative mx-auto max-w-[1320px] overflow-hidden rounded-[24px] border border-hairline bg-surface/85 sm:rounded-[32px]">
        <BackgroundShapes variant="hero" />

        <Container className="relative z-10 pb-10 pt-10 sm:pb-14 sm:pt-16 lg:pt-20">
          {/* Top Social Proof / Availability Pill Row */}
          <div
            data-hero-badge
            className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-xs font-medium text-ink shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-live opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
              </span>
              <span>{PROFILE.availability}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-elevated px-3.5 py-1.5 text-xs font-medium">
              <HugeiconsIcon icon={SparklesIcon} size={14} className="text-accent-text" />
              <span className="shiny-text">{PROFILE.role}</span>
            </div>
          </div>

          {/* Editorial Mixed-Typography H1 */}
          <div className="mx-auto mt-7 max-w-4xl text-center sm:mt-9">
            <h1 className="text-[clamp(2.35rem,7.2vw,5.4rem)] font-medium leading-[1.01] tracking-[-0.038em] text-ink">
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block">
                  Creative developer crafting
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span data-hero-line className="block">
                  web experiences with{' '}
                  <span className="editorial-italic relative inline-block font-normal text-ink">
                    <span className="relative z-10">editorial precision.</span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-0 right-0 -z-0 h-[0.26em] rounded-full bg-accent/65 dark:bg-accent/35"
                    />
                  </span>
                </span>
              </span>
            </h1>

            <p
              data-hero-fade
              className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:mt-6 sm:text-base lg:text-lg"
            >
              Hi, I&apos;m <strong className="font-medium text-ink">{PROFILE.fullName}</strong>.{' '}
              {PROFILE.heroIntro}
            </p>

            {/* Primary & Secondary Magnetic CTAs */}
            <div
              data-hero-fade
              className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-4"
            >
              <MagneticButton to="/work" variant="primary" size="lg">
                Explore Selected Work
              </MagneticButton>
              <MagneticButton to="/contact" variant="secondary" size="lg">
                Start a Conversation
              </MagneticButton>
            </div>
          </div>

          {/* Connected 5-Step Process Strip */}
          <div
            data-hero-fade
            aria-label="Creative workflow"
            className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-2 sm:mt-12 sm:gap-2.5"
          >
            {PROFILE.processSteps.map((step, idx) => {
              const isLast = idx === PROFILE.processSteps.length - 1
              return (
                <div key={step.id} className="flex items-center gap-2">
                  <span
                    className={
                      isLast
                        ? 'inline-flex items-center gap-2 rounded-full bg-inverse px-3.5 py-1.5 text-xs font-medium text-inverse-ink'
                        : 'inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-xs font-medium text-muted'
                    }
                  >
                    <span
                      className={
                        isLast
                          ? 'h-1.5 w-1.5 rounded-full bg-accent'
                          : 'h-1.5 w-1.5 rounded-full bg-live/80'
                      }
                      aria-hidden="true"
                    />
                    <span>{step.label}</span>
                  </span>
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="hidden h-px w-4 bg-hairline sm:inline-block"
                    />
                  )}
                </div>
              )
            })}
          </div>

          {/* Latest Project Ticker Pill */}
          <div data-hero-fade className="mt-7 flex justify-center">
            <Link
              to={`/work/${latestProject.slug}`}
              className="group inline-flex max-w-full items-center gap-2.5 rounded-full border border-hairline bg-surface p-1.5 pr-3 text-left transition-all duration-300 hover:border-strong hover:bg-elevated sm:gap-3"
            >
              <img
                src={latestProject.image}
                alt={latestProject.title}
                loading="eager"
                fetchPriority="high"
                width="44"
                height="32"
                className="h-8 w-11 shrink-0 rounded-full object-cover"
              />
              <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-ink">
                New
              </span>
              <span className="truncate text-xs text-muted sm:text-[13px]">
                <span className="font-medium text-ink">{latestProject.title}</span> — {latestProject.subtitle}
              </span>
              <span
                aria-hidden="true"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-subtle text-ink transition-transform duration-300 group-hover:rotate-45 group-hover:bg-accent group-hover:text-accent-ink"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </Container>

        {/* Continuous Hover-Pausing Editorial Project Strip */}
        <div
          data-hero-fade
          className="marquee-viewport relative border-t border-hairline bg-canvas/45 py-6 sm:py-8"
        >
          {/* Side edge fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-surface to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-surface to-transparent sm:w-20"
          />

          <div className="marquee-track gap-4 px-2 sm:gap-5">
            {marqueeItems.map((project, idx) => (
              <Link
                key={`${project.slug}-${idx}`}
                to={`/work/${project.slug}`}
                className="group relative block w-[240px] shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-hairline bg-surface transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 sm:w-[300px] lg:w-[330px]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading={idx < 4 ? 'eager' : 'lazy'}
                    decoding="async"
                    width="660"
                    height="412"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-full border border-white/15 bg-black/60 px-3 py-1.5 text-white backdrop-blur-md">
                  <span className="truncate text-xs font-medium">{project.title}</span>
                  <span className="text-[10px] text-white/75">{project.category}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
