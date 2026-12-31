import { Disc3 } from 'lucide-react'

export function EmptyState({
  icon: Icon = Disc3,
  title,
  description,
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-card border border-dashed border-border-strong bg-surface/50 px-6 py-12 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border-subtle bg-surface-elevated text-text-muted">
        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
      </div>

      <h3 className="mt-4 font-display text-base font-semibold tracking-tight text-text-primary">
        {title}
      </h3>

      {description && (
        <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-text-secondary">
          {description}
        </p>
      )}

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex items-center gap-1.5 rounded-xl border border-border-strong bg-surface-elevated px-4 py-2 text-xs font-medium text-text-primary transition-colors hover:border-accent-blue/60 hover:bg-surface-hover"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
