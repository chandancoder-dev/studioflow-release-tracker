const VARIANT_STYLES = {
  primary: {
    container:
      'relative overflow-hidden border-border-strong bg-gradient-to-br from-surface-elevated via-surface to-surface',
    accentLine:
      'before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-accent-blue/70 before:via-accent-violet/70 before:to-transparent',
    iconWrap:
      'bg-gradient-to-br from-accent-blue-soft to-accent-violet-soft text-accent-blue border-white/10',
    value: 'text-text-primary',
  },
  upcoming: {
    container: 'border-border-subtle bg-surface',
    accentLine: '',
    iconWrap: 'bg-status-scheduled-bg text-status-scheduled border-status-scheduled-border',
    value: 'text-text-primary',
  },
  production: {
    container: 'border-border-subtle bg-surface',
    accentLine: '',
    iconWrap: 'bg-status-production-bg text-status-production border-status-production-border',
    value: 'text-text-primary',
  },
  released: {
    container: 'border-border-subtle bg-surface/85',
    accentLine: '',
    iconWrap: 'bg-status-released-bg text-status-released border-status-released-border',
    value: 'text-text-primary',
  },
}

export function StatCard({
  label,
  value,
  meta,
  icon: Icon,
  variant = 'upcoming',
  className = '',
}) {
  const style = VARIANT_STYLES[variant] ?? VARIANT_STYLES.upcoming

  return (
    <article
      className={`group flex flex-col justify-between rounded-card border p-5 shadow-panel transition-all duration-200 hover:border-border-strong hover:bg-surface-elevated/90 ${style.container} ${style.accentLine} ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-[11px] font-medium tracking-[0.14em] text-text-muted uppercase">
          {label}
        </p>
        {Icon && (
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${style.iconWrap}`}
          >
            <Icon className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="mt-5 flex items-baseline justify-between gap-3">
        <span
          className={`font-display text-4xl font-semibold tracking-tight tabular-nums leading-none ${style.value}`}
        >
          {String(value).padStart(2, '0')}
        </span>
        {meta && (
          <span className="text-right text-xs leading-snug text-text-secondary">
            {meta}
          </span>
        )}
      </div>
    </article>
  )
}
