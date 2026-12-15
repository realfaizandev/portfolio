import {
  CodeIcon,
  Compass01Icon,
  CpuIcon,
  Layers01Icon,
  PaintBoardIcon,
  SparklesIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { EASE_EDITORIAL } from '../animations/motionVariants'
import Container from '../components/common/Container'
import SectionHeader from '../components/common/SectionHeader'
import MagneticButton from '../components/ui/MagneticButton'
import { SKILL_DOMAINS } from '../data/skills'
import { cn } from '../utils/cn'

const DOMAIN_ICONS = {
  'ui-ux-design': PaintBoardIcon,
  'frontend-development': CodeIcon,
  'web-development': CpuIcon,
  'creative-development': SparklesIcon,
  'design-tools': Layers01Icon,
  'development-tools': Compass01Icon,
}

export default function SkillsOverview() {
  const [activeId, setActiveId] = useState(SKILL_DOMAINS[0].id)

  return (
    <section aria-label="Skills overview" className="py-14 sm:py-20 lg:py-24">
      <Container>
        <div data-gsap-reveal>
          <SectionHeader
            index="02"
            eyebrow="Capabilities"
            title="Design, build"
            serifAccent="& kinetic motion."
            description="Six core disciplines spanning editorial UI systems, modular React engineering, and tactile GSAP/Framer interaction."
            action={
              <MagneticButton to="/skills" variant="secondary" size="md">
                Explore Full Skills
              </MagneticButton>
            }
          />
        </div>

        {/* Mobile & Tablet Touch-First Accordion */}
        <div className="mt-10 space-y-3 lg:hidden" data-gsap-reveal>
          {SKILL_DOMAINS.map((domain) => {
            const isOpen = activeId === domain.id
            const IconData = DOMAIN_ICONS[domain.id]
            return (
              <div
                key={domain.id}
                className={cn(
                  'overflow-hidden rounded-2xl border transition-colors duration-300',
                  isOpen
                    ? 'border-strong bg-surface shadow-sm'
                    : 'border-hairline bg-surface/60',
                )}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(domain.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={cn(
                        'inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors',
                        isOpen
                          ? 'border-accent bg-accent text-accent-ink'
                          : 'border-hairline bg-elevated text-ink',
                      )}
                    >
                      <HugeiconsIcon icon={IconData} size={18} strokeWidth={1.8} />
                    </span>
                    <div>
                      <span className="block font-mono text-[10px] text-faint">{domain.index}</span>
                      <span className="text-base font-medium text-ink">{domain.title}</span>
                    </div>
                  </div>
                  <span className="rounded-full border border-hairline bg-elevated px-2.5 py-1 text-[11px] font-medium text-muted">
                    {domain.focusTag}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-4 border-t border-hairline px-5 pb-5 pt-4">
                        <p className="text-sm leading-relaxed text-muted">{domain.lead}</p>
                        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {domain.capabilities.map((cap) => (
                            <li key={cap.name} className="flex items-center gap-2 text-xs text-ink">
                              <Check className="h-3.5 w-3.5 shrink-0 text-accent" />
                              <span>{cap.name}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                          <div className="flex flex-wrap gap-1.5">
                            {domain.stack.slice(0, 4).map((item) => (
                              <span
                                key={item}
                                className="rounded-full border border-hairline bg-elevated px-2.5 py-1 text-[11px] text-muted"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                          <Link
                            to={`/skills#${domain.id}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                          >
                            <span>Deep dive</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        {/* Desktop Expanding Horizontal Discipline Panels (inspired by editorial studio tabs) */}
        <div
          role="tablist"
          aria-label="Core skill disciplines"
          className="mt-12 hidden min-h-[480px] gap-3 lg:flex"
          data-gsap-reveal
        >
          {SKILL_DOMAINS.map((domain) => {
            const isActive = activeId === domain.id
            const IconData = DOMAIN_ICONS[domain.id]

            return (
              <motion.div
                key={domain.id}
                layout
                transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                role="tab"
                tabIndex={0}
                aria-selected={isActive}
                onClick={() => setActiveId(domain.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setActiveId(domain.id)
                  }
                }}
                className={cn(
                  'relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-colors duration-300 focus-visible:outline-none',
                  isActive
                    ? 'flex-[3.4] border-strong bg-inverse text-inverse-ink'
                    : 'flex-[0.68] border-hairline bg-surface text-ink hover:border-strong hover:bg-elevated',
                )}
              >
                {isActive ? (
                  <motion.div
                    key="expanded"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.08, ease: EASE_EDITORIAL }}
                    className="flex h-full flex-col justify-between"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-accent-ink">
                        <HugeiconsIcon icon={IconData} size={22} strokeWidth={1.8} />
                      </span>
                      <div className="flex items-center gap-2 text-xs font-medium opacity-75">
                        <span className="rounded-full border border-current/20 px-3 py-1">
                          {domain.focusTag}
                        </span>
                        <span className="font-mono">
                          {domain.index} / 0{SKILL_DOMAINS.length}
                        </span>
                      </div>
                    </div>

                    <div className="my-auto space-y-3.5 py-3">
                      <h3 className="text-2xl font-medium tracking-[-0.03em] xl:text-3xl">
                        {domain.title}{' '}
                        <span className="editorial-italic font-normal text-accent">
                          · {domain.editorialAccent}
                        </span>
                      </h3>
                      <p className="max-w-lg text-sm leading-relaxed opacity-80">{domain.lead}</p>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        {domain.capabilities.map((cap) => (
                          <div key={cap.name} className="flex items-center gap-2 text-xs opacity-90">
                            <Check className="h-3.5 w-3.5 shrink-0 text-accent" />
                            <span>{cap.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-current/15 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {domain.stack.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-current/15 px-2.5 py-1 text-[11px] opacity-85"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        to={`/skills#${domain.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-ink transition-transform hover:brightness-105"
                      >
                        <span>Explore Discipline</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:rotate-45" />
                      </Link>
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex h-full flex-col items-center justify-between py-1">
                    <span className="font-mono text-xs text-faint">{domain.index}</span>
                    <span className="[writing-mode:vertical-rl] rotate-180 whitespace-nowrap text-sm font-medium tracking-tight text-muted transition-colors group-hover:text-ink">
                      {domain.title}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-elevated text-muted">
                      <HugeiconsIcon icon={IconData} size={16} strokeWidth={1.7} />
                    </span>
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
