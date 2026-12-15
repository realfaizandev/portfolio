import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Editorial hero entrance animation using GSAP context for safe React StrictMode cleanup.
 */
export function runHeroEntrance(containerEl) {
  if (!containerEl || prefersReducedMotion()) return () => {}

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.from('[data-hero-badge]', {
      y: 16,
      opacity: 0,
      duration: 0.6,
    })
      .from(
        '[data-hero-line]',
        {
          yPercent: 105,
          opacity: 0,
          duration: 0.9,
          stagger: 0.11,
        },
        '-=0.35',
      )
      .from(
        '[data-hero-fade]',
        {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
        },
        '-=0.45',
      )
  }, containerEl)

  return () => ctx.revert()
}

/**
 * Scroll-triggered reveal for editorial sections and cards.
 * Uses GPU-friendly y + opacity only, and cleans up ScrollTrigger cleanly on unmount.
 */
export function registerScrollReveals(containerEl) {
  if (!containerEl || prefersReducedMotion()) return () => {}

  const ctx = gsap.context(() => {
    const revealItems = gsap.utils.toArray('[data-gsap-reveal]')
    revealItems.forEach((el) => {
      const delay = Number(el.getAttribute('data-gsap-delay') || 0)
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.78,
        delay,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      })
    })

    const staggerGroups = gsap.utils.toArray('[data-gsap-stagger]')
    staggerGroups.forEach((group) => {
      const items = group.querySelectorAll('[data-gsap-item]')
      if (!items.length) return
      gsap.from(items, {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 86%',
          once: true,
        },
      })
    })

    const parallaxFrames = gsap.utils.toArray('[data-gsap-parallax]')
    parallaxFrames.forEach((frame) => {
      const target = frame.querySelector('img')
      if (!target) return
      gsap.fromTo(
        target,
        { scale: 1.07, yPercent: -3 },
        {
          scale: 1.01,
          yPercent: 3,
          ease: 'none',
          scrollTrigger: {
            trigger: frame,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      )
    })
  }, containerEl)

  return () => ctx.revert()
}

export { gsap, ScrollTrigger }
