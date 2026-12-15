import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { mobileMenuItemVariants, mobileMenuVariants } from '../../animations/motionVariants'
import { NAV_LINKS } from '../../data/navigation'
import { PROFILE } from '../../data/profile'
import { useScrollPosition } from '../../hooks/useScrollPosition'
import { cn } from '../../utils/cn'
import Container from '../common/Container'
import SocialIcon from '../common/SocialIcon'
import ThemeToggle from '../common/ThemeToggle'
import MagneticButton from '../ui/MagneticButton'

export default function Navbar() {
  const { scrolled } = useScrollPosition(40)
  const [openForPath, setOpenForPath] = useState(null)
  const location = useLocation()
  const menuOpen = openForPath === location.pathname

  const closeMenu = () => setOpenForPath(null)
  const toggleMenu = () =>
    setOpenForPath((prev) => (prev === location.pathname ? null : location.pathname))

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (!menuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpenForPath(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const isRouteActive = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          scrolled ? 'py-2.5 sm:py-3' : 'py-4 sm:py-5',
        )}
      >
        <Container>
          <div
            className={cn(
              'flex items-center justify-between gap-3 rounded-full border px-3 py-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-4',
              scrolled
                ? 'border-hairline bg-glass-nav shadow-lg'
                : 'border-transparent bg-transparent',
            )}
          >
            {/* Brand Identity */}
            <Link
              to="/"
              aria-label={`${PROFILE.navFullName} — Home`}
              className="group inline-flex items-center gap-2.5 rounded-full py-0.5 pr-2"
            >
              <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-strong bg-surface text-xs font-semibold tracking-wider text-ink transition-colors group-hover:border-accent">
                {PROFILE.monogram}
                <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
                  <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-live opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full border-2 border-canvas bg-live" />
                </span>
              </span>
              <div className="flex flex-col leading-none">
                <span className="whitespace-nowrap text-sm font-semibold tracking-[-0.02em] text-ink">
                  {PROFILE.navNameLead}{' '}
                  <span className="editorial-italic font-normal text-accent text-base">
                    {PROFILE.navNameAccent}
                  </span>
                </span>
                <span className="hidden text-[11px] text-muted sm:inline-block">{PROFILE.shortRole}</span>
              </div>
            </Link>

            {/* Centered Desktop Pill Navigation */}
            <nav
              aria-label="Primary"
              className="hidden items-center gap-1 rounded-full border border-hairline bg-surface/90 p-1 backdrop-blur-md md:flex"
            >
              {NAV_LINKS.map((item) => {
                const active = isRouteActive(item.path)
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={cn(
                      'relative rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200',
                      active ? 'text-inverse-ink' : 'text-muted hover:text-ink',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-inverse"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </NavLink>
                )
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <ThemeToggle />

              <div className="hidden lg:block">
                <MagneticButton to="/contact" variant="primary" size="sm">
                  Start a Project
                </MagneticButton>
              </div>

              <button
                type="button"
                onClick={toggleMenu}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-surface text-ink transition-colors hover:border-strong md:hidden"
              >
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Mobile Full-Height Editorial Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            variants={mobileMenuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-canvas/98 px-6 pb-8 pt-24 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile Primary" className="flex flex-col divide-y divide-hairline">
              {NAV_LINKS.map((item, idx) => {
                const active = isRouteActive(item.path)
                return (
                  <motion.div key={item.path} variants={mobileMenuItemVariants}>
                    <Link
                      to={item.path}
                      onClick={closeMenu}
                      className="group flex items-baseline justify-between py-4"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-faint">0{idx + 1}</span>
                        <span
                          className={cn(
                            'text-3xl font-medium tracking-[-0.03em] transition-colors',
                            active ? 'editorial-italic text-accent text-4xl' : 'text-ink group-hover:text-accent',
                          )}
                        >
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                    </Link>
                  </motion.div>
                )
              })}
            </nav>

            <motion.div variants={mobileMenuItemVariants} className="space-y-5 border-t border-hairline pt-6">
              <div className="flex items-center gap-2 text-xs text-muted">
                <span className="h-2 w-2 rounded-full bg-live" />
                <span>{PROFILE.availability}</span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-sm font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-accent"
                >
                  {PROFILE.email}
                </a>
                <div className="flex items-center gap-2">
                  {PROFILE.socials.slice(0, 4).map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface text-muted transition-colors hover:border-strong hover:text-ink"
                    >
                      <SocialIcon platform={social.platform} className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
