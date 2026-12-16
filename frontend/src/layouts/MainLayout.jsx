import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import BackToTop from '../components/animations/BackToTop'
import ScrollProgress from '../components/animations/ScrollProgress'
import BackgroundShapes from '../components/common/BackgroundShapes'
import Footer from '../components/layout/Footer'
import Navbar from '../components/navigation/Navbar'

export default function MainLayout({ children }) {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '')
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 120)
      return () => window.clearTimeout(timer)
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname, hash])

  return (
    <div className="relative flex min-h-screen flex-col bg-canvas text-ink">
      <BackgroundShapes variant="page" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-accent-ink"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <Navbar />

      <main id="main-content" className="relative z-10 flex-1 pt-20 sm:pt-24">
        {children}
      </main>

      <Footer />
      <BackToTop />
    </div>
  )
}
