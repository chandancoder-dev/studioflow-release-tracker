import { Calendar, Film, Music2, Pencil, Trash2 } from 'lucide-react'
import { Artwork } from '../ui/Artwork.jsx'
import { StatusBadge } from '../ui/StatusBadge.jsx'
import { formatReleaseDate } from '../../utils/dates.js'

export function UpcomingReleases({
  releases = [],
  title = 'Upcoming Slate',
  subtitle = 'Active and scheduled projects moving toward release.',
  emptyMessage = 'No upcoming releases on the slate.',
  emptyState = null,
  onEdit,
  onDelete,
}) {
  return (
    <section aria-labelledby="upcoming-releases-heading" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2
            id="upcoming-releases-heading"
            className="font-display text-xl font-semibold tracking-tight text-text-primary"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-sm text-text-secondary">{subtitle}</p>
          )}
        </div>
        <span className="font-mono text-xs text-text-muted tabular-nums">
          {releases.length} {releases.length === 1 ? 'project' : 'projects'}
        </span>
      </div>

      {releases.length === 0 ? (
        emptyState ?? (
          <div className="overflow-hidden rounded-card border border-border-subtle bg-surface shadow-panel">
            <p className="px-6 py-10 text-center text-sm text-text-secondary">
              {emptyMessage}
            </p>
          </div>
        )
      ) : (
        <div className="overflow-hidden rounded-card border border-border-subtle bg-surface shadow-panel">
          <ul role="list" className="divide-y divide-border-subtle">
            {releases.map((release) => {
              const CategoryIcon = release.discipline === 'Music' ? Music2 : Film

              return (
                <li
                  key={release.id}
                  className="group grid grid-cols-1 gap-3.5 px-4 py-4 transition-colors duration-150 hover:bg-surface-elevated/75 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-4 sm:px-6"
                >
                  <div className="flex items-center gap-3.5 sm:contents">
                    <Artwork
                      variant={release.artworkVariant}
                      title={release.title}
                      size="md"
                      className="shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <h3 className="truncate text-sm font-semibold text-text-primary sm:text-[15px]">
                          {release.title}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-text-muted">
                          <CategoryIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                          {release.type}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-text-secondary">
                        {release.creator}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pl-[4.25rem] sm:flex-nowrap sm:justify-end sm:gap-4 sm:pl-0">
                    <div className="flex items-center gap-1.5 text-xs text-text-secondary tabular-nums">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-text-muted" aria-hidden="true" />
                      <span className="whitespace-nowrap">
                        {formatReleaseDate(release.releaseDate)}
                      </span>
                    </div>

                    <div className="flex min-w-[116px] justify-end">
                      <StatusBadge status={release.status} />
                    </div>

                    {(onEdit || onDelete) && (
                      <div className="flex items-center gap-1">
                        {onEdit && (
                          <button
                            type="button"
                            onClick={() => onEdit(release)}
                            aria-label={`Edit ${release.title}`}
                            title="Edit release"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-text-muted transition-colors hover:border-border-subtle hover:bg-surface-hover hover:text-text-primary"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                        {onDelete && (
                          <button
                            type="button"
                            onClick={() => onDelete(release)}
                            aria-label={`Delete ${release.title}`}
                            title="Delete release"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-text-muted transition-colors hover:border-rose-500/30 hover:bg-rose-500/10 hover:text-rose-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </section>
  )
}
