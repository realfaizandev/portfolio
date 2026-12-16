import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FOOTER_COLUMNS } from '../../data/navigation'
import { PROFILE } from '../../data/profile'
import Container from '../common/Container'
import SocialIcon from '../common/SocialIcon'
import ThemeToggle from '../common/ThemeToggle'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative z-10 mt-20 px-3 pb-4 sm:mt-28 sm:px-5 sm:pb-6">
      <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[24px] border border-white/10 bg-[#0D0F0C] text-[#F4F7F2] sm:rounded-[32px]">
        {/* Subtle lime top rim wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 h-56 w-2/3 -translate-x-1/2 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(197, 244, 59, 0.55) 0%, transparent 70%)',
          }}
        />

        <Container className="relative z-10 py-12 sm:py-16 lg:py-20">
          {/* Upper 4-column studio grid */}
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Bio & Status */}
            <div className="space-y-5 lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-[#F4F7F2]/85">
                <span className="h-2 w-2 rounded-full bg-[#C5F43B]" />
                <span>{PROFILE.availability}</span>
              </div>

              <p className="max-w-sm text-sm leading-relaxed text-[#A4ACA0] sm:text-base">
                {PROFILE.tagline}
              </p>

              <a
                href={`mailto:${PROFILE.email}`}
                className="group inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#F4F7F2] transition-colors hover:text-[#C5F43B]"
              >
                <span>{PROFILE.email}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Navigation Columns */}
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading} className="space-y-4 lg:col-span-2">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#767E72]">
                  {col.heading}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="cursor-pointer text-sm text-[#A4ACA0] transition-colors hover:text-[#C5F43B]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Connect Column */}
            <div className="space-y-4 lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#767E72]">
                Connect
              </h3>
              <div className="flex flex-wrap gap-2">
                {PROFILE.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#A4ACA0] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C5F43B] hover:bg-[#C5F43B] hover:text-[#0D0F0C]"
                  >
                    <SocialIcon platform={social.platform} className="h-4 w-4" />
                  </a>
                ))}
              </div>
              <p className="text-xs text-[#767E72]">{PROFILE.location}</p>
            </div>
          </div>

          {/* Oversized Editorial Two-Tone Wordmark */}
          <div className="mt-14 border-t border-white/10 pt-8 sm:mt-20 sm:pt-10">
            <div
              aria-hidden="true"
              className="select-none text-center text-[clamp(3.2rem,14vw,10.5rem)] font-medium leading-[0.88] tracking-[-0.045em] text-[#F4F7F2]"
            >
              <span>{PROFILE.firstName}</span>{' '}
              <span className="editorial-italic font-normal text-[#C5F43B]">{PROFILE.lastName}</span>
            </div>

            <div className="mt-8 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-6 text-xs text-[#A4ACA0] md:flex-row">
              <p className="text-center md:text-left">
                © {CURRENT_YEAR} {PROFILE.fullName}. Designed & engineered with precision.
              </p>

              <ThemeToggle />

              <button
                type="button"
                onClick={handleBackToTop}
                className="group inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-[#F4F7F2] transition-colors hover:border-[#C5F43B] hover:text-[#C5F43B]"
              >
                <span>Back to top</span>
                <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  )
}
