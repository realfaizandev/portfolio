import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FOOTER_COLUMNS } from '../../data/navigation'
import { PROFILE } from '../../data/profile'
import Container from '../common/Container'
import SocialIcon from '../common/SocialIcon'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative mt-20 px-3 pb-4 sm:mt-28 sm:px-5 sm:pb-6">
      <div className="mx-auto max-w-[1320px] overflow-hidden rounded-[24px] border border-hairline bg-surface sm:rounded-[32px]">
        <Container className="py-12 sm:py-16 lg:py-20">
          {/* Upper 4-column studio grid */}
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Bio & Status */}
            <div className="space-y-5 lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-elevated px-3.5 py-1.5 text-xs font-medium text-muted">
                <span className="h-2 w-2 rounded-full bg-live" />
                <span>{PROFILE.availability}</span>
              </div>

              <p className="max-w-sm text-sm leading-relaxed text-muted sm:text-base">
                {PROFILE.tagline}
              </p>

              <a
                href={`mailto:${PROFILE.email}`}
                className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                <span>{PROFILE.email}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Navigation Columns */}
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading} className="space-y-4 lg:col-span-2">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-faint">
                  {col.heading}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-muted transition-colors hover:text-ink"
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
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-faint">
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
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-elevated text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-strong hover:text-accent"
                  >
                    <SocialIcon platform={social.platform} className="h-4 w-4" />
                  </a>
                ))}
              </div>
              <p className="text-xs text-faint">{PROFILE.location}</p>
            </div>
          </div>

          {/* Oversized Editorial Two-Tone Wordmark */}
          <div className="mt-14 border-t border-hairline pt-8 sm:mt-20 sm:pt-10">
            <div
              aria-hidden="true"
              className="select-none text-center text-[clamp(3.2rem,14vw,10.5rem)] font-medium leading-[0.88] tracking-[-0.045em] text-ink"
            >
              <span>{PROFILE.firstName}</span>{' '}
              <span className="editorial-italic font-normal text-accent">{PROFILE.lastName}</span>
            </div>

            <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-hairline pt-6 text-xs text-muted sm:flex-row">
              <p>
                © {CURRENT_YEAR} {PROFILE.fullName}. Designed & engineered with precision.
              </p>

              <button
                type="button"
                onClick={handleBackToTop}
                className="group inline-flex items-center gap-2 rounded-full border border-hairline bg-elevated px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-strong hover:text-accent"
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
