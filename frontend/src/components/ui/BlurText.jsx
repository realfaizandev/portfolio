import { motion } from 'framer-motion'
import { EASE_EDITORIAL } from '../../animations/motionVariants'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../utils/cn'

/**
 * React Bits-inspired kinetic BlurText reveal for short editorial statements.
 */
export default function BlurText({ text, className, delay = 0 }) {
  const reducedMotion = useReducedMotion()
  const words = text.split(' ')

  if (reducedMotion) {
    return <span className={className}>{text}</span>
  }

  return (
    <span className={cn('inline-flex flex-wrap gap-x-[0.28em]', className)}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{
            duration: 0.52,
            delay: delay + idx * 0.045,
            ease: EASE_EDITORIAL,
          }}
          className="inline-block will-change-transform"
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}
