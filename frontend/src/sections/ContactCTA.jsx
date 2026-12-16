import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import Container from '../components/common/Container'
import MagneticButton from '../components/ui/MagneticButton'
import { PROFILE } from '../data/profile'
import { PROJECTS } from '../data/projects'

export default function ContactCTA() {
  const [copied, setCopied] = useState(false)
  const deckProjects = PROJECTS.slice(0, 3)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <section aria-label="Start a project" className="py-12 sm:py-20">
      <Container>
        <div
          data-gsap-reveal
          className="bg-dot-grid relative overflow-hidden rounded-[24px] border border-hairline bg-surface px-6 pb-8 pt-12 text-center sm:rounded-[32px] sm:px-12 sm:pb-12 sm:pt-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-56 w-2/3 -translate-x-1/2 rounded-full bg-accent/12 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-elevated px-3.5 py-1.5 text-xs font-medium text-muted">
              <span className="h-2 w-2 rounded-full bg-live" />
              <span>{PROFILE.availabilityDetail}</span>
            </div>

            <h2 className="text-3xl font-medium leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl">
              Let&apos;s build something{' '}
              <span className="editorial-italic font-normal text-accent-text">unforgettable.</span>
            </h2>

            <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Have a product launch, studio rebrand, or interactive web experience in mind? Let&apos;s
              align on scope and turn it into reality.
            </p>

            <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
              <MagneticButton to="/contact" variant="primary" size="lg">
                Start a Project
              </MagneticButton>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[54px] cursor-pointer items-center gap-2.5 rounded-full border border-hairline bg-elevated px-5 text-sm font-medium text-ink transition-colors hover:border-strong hover:text-accent-text"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-live" />
                    <span>Copied {PROFILE.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-muted" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Interactive Fanned Project Folder Showcase (inspired by studio portfolio decks) */}
          <div className="group relative mx-auto mt-12 max-w-xl pt-8 sm:mt-16">
            <div className="relative mx-auto flex h-36 items-end justify-center sm:h-44">
              {deckProjects.map((project, idx) => {
                const fanClasses = [
                  '-translate-x-14 -rotate-12 group-hover:-translate-x-20 group-hover:-rotate-[16deg] sm:-translate-x-24 sm:group-hover:-translate-x-32',
                  'z-10 -translate-y-4 scale-105 group-hover:-translate-y-8',
                  'translate-x-14 rotate-12 group-hover:translate-x-20 group-hover:rotate-[16deg] sm:translate-x-24 sm:group-hover:translate-x-32',
                ][idx]

                return (
                  <div
                    key={project.slug}
                    className={`absolute bottom-5 w-40 overflow-hidden rounded-xl border border-strong bg-elevated shadow-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-52 ${fanClasses}`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      width="320"
                      height="200"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                )
              })}
            </div>

            {/* Foreground Studio Folder Pocket */}
            <div className="relative z-20 -mt-6 flex flex-col items-center justify-between gap-3 rounded-2xl border border-strong bg-glass-nav px-5 py-4 shadow-xl sm:flex-row sm:px-6">
              <div className="text-left">
                <p className="text-sm font-medium text-ink">
                  Your project is{' '}
                  <span className="editorial-italic text-accent-text text-base">next.</span>
                </p>
                <p className="text-xs text-muted">Fast async communication · Transparent milestones</p>
              </div>
              <span className="shrink-0 rounded-full border border-hairline bg-surface px-3 py-1 text-[11px] font-medium text-muted">
                Reply within 24h
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
