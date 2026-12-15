import { motion } from 'framer-motion'
import { pageTransitionVariants } from '../../animations/motionVariants'

export default function PageTransition({ children, className }) {
  return (
    <motion.div
      variants={pageTransitionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={className}
    >
      {children}
    </motion.div>
  )
}
