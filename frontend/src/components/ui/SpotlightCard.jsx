import { useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../utils/cn'

/**
 * 21st.dev-inspired pointer-tracking radial spotlight card.
 * Keeps motion subtle and GPU-friendly without distracting glow clutter.
 */
export default function SpotlightCard({ children, className, as: Component = 'div', ...props }) {
  const cardRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false })

  const handleMouseMove = (event) => {
    if (reducedMotion || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setCoords({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    })
  }

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }))
  }

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'card-editorial relative overflow-hidden rounded-2xl sm:rounded-3xl',
        className,
      )}
      {...props}
    >
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(440px circle at ${coords.x}px ${coords.y}px, var(--spotlight-color), transparent 65%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  )
}
