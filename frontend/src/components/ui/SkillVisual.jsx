import { BrushIcon, Layers01Icon, PenTool02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { motion } from 'framer-motion'
import { Play, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import {
  SiFigma,
  SiFramer,
  SiGit,
  SiGreensock,
  SiJavascript,
  SiLinear,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiVercel,
  SiVite,
} from 'react-icons/si'
import { PROFILE } from '../../data/profile'
import { cn } from '../../utils/cn'

function GridSystemVisual() {
  const [showGuides, setShowGuides] = useState(true)
  const [density, setDensity] = useState('editorial')

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-hairline bg-elevated p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
          Interactive Grid & Token Spec
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowGuides((v) => !v)}
            className={cn(
              'rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors',
              showGuides
                ? 'border-strong bg-accent text-accent-ink'
                : 'border-hairline bg-surface text-muted hover:text-ink',
            )}
          >
            {showGuides ? '12-Col Guides: On' : 'Guides: Off'}
          </button>
          <button
            type="button"
            onClick={() => setDensity((d) => (d === 'editorial' ? 'compact' : 'editorial'))}
            className="rounded-full border border-hairline bg-surface px-2.5 py-1 text-[11px] font-medium text-muted transition-colors hover:border-strong hover:text-ink"
          >
            {density === 'editorial' ? 'Editorial Scale' : 'Compact UI'}
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-hairline bg-canvas p-4 sm:p-5">
        {showGuides && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid grid-cols-6 gap-2 px-4 opacity-40"
          >
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="h-full border-x border-dashed border-accent/40 bg-accent/[0.03]" />
            ))}
          </div>
        )}

        <div className={cn('relative z-10 transition-all duration-300', density === 'editorial' ? 'space-y-4' : 'space-y-2.5')}>
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-accent-ink">
              Token / Display
            </span>
            <span className="text-[11px] text-faint">clamp(2.4rem, 5vw, 4.5rem)</span>
          </div>

          <p className={cn('leading-[1.08] text-ink transition-all duration-300', density === 'editorial' ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl')}>
            Optical harmony meets <span className="editorial-italic text-accent-text">purposeful hierarchy.</span>
          </p>

          <div className="grid grid-cols-3 gap-2 pt-1">
            {[
              { token: 'Canvas', hex: 'bg-canvas' },
              { token: 'Surface', hex: 'bg-surface' },
              { token: 'Accent', hex: 'bg-accent' },
            ].map((swatch) => (
              <div key={swatch.token} className="flex items-center gap-2 rounded-lg border border-hairline bg-surface px-2.5 py-1.5">
                <span className={cn('h-3.5 w-3.5 rounded-full border border-strong', swatch.hex)} />
                <span className="text-[11px] font-medium text-muted">{swatch.token}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ComponentTreeVisual() {
  const [variant, setVariant] = useState('elevated')
  const [interactive, setInteractive] = useState(true)

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-hairline bg-elevated p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
          Live JSX Prop Sandbox
        </span>
        <div className="flex items-center gap-1.5">
          {['elevated', 'accent'].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setVariant(v)}
              className={cn(
                'rounded-full border px-2.5 py-1 text-[11px] font-medium capitalize transition-colors',
                variant === v
                  ? 'border-strong bg-accent text-accent-ink'
                  : 'border-hairline bg-surface text-muted hover:text-ink',
              )}
            >
              {v}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setInteractive((i) => !i)}
            className="rounded-full border border-hairline bg-surface px-2.5 py-1 text-[11px] font-medium text-muted hover:text-ink"
          >
            badge={String(interactive)}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-hairline bg-canvas p-3.5 text-[11px] leading-relaxed text-muted">
          <div className="mb-2 flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-faint">
            <SiReact className="h-3.5 w-3.5 text-accent-text" />
            <span>ProjectCard.jsx</span>
          </div>
          <pre className="overflow-x-auto font-mono text-[11px] text-ink/90">
{`<EditorialCard
  surface="${variant}"
  showBadge={${interactive}}
  responsive="mobile-first"
/>`}
          </pre>
        </div>

        <motion.div
          layout
          className={cn(
            'flex flex-col justify-between rounded-xl border p-3.5 transition-colors duration-300',
            variant === 'accent'
              ? 'border-accent/50 bg-accent-soft text-ink'
              : 'border-hairline bg-surface text-ink',
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium">Rendered Output</span>
            {interactive && (
              <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-ink">
                Live
              </span>
            )}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted">
            Zero-duplication JSX primitives driven by semantic tokens.
          </p>
        </motion.div>
      </div>
    </div>
  )
}

function VitalsTelemetryVisual() {
  const metrics = [
    { label: 'Performance', score: '99', pct: 99 },
    { label: 'Accessibility', score: '100', pct: 100 },
    { label: 'Best Practices', score: '100', pct: 100 },
    { label: 'SEO', score: '100', pct: 100 },
  ]

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-hairline bg-elevated p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
          Core Web Vitals Benchmark
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-live">
          <span className="h-1.5 w-1.5 rounded-full bg-live" />
          Sub-1s Paint
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {metrics.map((m) => {
          const radius = 20
          const circ = 2 * Math.PI * radius
          const dashOffset = circ - (m.pct / 100) * circ
          return (
            <div
              key={m.label}
              className="flex flex-col items-center justify-center rounded-xl border border-hairline bg-canvas p-3 text-center"
            >
              <svg className="h-12 w-12 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
                <circle
                  cx="24"
                  cy="24"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className="text-hairline"
                />
                <circle
                  cx="24"
                  cy="24"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeDasharray={circ}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  className="text-accent-text"
                />
              </svg>
              <span className="-mt-8 mb-3 text-xs font-semibold text-ink">{m.score}</span>
              <span className="text-[10px] font-medium text-muted">{m.label}</span>
            </div>
          )
        })}
      </div>

      <div className="rounded-xl border border-hairline bg-canvas px-4 py-3">
        <div className="mb-1.5 flex items-center justify-between text-[11px]">
          <span className="text-muted">Bundle & Frame Stability</span>
          <span className="font-medium text-ink">60 fps · 0.00 CLS</span>
        </div>
        <svg viewBox="0 0 320 44" className="h-9 w-full overflow-visible" aria-hidden="true">
          <path
            d="M 4 36 C 54 34, 78 24, 128 20 C 176 16, 224 12, 316 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="animate-draw-line text-accent-text"
          />
          <circle cx="316" cy="6" r="3.5" className="fill-accent-text" />
        </svg>
      </div>
    </div>
  )
}

function MotionLabVisual() {
  const curves = {
    editorial: {
      label: 'Editorial',
      bezier: 'cubic-bezier(0.22, 1, 0.36, 1)',
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
      path: 'M 8 52 C 36 8, 60 8, 132 8',
    },
    spring: {
      label: 'Tactile Spring',
      bezier: 'stiffness: 280, damping: 22',
      transition: { type: 'spring', stiffness: 280, damping: 22 },
      path: 'M 8 52 C 30 4, 65 18, 132 8',
    },
    snappy: {
      label: 'Precision',
      bezier: 'cubic-bezier(0.16, 1, 0.3, 1)',
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
      path: 'M 8 52 C 20 8, 45 8, 132 8',
    },
  }

  const [activeCurve, setActiveCurve] = useState('editorial')
  const [toggled, setToggled] = useState(false)

  const current = curves[activeCurve]

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-hairline bg-elevated p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
          Interactive Motion Easing Lab
        </span>
        <button
          type="button"
          onClick={() => setToggled((t) => !t)}
          className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold text-accent-ink transition-transform active:scale-95"
        >
          {toggled ? <RotateCcw className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          Trigger Motion
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {Object.entries(curves).map(([key, item]) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setActiveCurve(key)
              setToggled((t) => !t)
            }}
            className={cn(
              'rounded-full border px-3 py-1 text-[11px] font-medium transition-colors',
              activeCurve === key
                ? 'border-strong bg-accent text-accent-ink'
                : 'border-hairline bg-surface text-muted hover:text-ink',
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="space-y-3 rounded-xl border border-hairline bg-canvas p-4">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-mono text-muted">{current.bezier}</span>
          <svg viewBox="0 0 140 60" className="h-9 w-24 text-accent-text" aria-hidden="true">
            <path d={current.path} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </div>

        <div className="relative h-11 overflow-hidden rounded-full border border-hairline bg-surface p-1.5">
          <motion.div
            animate={{ x: toggled ? 'calc(100% - 2px)' : '0%' }}
            transition={current.transition}
            className="flex h-full w-1/2 items-center justify-center rounded-full bg-inverse text-[11px] font-semibold text-inverse-ink"
          >
            {current.label}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

function DesignToolkitVisual() {
  const tools = [
    { name: 'Figma', keycap: '⌘K', role: 'UI & Variables', icon: <SiFigma className="h-4 w-4" /> },
    { name: 'Framer', keycap: '⇧P', role: 'Interaction Studies', icon: <SiFramer className="h-4 w-4" /> },
    { name: 'Vector Craft', keycap: 'P', role: 'Icons & Monograms', icon: <HugeiconsIcon icon={PenTool02Icon} size={17} /> },
    { name: 'Art Direction', keycap: 'B', role: 'Color & Framing', icon: <HugeiconsIcon icon={BrushIcon} size={17} /> },
    { name: 'Motion Specs', keycap: 'E', role: 'Curves & Timing', icon: <HugeiconsIcon icon={Layers01Icon} size={17} /> },
    { name: 'Linear', keycap: 'C', role: 'Product Sprints', icon: <SiLinear className="h-4 w-4" /> },
  ]

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-hairline bg-elevated p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
          Studio Design Suite
        </span>
        <span className="text-[11px] text-faint">Zero-friction handoff</span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {tools.map((tool) => (
          <div
            key={tool.name}
            className="group flex flex-col justify-between rounded-xl border border-hairline bg-canvas p-3 transition-colors hover:border-strong"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface text-ink transition-colors group-hover:bg-accent group-hover:text-accent-ink">
                {tool.icon}
              </span>
              <kbd className="rounded border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[10px] text-faint">
                {tool.keycap}
              </kbd>
            </div>
            <div className="mt-3">
              <div className="text-xs font-medium text-ink">{tool.name}</div>
              <div className="text-[10px] text-muted">{tool.role}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function DevHubVisual() {
  const stackNodes = [
    { name: 'React 19', icon: <SiReact className="h-4 w-4" /> },
    { name: 'JavaScript', icon: <SiJavascript className="h-4 w-4" /> },
    { name: 'Tailwind v4', icon: <SiTailwindcss className="h-4 w-4" /> },
    { name: 'GSAP', icon: <SiGreensock className="h-4 w-4" /> },
    { name: 'Vite 8', icon: <SiVite className="h-4 w-4" /> },
    { name: 'Git', icon: <SiGit className="h-4 w-4" /> },
    { name: 'Node.js', icon: <SiNodedotjs className="h-4 w-4" /> },
    { name: 'Vercel', icon: <SiVercel className="h-4 w-4" /> },
  ]

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-hairline bg-elevated p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
          Production Build Ecosystem
        </span>
        <span className="text-[11px] font-medium text-accent-text">HMR · Modular · Edge</span>
      </div>

      <div className="relative flex flex-col items-center justify-center gap-4 rounded-xl border border-hairline bg-canvas p-4 sm:p-5">
        <div className="relative flex h-16 w-16 items-center justify-center">
          <div className="animate-orbit-slow absolute inset-0 rounded-full border border-dashed border-accent/50" />
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-strong bg-inverse text-xs font-semibold tracking-wider text-accent">
            {PROFILE.monogram}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {stackNodes.map((node) => (
            <div
              key={node.name}
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 py-2 text-xs text-ink transition-colors hover:border-strong"
            >
              <span className="shrink-0 text-accent-text">{node.icon}</span>
              <span className="whitespace-nowrap text-xs font-medium">{node.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function SkillVisual({ type }) {
  switch (type) {
    case 'grid-system':
      return <GridSystemVisual />
    case 'component-tree':
      return <ComponentTreeVisual />
    case 'vitals-telemetry':
      return <VitalsTelemetryVisual />
    case 'motion-lab':
      return <MotionLabVisual />
    case 'design-toolkit':
      return <DesignToolkitVisual />
    case 'dev-hub':
      return <DevHubVisual />
    default:
      return null
  }
}
