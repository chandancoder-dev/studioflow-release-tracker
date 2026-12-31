export function WelcomeSection({
  title = "Your studio's creative slate.",
  subtitle = 'Everything coming up, in production, and already released — all in one place.',
  eyebrow = 'The Moon Devs · Release Control Room',
  metrics,
}) {
  return (
    <section
      aria-labelledby="welcome-heading"
      className="flex flex-col gap-5 border-b border-border-subtle pb-7 lg:flex-row lg:items-end lg:justify-between"
    >
      <div className="max-w-2xl">
        <p className="text-[11px] font-medium tracking-[0.16em] text-accent-blue uppercase">
          {eyebrow}
        </p>
        <h1
          id="welcome-heading"
          className="mt-2 font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]"
        >
          {title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
          {subtitle}
        </p>
      </div>

      {metrics && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-text-muted lg:justify-end">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-status-scheduled" aria-hidden="true" />
            <span className="tabular-nums">
              <strong className="font-semibold text-text-primary">{metrics.scheduled}</strong> scheduled
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-status-production" aria-hidden="true" />
            <span className="tabular-nums">
              <strong className="font-semibold text-text-primary">{metrics.inProduction}</strong> in production
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-status-draft" aria-hidden="true" />
            <span className="tabular-nums">
              <strong className="font-semibold text-text-primary">{metrics.draft}</strong> draft
            </span>
          </div>
        </div>
      )}
    </section>
  )
}
