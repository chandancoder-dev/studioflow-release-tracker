import { CircleDashed, Clock3, Film, CheckCircle2 } from 'lucide-react'
import { RELEASE_STATUSES } from '../../data/releases.js'

const STATUS_STYLES = {
  [RELEASE_STATUSES.DRAFT]: {
    classes: 'text-status-draft bg-status-draft-bg border-status-draft-border',
    dotClass: 'bg-status-draft',
    Icon: CircleDashed,
  },
  [RELEASE_STATUSES.IN_PRODUCTION]: {
    classes: 'text-status-production bg-status-production-bg border-status-production-border',
    dotClass: 'bg-status-production',
    Icon: Film,
  },
  [RELEASE_STATUSES.SCHEDULED]: {
    classes: 'text-status-scheduled bg-status-scheduled-bg border-status-scheduled-border',
    dotClass: 'bg-status-scheduled',
    Icon: Clock3,
  },
  [RELEASE_STATUSES.RELEASED]: {
    classes: 'text-status-released bg-status-released-bg border-status-released-border',
    dotClass: 'bg-status-released',
    Icon: CheckCircle2,
  },
}

export function StatusBadge({ status, showIcon = false, className = '' }) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES[RELEASE_STATUSES.DRAFT]
  const Icon = style.Icon

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-badge border px-2.5 py-1 text-[11px] font-medium leading-none tracking-wide whitespace-nowrap ${style.classes} ${className}`}
    >
      {showIcon ? (
        <Icon className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
      ) : (
        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${style.dotClass}`} aria-hidden="true" />
      )}
      <span>{status}</span>
    </span>
  )
}
