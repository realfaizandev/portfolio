import PageTransition from '../components/animations/PageTransition'
import Container from '../components/common/Container'
import MagneticButton from '../components/ui/MagneticButton'
import { PROFILE } from '../data/profile'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export default function NotFound() {
  useDocumentMeta({
    title: `404 — Page Not Found | ${PROFILE.fullName}`,
    description: 'The page you are looking for could not be found.',
  })

  return (
    <PageTransition>
      <section className="flex min-h-[68vh] items-center py-16">
        <Container className="text-center">
          <div className="bg-dot-grid mx-auto max-w-2xl rounded-[28px] border border-hairline bg-surface px-6 py-16 sm:px-12">
            <span className="inline-flex rounded-full bg-accent px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-ink">
              Error 404
            </span>
            <h1 className="editorial-italic mt-2 text-[clamp(4.5rem,16vw,9rem)] leading-none text-ink">
              404
            </h1>
            <p className="mt-4 text-lg font-medium text-ink sm:text-xl">
              This page wandered off the grid.
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
              The route you requested doesn&apos;t exist or has been archived. Let&apos;s bring you
              back to familiar territory.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <MagneticButton to="/" variant="primary" size="md">
                Back to Home
              </MagneticButton>
              <MagneticButton to="/work" variant="secondary" size="md">
                Explore Work
              </MagneticButton>
            </div>
          </div>
        </Container>
      </section>
    </PageTransition>
  )
}
