import { useEffect, useState } from 'react'

export function useScrollPosition(threshold = 48) {
  const [state, setState] = useState({
    y: 0,
    scrolled: false,
    progress: 0,
  })

  useEffect(() => {
    let rafId = 0

    const update = () => {
      rafId = 0
      const y = window.scrollY || 0
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0
      setState({
        y,
        scrolled: y > threshold,
        progress,
      })
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [threshold])

  return state
}
