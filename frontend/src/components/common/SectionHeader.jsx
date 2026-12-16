import { cn } from '../../utils/cn'

export default function SectionHeader({
  eyebrow,
  index,
  title,
  serifAccent,
  description,
  align = 'left',
  action,
  className,
}) {
  const isCentered = align === 'center'

  return (
    <div
      className={cn(
        'flex flex-col gap-5',
        isCentered ? 'items-center text-center mx-auto max-w-2xl' : 'md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <div className={cn('space-y-3', isCentered ? 'flex flex-col items-center' : 'max-w-2xl')}>
        {(eyebrow || index) && (
          <div className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-xs font-medium tracking-wide text-muted">
            {index && (
              <span className="inline-flex items-center justify-center rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-accent-ink">
                {index}
              </span>
            )}
            {eyebrow && <span className="uppercase tracking-[0.14em] text-[11px]">{eyebrow}</span>}
          </div>
        )}

        <h2 className="text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
          {title}{' '}
          {serifAccent && (
            <span className="editorial-italic font-normal text-accent-text sm:text-[1.08em]">
              {serifAccent}
            </span>
          )}
        </h2>

        {description && (
          <p className="text-sm leading-relaxed text-muted sm:text-base max-w-xl">{description}</p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
