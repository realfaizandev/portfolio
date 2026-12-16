import { Layout01Icon, PenTool02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { motion } from 'framer-motion'
import {
  SiCss,
  SiFigma,
  SiFramer,
  SiGit,
  SiGithub,
  SiGreensock,
  SiHtml5,
  SiJavascript,
  SiLinear,
  SiReact,
  SiTailwindcss,
  SiVercel,
  SiVite,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { EASE_EDITORIAL } from '../animations/motionVariants'
import BackgroundShapes from '../components/common/BackgroundShapes'
import Container from '../components/common/Container'
import SectionHeader from '../components/common/SectionHeader'
import { PROFILE } from '../data/profile'
import { STACK_GROUPS } from '../data/stack'

function ToolIcon({ icon }) {
  switch (icon) {
    case 'figma':
      return <SiFigma className="h-4 w-4" aria-hidden="true" />
    case 'figjam':
      return <HugeiconsIcon icon={Layout01Icon} size={16} strokeWidth={1.8} />
    case 'illustrator':
      return <HugeiconsIcon icon={PenTool02Icon} size={16} strokeWidth={1.8} />
    case 'react':
      return <SiReact className="h-4 w-4" aria-hidden="true" />
    case 'javascript':
      return <SiJavascript className="h-4 w-4" aria-hidden="true" />
    case 'html':
      return <SiHtml5 className="h-4 w-4" aria-hidden="true" />
    case 'css':
      return <SiCss className="h-4 w-4" aria-hidden="true" />
    case 'tailwind':
      return <SiTailwindcss className="h-4 w-4" aria-hidden="true" />
    case 'gsap':
      return <SiGreensock className="h-4 w-4" aria-hidden="true" />
    case 'framer':
      return <SiFramer className="h-4 w-4" aria-hidden="true" />
    case 'git':
      return <SiGit className="h-4 w-4" aria-hidden="true" />
    case 'github':
      return <SiGithub className="h-4 w-4" aria-hidden="true" />
    case 'vscode':
      return <VscVscode className="h-4 w-4" aria-hidden="true" />
    case 'vite':
      return <SiVite className="h-4 w-4" aria-hidden="true" />
    case 'linear':
      return <SiLinear className="h-4 w-4" aria-hidden="true" />
    case 'vercel':
      return <SiVercel className="h-4 w-4" aria-hidden="true" />
    default:
      return null
  }
}

function StackCategoryCard({ group, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: EASE_EDITORIAL }}
      className="card-editorial rounded-2xl p-5 sm:rounded-3xl"
    >
      <div className="flex items-center justify-between gap-3 border-b border-hairline pb-3.5">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#C5F43B] ring-2 ring-[#C5F43B]/35" aria-hidden="true" />
            <h3 className="text-sm font-semibold tracking-[-0.01em] text-ink">{group.category}</h3>
          </div>
          <p className="mt-0.5 text-[11px] text-muted">{group.tagline}</p>
        </div>
        <span className="rounded-full border border-hairline bg-elevated px-2.5 py-0.5 font-mono text-[10px] font-medium text-muted">
          0{group.tools.length}
        </span>
      </div>

      <ul className="mt-3.5 space-y-2">
        {group.tools.map((tool) => (
          <li
            key={tool.name}
            className="group/tool flex cursor-pointer items-center gap-3 rounded-xl border border-hairline bg-elevated/70 px-3 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-strong hover:bg-surface"
          >
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-hairline bg-surface text-ink transition-colors duration-300 group-hover/tool:border-[#C5F43B] group-hover/tool:bg-[#C5F43B] group-hover/tool:text-[#0D0F0C]">
              <ToolIcon icon={tool.icon} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold text-ink sm:text-[13px]">{tool.name}</div>
              <div className="text-[11px] leading-snug text-muted">{tool.role}</div>
            </div>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-hairline transition-colors duration-300 group-hover/tool:bg-[#C5F43B]"
            />
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export default function TechStack() {
  const leftGroups = STACK_GROUPS.filter((g) => g.wing === 'left')
  const rightGroups = STACK_GROUPS.filter((g) => g.wing === 'right')

  return (
    <section aria-label="The Stack Behind Every Launch" className="py-14 sm:py-20 lg:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[24px] border border-hairline bg-surface/80 p-5 sm:rounded-[32px] sm:p-8 lg:p-12">
          <BackgroundShapes variant="stack" />

          <div className="relative z-10">
            <SectionHeader
              index="03"
              eyebrow="Craft Ecosystem"
              title="The Stack Behind"
              serifAccent="Every Launch."
              description="Every product combines intentional design software, modern React engineering, and tactile motion tooling working together seamlessly."
              align="center"
            />

            {/* Hub-and-Spoke 3-Column Architecture on Desktop, Clean Stacked Bento on Mobile */}
            <div className="mt-10 grid grid-cols-1 gap-5 lg:mt-14 lg:grid-cols-12 lg:items-center lg:gap-6">
              {/* Left Wing: Design, Animation, Creative Tools */}
              <div className="space-y-4 lg:col-span-4">
                {leftGroups.map((group, idx) => (
                  <StackCategoryCard key={group.id} group={group} delay={idx * 0.06} />
                ))}
              </div>

              {/* Centerpiece Studio Hub (Orbital Core + Connectors) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                className="relative order-first lg:order-none lg:col-span-4"
              >
                {/* Decorative horizontal connector lines visible on desktop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-6 top-1/2 hidden h-px w-6 bg-gradient-to-r from-hairline to-[#C5F43B] lg:block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-6 top-1/2 hidden h-px w-6 bg-gradient-to-l from-hairline to-[#C5F43B] lg:block"
                />

                <div className="relative overflow-hidden rounded-[28px] border border-white/12 bg-[#0D0F0C] px-6 py-10 text-center text-[#F4F7F2] shadow-xl sm:py-12">
                  {/* Subtle radial lime glow behind hub emblem */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25"
                    style={{
                      background: 'radial-gradient(circle, rgba(197, 244, 59, 0.55) 0%, transparent 70%)',
                    }}
                  />

                  <div className="relative z-10 flex flex-col items-center">
                    {/* Rotating Orbital Emblem */}
                    <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
                      <div className="animate-orbit-slow absolute inset-0 rounded-full border border-dashed border-[#C5F43B]/55" />
                      <div className="absolute inset-2.5 rounded-full border border-white/12" />
                      <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-[#C5F43B]/45 bg-[#151913] shadow-inner">
                        <span className="editorial-italic text-2xl text-[#C5F43B]">
                          {PROFILE.monogram}
                        </span>
                        <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#A4ACA0]">
                          Studio
                        </span>
                      </div>
                      {/* Live pulse node */}
                      <span className="absolute right-2 top-3 flex h-3 w-3">
                        <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-[#C5F43B] opacity-75" />
                        <span className="relative inline-flex h-3 w-3 rounded-full bg-[#C5F43B]" />
                      </span>
                    </div>

                    <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#C5F43B] px-3.5 py-1 text-xs font-semibold text-[#0D0F0C]">
                      <span>{PROFILE.fullName}</span>
                    </div>

                    <h3 className="mt-4 text-xl font-medium tracking-[-0.02em] text-[#F4F7F2] sm:text-2xl">
                      Design-to-code <span className="editorial-italic text-[#C5F43B]">pipeline.</span>
                    </h3>

                    <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#A4ACA0]">
                      One cohesive workflow from Figma tokens to GSAP motion and production React builds — zero handoff drift.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-1.5">
                      {['Design', 'Motion', 'Frontend', 'Ship'].map((stage, i) => (
                        <span
                          key={stage}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 text-[10px] font-medium text-[#F4F7F2]/85"
                        >
                          <span className="font-mono text-[#C5F43B]">0{i + 1}</span>
                          <span>{stage}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right Wing: Frontend, Styling, Development Tools */}
              <div className="space-y-4 lg:col-span-4">
                {rightGroups.map((group, idx) => (
                  <StackCategoryCard key={group.id} group={group} delay={0.1 + idx * 0.06} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
