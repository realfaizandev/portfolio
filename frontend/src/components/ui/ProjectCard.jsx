import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn'
import SpotlightCard from './SpotlightCard'

export default function ProjectCard({ project, showMetrics = true, className }) {
  return (
    <SpotlightCard className={cn('group flex flex-col', className)}>
      <Link
        to={`/work/${project.slug}`}
        className="flex h-full cursor-pointer flex-col focus-visible:outline-none"
      >
        {/* Framed Visual Thumbnail */}
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-elevated">
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            decoding="async"
            width="1280"
            height="800"
            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
          />

          {/* Subtle top scrim for pill legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/45 to-transparent"
          />

          <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2 sm:left-4 sm:right-4 sm:top-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0D0F0C]/80 px-3 py-1 text-[11px] font-medium text-[#F4F7F2] backdrop-blur-md">
              <span className="text-[#C5F43B]">Case {project.id}</span>
              <span aria-hidden="true" className="opacity-40">·</span>
              <span>{project.year}</span>
            </span>

            <span className="rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
              {project.category}
            </span>
          </div>
        </div>

        {/* Card Content */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-xl font-medium tracking-[-0.025em] text-ink transition-colors group-hover:text-accent-text sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-faint sm:text-sm">
                  {project.subtitle}
                </p>
              </div>

              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-elevated text-ink transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"
              >
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </span>
            </div>

            <p className="text-sm leading-relaxed text-muted">{project.summary}</p>

            {/* Skill / Tech Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-hairline bg-elevated px-2.5 py-1 text-[11px] font-medium text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Editorial 3-Metric Strip */}
          {showMetrics && project.metrics?.length > 0 && (
            <div className="mt-6 grid grid-cols-3 divide-x divide-hairline border-t border-hairline pt-4">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="px-2 first:pl-0 last:pr-0">
                  <div className="text-sm font-semibold tracking-[-0.02em] text-ink sm:text-base">
                    {metric.value}
                  </div>
                  <div className="mt-0.5 text-[10px] leading-tight text-faint sm:text-[11px]">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Link>
    </SpotlightCard>
  )
}
