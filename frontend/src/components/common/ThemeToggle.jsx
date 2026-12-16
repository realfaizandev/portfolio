import { Moon02Icon, Sun03Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { motion } from 'framer-motion'
import { Monitor } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../utils/cn'

const THEME_OPTIONS = [
  {
    value: 'light',
    title: 'Light theme',
    ariaLabel: 'Always use light theme',
  },
  {
    value: 'dark',
    title: 'Dark theme',
    ariaLabel: 'Always use dark theme',
  },
  {
    value: 'system',
    title: 'System default theme',
    ariaLabel: 'Use system default theme',
  },
]

function OptionIcon({ value }) {
  if (value === 'light') {
    return <HugeiconsIcon icon={Sun03Icon} size={16} strokeWidth={1.9} />
  }
  if (value === 'dark') {
    return <HugeiconsIcon icon={Moon02Icon} size={16} strokeWidth={1.9} />
  }
  return <Monitor className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
}

export default function ThemeToggle({ className }) {
  const { theme, setTheme } = useTheme()

  return (
    <div
      role="radiogroup"
      aria-label="Theme preference"
      className={cn(
        'inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.05] p-1',
        className,
      )}
    >
      {THEME_OPTIONS.map((option) => {
        const active = theme === option.value
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={option.ariaLabel}
            title={option.title}
            onClick={() => setTheme(option.value)}
            className={cn(
              'relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline-none',
              active ? 'text-[#0D0F0C]' : 'text-[#A4ACA0] hover:text-[#F4F7F2]',
            )}
          >
            {active && (
              <motion.span
                layoutId="footer-theme-active-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[#C5F43B]"
              />
            )}
            <span className="relative z-10 inline-flex items-center justify-center">
              <OptionIcon value={option.value} />
            </span>
          </button>
        )
      })}
    </div>
  )
}
