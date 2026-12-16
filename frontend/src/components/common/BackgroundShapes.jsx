import { cn } from '../../utils/cn'

/**
 * Pure CSS + lightweight inline SVG subtle background patterns & abstract shapes.
 * Zero horizontal overflow, ultra-low opacity, never reduces text readability.
 */
export default function BackgroundShapes({ variant = 'page', className }) {
  if (variant === 'hero') {
    return (
      <div
        aria-hidden="true"
        className={cn('pointer-events-none absolute inset-0 overflow-hidden select-none', className)}
      >
        {/* Top-left soft organic lime glow */}
        <div
          className="absolute -left-24 -top-24 h-72 w-72 rounded-full opacity-35 dark:opacity-15 sm:h-96 sm:w-96"
          style={{
            background: 'radial-gradient(circle, rgba(197, 244, 59, 0.45) 0%, transparent 70%)',
          }}
        />
        {/* Bottom-right soft lime organic wash */}
        <div
          className="absolute -bottom-28 -right-24 h-72 w-72 rounded-full opacity-30 dark:opacity-12 sm:h-96 sm:w-96"
          style={{
            background: 'radial-gradient(circle, rgba(197, 244, 59, 0.42) 0%, transparent 70%)',
          }}
        />
        {/* Delicate concentric geometric rings */}
        <svg
          className="absolute -right-24 -top-24 h-[340px] w-[340px] text-ink/[0.045] sm:h-[460px] sm:w-[460px]"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="200" cy="200" r="185" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="200" cy="200" r="130" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="200" r="76" stroke="#C5F43B" strokeOpacity="0.35" strokeWidth="1" />
        </svg>
        {/* Minimal architectural corner crosshairs */}
        <div className="absolute left-6 top-6 hidden text-[11px] font-mono text-faint/40 sm:block">+</div>
        <div className="absolute right-6 top-6 hidden text-[11px] font-mono text-faint/40 sm:block">+</div>
      </div>
    )
  }

  if (variant === 'stack') {
    return (
      <div
        aria-hidden="true"
        className={cn('pointer-events-none absolute inset-0 overflow-hidden select-none', className)}
      >
        <div className="bg-subtle-grid absolute inset-0 opacity-75" />
        <div
          className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 dark:opacity-12"
          style={{
            background: 'radial-gradient(circle, rgba(197, 244, 59, 0.42) 0%, transparent 68%)',
          }}
        />
        <svg
          className="absolute left-1/2 top-1/2 hidden h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 text-ink/[0.05] lg:block"
          viewBox="0 0 520 520"
          fill="none"
        >
          <circle cx="260" cy="260" r="240" stroke="currentColor" strokeWidth="1" strokeDasharray="5 7" />
          <circle cx="260" cy="260" r="175" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
    )
  }

  // Global ambient page layer (mesh gradient + very subtle abstract geometric accents)
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none fixed inset-0 z-0 overflow-hidden select-none', className)}
    >
      <div className="bg-mesh-canvas absolute inset-0" />

      {/* Subtle geometric diagonal hairline accents */}
      <svg
        className="absolute left-0 top-0 h-full w-full opacity-[0.38] dark:opacity-[0.22]"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
        fill="none"
      >
        <circle cx="120" cy="140" r="220" stroke="var(--grid-line)" strokeWidth="1" />
        <circle cx="1340" cy="720" r="260" stroke="var(--grid-line)" strokeWidth="1" />
        <line x1="0" y1="300" x2="1440" y2="300" stroke="var(--grid-line)" strokeWidth="0.75" strokeDasharray="6 10" />
      </svg>
    </div>
  )
}
