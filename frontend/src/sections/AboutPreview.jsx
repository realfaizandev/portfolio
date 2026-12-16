import Container from '../components/common/Container'
import SectionHeader from '../components/common/SectionHeader'
import BlurText from '../components/ui/BlurText'
import MagneticButton from '../components/ui/MagneticButton'
import SpotlightCard from '../components/ui/SpotlightCard'
import { PROFILE } from '../data/profile'
import { cn } from '../utils/cn'

export default function AboutPreview() {
  return (
    <section aria-label="About preview" className="py-14 sm:py-20 lg:py-24">
      <Container>
        <div
          data-gsap-reveal
          className="rounded-[24px] border border-hairline bg-surface p-6 sm:rounded-[32px] sm:p-10 lg:p-12"
        >
          {/* Editorial Split Header */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <SectionHeader
                index="04"
                eyebrow="About Me"
                title="Bridging taste"
                serifAccent="& engineering."
              />
            </div>

            <div className="space-y-5 lg:col-span-7">
              <p className="text-lg font-medium leading-[1.35] tracking-[-0.02em] text-ink sm:text-2xl">
                <BlurText text="I treat typography, interaction curves, and clean React architecture as one unified medium." />
              </p>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Over the past six years, I&apos;ve helped founders, design studios, and product
                teams translate complex ideas into responsive, memorable digital experiences —
                owning everything from Figma systems to production GSAP and Tailwind builds.
              </p>
              <div className="pt-1">
                <MagneticButton to="/about" variant="secondary" size="md">
                  More About My Story
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* 4-Column Studio Metrics Bento */}
          <div
            data-gsap-stagger
            className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4"
          >
            {PROFILE.stats.map((stat) => (
              <div key={stat.label} data-gsap-item>
                {stat.featured ? (
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-transparent bg-inverse p-6 text-inverse-ink sm:rounded-3xl">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-accent px-3 py-1 text-[11px] font-semibold text-accent-ink">
                        Studio Standard
                      </span>
                    </div>
                    <div className="mt-8">
                      <div className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                        {stat.value}
                      </div>
                      <div className="mt-2 text-sm font-medium">{stat.label}</div>
                      <p className="mt-1 text-xs leading-relaxed opacity-75">{stat.detail}</p>
                    </div>
                  </div>
                ) : (
                  <SpotlightCard className="h-full bg-elevated p-6">
                    <div className="flex h-full flex-col justify-between">
                      <span className="h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-accent/25" aria-hidden="true" />
                      <div className="mt-8">
                        <div className="text-4xl font-semibold tracking-[-0.04em] text-ink sm:text-5xl">
                          {stat.value}
                        </div>
                        <div className="mt-2 text-sm font-medium text-ink">{stat.label}</div>
                        <p className="mt-1 text-xs leading-relaxed text-muted">{stat.detail}</p>
                      </div>
                    </div>
                  </SpotlightCard>
                )}
              </div>
            ))}
          </div>

          {/* Editorial Principles Strip */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-hairline pt-8 md:grid-cols-3">
            {PROFILE.philosophy.map((item) => (
              <div key={item.index} className={cn('space-y-2')}>
                <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent-ink">
                  {item.index}
                </span>
                <h3 className="text-base font-medium text-ink">{item.title}</h3>
                <p className="text-xs leading-relaxed text-muted sm:text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
