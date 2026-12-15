export const EASE_EDITORIAL = [0.22, 1, 0.36, 1]

export const pageTransitionVariants = {
  initial: {
    opacity: 0,
    y: 12,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: EASE_EDITORIAL,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.25,
      ease: [0.4, 0, 1, 1],
    },
  },
}

export const mobileMenuVariants = {
  closed: {
    opacity: 0,
    y: -16,
    transition: {
      duration: 0.24,
      ease: [0.4, 0, 1, 1],
    },
  },
  open: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.36,
      ease: EASE_EDITORIAL,
      staggerChildren: 0.055,
      delayChildren: 0.05,
    },
  },
}

export const mobileMenuItemVariants = {
  closed: { opacity: 0, y: 14 },
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.34, ease: EASE_EDITORIAL },
  },
}

export const springMagnetic = {
  type: 'spring',
  stiffness: 260,
  damping: 20,
  mass: 0.4,
}
