import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useScrollPosition } from '../../hooks/useScrollPosition'

export default function BackToTop() {
  const { y } = useScrollPosition(480)
  const show = y > 480

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.94 }}
          aria-label="Back to top"
          className="fixed bottom-4 right-4 z-50 hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-hairline bg-glass-nav text-ink shadow-lg transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink sm:inline-flex sm:bottom-7 sm:right-7"
        >
          <ArrowUp className="h-4 w-4" strokeWidth={2} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
