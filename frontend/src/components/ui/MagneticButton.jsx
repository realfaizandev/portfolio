import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { springMagnetic } from '../../animations/motionVariants'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../utils/cn'

export default function MagneticButton({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  showArrow = true,
  className,
  type = 'button',
  external = false,
  ...props
}) {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, springMagnetic)
  const y = useSpring(rawY, springMagnetic)

  const handleMouseMove = (event) => {
    if (reducedMotion || !ref.current) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = ref.current.getBoundingClientRect()
    const offsetX = event.clientX - (rect.left + rect.width / 2)
    const offsetY = event.clientY - (rect.top + rect.height / 2)
    rawX.set(offsetX * 0.18)
    rawY.set(offsetY * 0.18)
  }

  const handleMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  const variants = {
    primary:
      'bg-inverse text-inverse-ink border border-transparent hover:opacity-95',
    accent:
      'bg-accent text-accent-ink border border-transparent hover:brightness-105',
    secondary:
      'bg-surface text-ink border border-hairline hover:border-strong hover:bg-elevated',
    ghost:
      'bg-transparent text-ink border border-transparent hover:bg-subtle/70',
  }

  const sizes = {
    sm: 'min-h-[40px] pl-4 pr-2.5 py-2 text-xs gap-2.5',
    md: 'min-h-[48px] pl-5 pr-2.5 py-2.5 text-sm gap-3',
    lg: 'min-h-[54px] pl-6 pr-3 py-3 text-sm sm:text-base gap-3.5',
  }

  const arrowBadgeStyles = {
    primary: 'bg-accent text-accent-ink',
    accent: 'bg-inverse text-inverse-ink',
    secondary: 'bg-subtle text-ink group-hover:bg-accent group-hover:text-accent-ink',
    ghost: 'bg-subtle text-ink',
  }

  const content = (
    <>
      <span className="whitespace-nowrap font-medium tracking-[-0.01em]">{children}</span>
      {showArrow && (
        <span
          className={cn(
            'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45',
            size === 'sm' && 'h-6 w-6',
            arrowBadgeStyles[variant],
          )}
          aria-hidden="true"
        >
          <ArrowUpRight className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} strokeWidth={2} />
        </span>
      )}
    </>
  )

  const sharedClass = cn(
    'group inline-flex cursor-pointer items-center justify-center rounded-full font-medium transition-colors duration-300 select-none',
    !showArrow && (size === 'sm' ? 'px-4' : size === 'lg' ? 'px-7' : 'px-6'),
    variants[variant],
    sizes[size],
    className,
  )

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.97 }}
      className="inline-block"
    >
      {to ? (
        <Link to={to} className={sharedClass} {...props}>
          {content}
        </Link>
      ) : href ? (
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          className={sharedClass}
          {...props}
        >
          {content}
        </a>
      ) : (
        <button type={type} onClick={onClick} className={sharedClass} {...props}>
          {content}
        </button>
      )}
    </motion.div>
  )
}
