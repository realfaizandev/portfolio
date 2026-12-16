import {
  CodeIcon,
  Compass01Icon,
  CpuIcon,
  Layers01Icon,
  PaintBoardIcon,
  SparklesIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Check } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { registerScrollReveals } from '../animations/gsapAnimations'
import PageTransition from '../components/animations/PageTransition'
import Container from '../components/common/Container'
import SkillVisual from '../components/ui/SkillVisual'
import SpotlightCard from '../components/ui/SpotlightCard'
import { PROFILE } from '../data/profile'
import { SKILL_DOMAINS } from '../data/skills'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import ContactCTA from '../sections/ContactCTA'
import { cn } from '../utils/cn'

const DOMAIN_ICONS = {
  'ui-ux-design': PaintBoardIcon,
  'frontend-development': CodeIcon,
  'web-development': CpuIcon,
  'creative-development': SparklesIcon,
  'design-tools': Layers01Icon,
  'development-tools': Compass01Icon,
}

export default function Skills() {
  const pageRef = useRef(null)

  useDocumentMeta({
    title: `Skills & Craft — ${PROFILE.fullName}`,
    description:
      'Explore dedicated disciplines across UI/UX Design, Frontend Development, Web Development, Creative Development, Design Tools, and Development Tools.',
  })

  useEffect(() => {
    return registerScrollReveals(pageRef.current)
  }, [])

  const scrollToDomain = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* Editorial Intro */}
        <section className="pb-8 pt-8 sm:pb-12 sm:pt-12">
          <Container>
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-xs font-medium text-muted">
                <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-accent-ink">
                  Capabilities
                </span>
                <span>6 Dedicated Disciplines</span>
              </div>

              <h1 className="text-[clamp(2.4rem,6.4vw,4.7rem)] font-medium leading-[1.03] tracking-[-0.035em] text-ink">
                Craft, systems &{' '}
                <span className="editorial-italic font-normal text-accent-text">technical depth.</span>
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                Rather than flattening expertise into arbitrary percentage bars, every core skill
                below has its own dedicated showcase — complete with interactive previews,
                real deliverables, and daily production tools.
              </p>
            </div>

            {/* Quick-Jump Discipline Index */}
            <nav
              aria-label="Jump to skill section"
              className="mt-8 flex flex-wrap gap-2 border-y border-hairline py-4"
            >
              {SKILL_DOMAINS.map((domain) => (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => scrollToDomain(domain.id)}
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-strong hover:text-ink"
                >
                  <span className="font-mono text-[10px] font-semibold text-accent-text">{domain.index}</span>
                  <span>{domain.title}</span>
                </button>
              ))}
            </nav>
          </Container>
        </section>

        {/* 6 Dedicated Full-Width Skill Sections */}
        <div className="space-y-10 pb-8 sm:space-y-14 lg:space-y-16">
          {SKILL_DOMAINS.map((domain, idx) => {
            const IconData = DOMAIN_ICONS[domain.id]
            const reverseDesktop = idx % 2 === 1

            return (
              <section
                key={domain.id}
                id={domain.id}
                aria-labelledby={`heading-${domain.id}`}
                className="scroll-mt-24 sm:scroll-mt-28"
              >
                <Container>
                  <div
                    data-gsap-reveal
                    className="rounded-[24px] border border-hairline bg-surface p-5 sm:rounded-[32px] sm:p-8 lg:p-10"
                  >
                    {/* Section Top Meta Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-5">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-accent-ink">
                          <HugeiconsIcon icon={IconData} size={20} strokeWidth={1.8} />
                        </span>
                        <div>
                          <span className="block font-mono text-[11px] text-faint">
                            Discipline {domain.index} / 0{SKILL_DOMAINS.length}
                          </span>
                          <h2
                            id={`heading-${domain.id}`}
                            className="text-2xl font-medium tracking-[-0.03em] text-ink sm:text-3xl"
                          >
                            {domain.title}{' '}
                            <span className="editorial-italic font-normal text-accent-text">
                              — {domain.editorialAccent}
                            </span>
                          </h2>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-ink">
                          {domain.focusTag}
                        </span>
                        <span className="rounded-full border border-hairline bg-elevated px-3 py-1 text-xs text-muted">
                          {domain.experienceNote}
                        </span>
                      </div>
                    </div>

                    {/* Main Split Grid: Narrative + Interactive Visual Showcase */}
                    <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center lg:gap-8">
                      <div
                        className={cn(
                          'flex flex-col justify-between gap-6 lg:col-span-6',
                          reverseDesktop && 'lg:order-2',
                        )}
                      >
                        <p className="text-base leading-relaxed text-ink/90 sm:text-lg">
                          {domain.lead}
                        </p>

                        {/* 4 Capabilities Cards */}
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {domain.capabilities.map((cap) => (
                            <SpotlightCard key={cap.name} className="bg-elevated p-4">
                              <h3 className="text-sm font-medium text-ink">{cap.name}</h3>
                              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                                {cap.detail}
                              </p>
                            </SpotlightCard>
                          ))}
                        </div>

                        {/* Deliverables & Stack Footer */}
                        <div className="space-y-4 border-t border-hairline pt-5">
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-faint">
                              Deliverables:
                            </span>
                            {domain.deliverables.map((item) => (
                              <span key={item} className="inline-flex items-center gap-1.5 text-xs text-ink">
                                <Check className="h-3.5 w-3.5 text-accent-text" />
                                {item}
                              </span>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {domain.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-full border border-hairline bg-canvas px-3 py-1 text-[11px] font-medium text-muted"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Dedicated Interactive / Visual Micro-Showcase */}
                      <div
                        className={cn(
                          'lg:col-span-6',
                          reverseDesktop && 'lg:order-1',
                        )}
                      >
                        <SkillVisual type={domain.visualType} />
                      </div>
                    </div>
                  </div>
                </Container>
              </section>
            )
          })}
        </div>

        <ContactCTA />
      </div>
    </PageTransition>
  )
}
