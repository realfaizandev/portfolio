import { Compass01Icon, FlashIcon, Layers01Icon, SparklesIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { MapPin } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { registerScrollReveals } from '../animations/gsapAnimations'
import PageTransition from '../components/animations/PageTransition'
import Container from '../components/common/Container'
import SectionHeader from '../components/common/SectionHeader'
import MagneticButton from '../components/ui/MagneticButton'
import SpotlightCard from '../components/ui/SpotlightCard'
import { PROFILE } from '../data/profile'
import { SKILL_DOMAINS } from '../data/skills'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import ContactCTA from '../sections/ContactCTA'

const PROBLEM_SOLVING_STEPS = [
  {
    index: '01',
    icon: Compass01Icon,
    title: 'Understand the Real Constraint',
    description:
      'Before opening Figma or VS Code, I clarify user friction, product positioning, and technical constraints so we solve the right problem first.',
  },
  {
    index: '02',
    icon: Layers01Icon,
    title: 'Design Mobile-First Systems',
    description:
      'I establish a clean typographic hierarchy, spacing scale, and semantic token architecture starting on small screens and expanding gracefully upward.',
  },
  {
    index: '03',
    icon: SparklesIcon,
    title: 'Prototype Real Interaction Early',
    description:
      'Static mocks hide layout bugs and awkward timing. I test real hover curves, focus states, and scroll pacing directly in the browser early.',
  },
  {
    index: '04',
    icon: FlashIcon,
    title: 'Refine Performance & Craft',
    description:
      'Every launch undergoes bundle auditing, image optimization, keyboard navigation verification, and reduced-motion checks until it feels effortless.',
  },
]

export default function About() {
  const pageRef = useRef(null)

  useDocumentMeta({
    title: `About — ${PROFILE.fullName}`,
    description:
      'Learn about Faizan Ali’s background, design and engineering philosophy, problem-solving process, and studio toolkit.',
  })

  useEffect(() => {
    return registerScrollReveals(pageRef.current)
  }, [])

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* Personal Editorial Intro + Studio Portrait */}
        <section className="pb-12 pt-8 sm:pb-16 sm:pt-12">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="space-y-6 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-xs font-medium text-muted">
                  <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-accent-ink">
                    About
                  </span>
                  <span>{PROFILE.role}</span>
                </div>

                <h1 className="text-[clamp(2.4rem,6.4vw,4.7rem)] font-medium leading-[1.03] tracking-[-0.035em] text-ink">
                  Designing with restraint, engineering with{' '}
                  <span className="editorial-italic font-normal text-accent-text">curiosity.</span>
                </h1>

                <p className="text-base font-medium leading-relaxed text-ink/95 sm:text-lg">
                  I&apos;m {PROFILE.fullName} — an independent creative developer and design engineer
                  focused on thoughtful digital products, editorial websites, and tactile motion.
                </p>

                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  My work lives at the intersection of visual taste and frontend engineering. I
                  started out obsessed with Swiss editorial typography and industrial design — and
                  quickly realized the best way to protect design quality was to engineer the
                  production React interfaces myself.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <MagneticButton to="/work" variant="primary" size="md">
                    View Selected Work
                  </MagneticButton>
                  <MagneticButton to="/contact" variant="secondary" size="md">
                    Get in Touch
                  </MagneticButton>
                </div>
              </div>

              {/* Editorial Framed Studio Portrait */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-[24px] border border-hairline bg-surface p-3 sm:rounded-[30px]">
                  <div className="overflow-hidden rounded-[18px] sm:rounded-[22px]">
                    <img
                      src={PROFILE.portrait}
                      alt={`${PROFILE.fullName} working at a minimalist oak desk in natural window light`}
                      width="900"
                      height="1200"
                      className="aspect-[4/5] w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-3.5 text-xs text-muted">
                    <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                      <MapPin className="h-3.5 w-3.5 text-accent-text" />
                      {PROFILE.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-live">
                      <span className="h-1.5 w-1.5 rounded-full bg-live" />
                      Open for Q1 2027
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Philosophy Section */}
        <section aria-label="Design and development philosophy" className="py-12 sm:py-16 lg:py-20">
          <Container>
            <div data-gsap-reveal>
              <SectionHeader
                index="01"
                eyebrow="Philosophy"
                title="Principles that guide"
                serifAccent="every pixel."
              />
            </div>

            <div data-gsap-stagger className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {PROFILE.philosophy.map((item) => (
                <div key={item.index} data-gsap-item>
                  <SpotlightCard className="h-full p-6 sm:p-7">
                    <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent-ink">
                      {item.index}
                    </span>
                    <h3 className="mt-4 text-xl font-medium tracking-[-0.02em] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Approach to Solving Problems */}
        <section aria-label="Approach to solving problems" className="py-12 sm:py-16 lg:py-20">
          <Container>
            <div data-gsap-reveal>
              <SectionHeader
                index="02"
                eyebrow="Approach"
                title="How I turn complexity"
                serifAccent="into clarity."
                description="A calm, iterative workflow built around transparent communication, real browser prototypes, and performance discipline."
              />
            </div>

            <div data-gsap-stagger className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {PROBLEM_SOLVING_STEPS.map((step) => (
                <div key={step.index} data-gsap-item>
                  <SpotlightCard className="h-full p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-accent-ink">
                        <HugeiconsIcon icon={step.icon} size={20} strokeWidth={1.7} />
                      </span>
                      <span className="font-mono text-xs text-faint">Step {step.index}</span>
                    </div>
                    <h3 className="mt-5 text-lg font-medium text-ink sm:text-xl">{step.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">{step.description}</p>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Professional Background / Experience */}
        <section aria-label="Professional background" className="py-12 sm:py-16 lg:py-20">
          <Container>
            <div
              data-gsap-reveal
              className="rounded-[24px] border border-hairline bg-surface p-6 sm:rounded-[32px] sm:p-10"
            >
              <SectionHeader
                index="03"
                eyebrow="Background"
                title="Experience &"
                serifAccent="milestones."
              />

              <div className="mt-10 divide-y divide-hairline">
                {PROFILE.experience.map((item) => (
                  <div
                    key={item.period}
                    className="grid grid-cols-1 gap-3 py-6 first:pt-0 last:pb-0 md:grid-cols-12 md:gap-6"
                  >
                    <div className="font-mono text-xs font-semibold text-accent-text md:col-span-3 md:pt-1">
                      {item.period}
                    </div>
                    <div className="space-y-1.5 md:col-span-9">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <h3 className="text-lg font-medium text-ink">{item.role}</h3>
                        <span className="editorial-italic text-lg text-muted">@ {item.company}</span>
                      </div>
                      <p className="max-w-2xl text-sm leading-relaxed text-muted">{item.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* Tools & Technologies Summary */}
        <section aria-label="Tools and technologies" className="py-12 sm:py-16">
          <Container>
            <div data-gsap-reveal>
              <SectionHeader
                index="04"
                eyebrow="Toolkit"
                title="Tools & technologies"
                serifAccent="I rely on."
                action={
                  <MagneticButton to="/skills" variant="secondary" size="md">
                    Explore Interactive Skills
                  </MagneticButton>
                }
              />
            </div>

            <div data-gsap-stagger className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SKILL_DOMAINS.map((domain) => (
                <div key={domain.id} data-gsap-item>
                  <div className="h-full rounded-2xl border border-hairline bg-surface p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-ink">{domain.title}</h3>
                      <span className="font-mono text-[11px] font-semibold text-accent-text">{domain.index}</span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {domain.stack.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-hairline bg-elevated px-3 py-1 text-xs text-muted"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <ContactCTA />
      </div>
    </PageTransition>
  )
}
