import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../utils/cn'

export default function CustomCursor() {
  const reducedMotion = useReducedMotion()
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(pointer: fine)').matches
  })
  const [visible, setVisible] = useState(false)
  const [label, setLabel] = useState('')
  const [interactive, setInteractive] = useState(false)

  useEffect(() => {
    if (!enabled || reducedMotion) return

    document.documentElement.classList.add('custom-cursor-active')

    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let rafId = 0

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18
      ringY += (mouseY - ringY) * 0.18

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      }
      rafId = window.requestAnimationFrame(animate)
    }

    const onMove = (event) => {
      mouseX = event.clientX
      mouseY = event.clientY
      setVisible(true)

      const target = event.target instanceof Element ? event.target : null
      const cursorZone = target?.closest('[data-cursor]')
      if (cursorZone) {
        setLabel(cursorZone.getAttribute('data-cursor') || '')
        setInteractive(true)
        return
      }
      setLabel('')
      const clickable = target?.closest('a, button, input, textarea, select, [role="button"], [role="tab"]')
      setInteractive(Boolean(clickable))
    }

    const onLeave = () => setVisible(false)
    const onPointerDown = () => {
      setLabel('')
      setInteractive(false)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    rafId = window.requestAnimationFrame(animate)

    return () => {
      document.documentElement.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('mouseleave', onLeave)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [enabled, reducedMotion])

  if (!enabled || reducedMotion) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden md:block">
      <div
        ref={dotRef}
        className={cn(
          'fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-accent transition-opacity duration-200 will-change-transform',
          visible ? 'opacity-100' : 'opacity-0',
          label && 'opacity-0',
        )}
      />
      <div
        ref={ringRef}
        className={cn(
          'fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,margin,opacity,background-color,border-color] duration-200 ease-out will-change-transform',
          visible ? 'opacity-100' : 'opacity-0',
          label
            ? '-ml-9 -mt-9 h-[72px] w-[72px] border-accent bg-inverse/92 text-inverse-ink shadow-lg'
            : interactive
              ? '-ml-5 -mt-5 h-10 w-10 border-accent/80 bg-accent/10'
              : '-ml-4 -mt-4 h-8 w-8 border-strong/70 bg-transparent',
        )}
      >
        {label && (
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em]">{label}</span>
        )}
      </div>
    </div>
  )
}
