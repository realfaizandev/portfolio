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
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react'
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
  // Default compact state: nothing expanded until hovered (desktop) or tapped (mobile)
  const [hoveredId, setHoveredId] = useState(null)
  const [mobileOpenId, setMobileOpenId] = useState(null)

  const handleToggleMobile = (id) => {
    setMobileOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section aria-label="Capabilities" className="py-14 sm:py-20 lg:py-24">
      <Container>
        <div data-gsap-reveal>
          <SectionHeader
            index="02"
            eyebrow="Capabilities"
            title="Design, build"
            serifAccent="& kinetic motion."
            description="Hover any discipline on desktop — or tap on mobile — to inspect deliverables, daily stack, and craft scope."
            action={
              <MagneticButton to="/skills" variant="secondary" size="md">
                Explore Full Skills
              </MagneticButton>
            }
          />
        </div>

        {/* Mobile & Tablet Tap-to-Expand Cards (starts compact) */}
        <div className="mt-10 space-y-3 lg:hidden" data-gsap-reveal>
          {SKILL_DOMAINS.map((domain) => {
            const isOpen = mobileOpenId === domain.id
            const IconData = DOMAIN_ICONS[domain.id]
            return (
              <div
                key={domain.id}
                className={cn(
                  'overflow-hidden rounded-2xl border transition-colors duration-300',
                  isOpen
                    ? 'border-[#0D0F0C] bg-[#0D0F0C] text-[#F4F7F2] shadow-md dark:border-white/20'
                    : 'border-hairline bg-surface text-ink',
                )}
              >
                <button
                  type="button"
                  onClick={() => handleToggleMobile(domain.id)}
                  aria-expanded={isOpen}
                  className="flex min-h-[68px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={cn(
                        'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300',
                        isOpen
                          ? 'bg-[#C5F43B] text-[#0D0F0C]'
                          : 'border border-hairline bg-elevated text-ink',
                      )}
                    >
                      <HugeiconsIcon icon={IconData} size={18} strokeWidth={1.8} />
                    </span>
                    <div>
                      <span
                        className={cn(
                          'block font-mono text-[10px]',
                          isOpen ? 'text-[#C5F43B]' : 'text-faint',
                        )}
                      >
                        {domain.index} · {domain.focusTag}
                      </span>
                      <span className="text-base font-medium">{domain.title}</span>
                    </div>
                  </div>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 shrink-0 transition-transform duration-300',
                      isOpen ? 'rotate-180 text-[#C5F43B]' : 'text-muted',
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-4 border-t border-white/12 px-5 pb-5 pt-4">
                        <p className="text-sm leading-relaxed text-[#A4ACA0]">{domain.lead}</p>
                        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {domain.capabilities.map((cap) => (
                            <li key={cap.name} className="flex items-center gap-2 text-xs text-[#F4F7F2]">
                              <Check className="h-3.5 w-3.5 shrink-0 text-[#C5F43B]" />
                              <span>{cap.name}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                          <div className="flex flex-wrap gap-1.5">
                            {domain.stack.slice(0, 4).map((item) => (
                              <span
                                key={item}
                                className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] text-[#F4F7F2]/85"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                          <Link
                            to={`/skills#${domain.id}`}
                            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full bg-[#C5F43B] px-3.5 py-1.5 text-xs font-semibold text-[#0D0F0C]"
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

        {/* Desktop Open-on-Hover Expanding Row (starts compact, restores on mouse leave) */}
        <div
          role="list"
          aria-label="Core capabilities — hover or focus any card to expand"
          onMouseLeave={() => setHoveredId(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setHoveredId(null)
            }
          }}
          className="mt-12 hidden h-[470px] gap-3 lg:flex"
          data-gsap-reveal
        >
          {SKILL_DOMAINS.map((domain) => {
            const isExpanded = hoveredId === domain.id
            const isCompressed = hoveredId !== null && !isExpanded
            const IconData = DOMAIN_ICONS[domain.id]

            return (
              <motion.article
                key={domain.id}
                role="listitem"
                layout="size"
                transition={{ duration: 0.48, ease: EASE_EDITORIAL }}
                tabIndex={0}
                aria-expanded={isExpanded}
                onMouseEnter={() => setHoveredId(domain.id)}
                onFocus={() => setHoveredId(domain.id)}
                onClick={() => setHoveredId((prev) => (prev === domain.id ? null : domain.id))}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setHoveredId((prev) => (prev === domain.id ? null : domain.id))
                  } else if (event.key === 'Escape') {
                    setHoveredId(null)
                  }
                }}
                className={cn(
                  'group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border transition-colors duration-300 focus-visible:outline-none',
                  isExpanded
                    ? 'flex-[3.4] border-[#0D0F0C] bg-[#0D0F0C] p-6 text-[#F4F7F2] shadow-xl dark:border-white/20'
                    : isCompressed
                      ? 'flex-[0.6] border-hairline bg-surface p-4 text-ink hover:border-strong'
                      : 'flex-1 border-hairline bg-surface p-5 text-ink hover:border-strong',
                )}
              >
                {isExpanded ? (
                  <motion.div
                    key="expanded-content"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.08, ease: EASE_EDITORIAL }}
                    className="flex h-full flex-col justify-between"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C5F43B] text-[#0D0F0C]">
                        <HugeiconsIcon icon={IconData} size={22} strokeWidth={1.8} />
                      </span>
                      <div className="flex items-center gap-2 text-xs font-medium text-[#A4ACA0]">
                        <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[#F4F7F2]">
                          {domain.focusTag}
                        </span>
                        <span className="font-mono text-[#C5F43B]">
                          {domain.index} / 0{SKILL_DOMAINS.length}
                        </span>
                      </div>
                    </div>

                    <div className="my-auto space-y-3.5 py-3">
                      <h3 className="text-2xl font-medium tracking-[-0.03em] text-[#F4F7F2] xl:text-3xl">
                        {domain.title}{' '}
                        <span className="editorial-italic font-normal text-[#C5F43B]">
                          · {domain.editorialAccent}
                        </span>
                      </h3>
                      <p className="max-w-lg text-sm leading-relaxed text-[#A4ACA0]">
                        {domain.lead}
                      </p>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        {domain.capabilities.map((cap) => (
                          <div
                            key={cap.name}
                            className="flex items-center gap-2 text-xs text-[#F4F7F2]/90"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#C5F43B]" />
                            <span>{cap.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {domain.stack.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] text-[#F4F7F2]/85"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        to={`/skills#${domain.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="group/btn inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[#C5F43B] px-4 py-2 text-xs font-semibold text-[#0D0F0C] transition-transform hover:brightness-105"
                      >
                        <span>Explore Discipline</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:rotate-45" />
                      </Link>
                    </div>
                  </motion.div>
                ) : isCompressed ? (
                  <div className="flex h-full flex-col items-center justify-between py-2">
                    <span className="font-mono text-xs text-faint">{domain.index}</span>
                    <span className="[writing-mode:vertical-rl] rotate-180 whitespace-nowrap text-sm font-medium tracking-tight text-muted transition-colors group-hover:text-ink">
                      {domain.title}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-elevated text-muted">
                      <HugeiconsIcon icon={IconData} size={16} strokeWidth={1.7} />
                    </span>
                  </div>
                ) : (
                  /* Default Compact State (all 6 visible & balanced before hover) */
                  <motion.div
                    key="compact-default"
                    initial={{ opacity: 0.7 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-full flex-col justify-between"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-hairline bg-elevated text-ink transition-colors group-hover:border-[#C5F43B] group-hover:bg-[#C5F43B] group-hover:text-[#0D0F0C]">
                        <HugeiconsIcon icon={IconData} size={18} strokeWidth={1.8} />
                      </span>
                      <span className="font-mono text-xs text-faint">{domain.index}</span>
                    </div>

                    <div className="space-y-2.5 py-4">
                      <span className="inline-block rounded-full bg-accent-soft px-2.5 py-0.5 text-[10px] font-semibold text-accent-text">
                        {domain.focusTag}
                      </span>
                      <h3 className="text-lg font-medium leading-snug tracking-[-0.02em] text-ink">
                        {domain.title}
                      </h3>
                      <p className="editorial-italic text-base text-accent-text">
                        {domain.editorialAccent}
                      </p>
                      <p className="line-clamp-3 text-xs leading-relaxed text-muted">
                        {domain.shortDesc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-hairline pt-3 text-[11px] font-medium text-muted">
                      <span>Hover to open</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-ink transition-transform group-hover:rotate-45" />
                    </div>
                  </motion.div>
                )}
              </motion.article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
