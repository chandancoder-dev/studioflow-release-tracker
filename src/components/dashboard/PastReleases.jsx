import { Calendar, Film, Music2, Pencil, Trash2 } from 'lucide-react'
import { Artwork } from '../ui/Artwork.jsx'
import { StatusBadge } from '../ui/StatusBadge.jsx'
import { formatReleaseDate } from '../../utils/dates.js'

export function PastReleases({
  releases = [],
  title = 'Released Archive',
  subtitle = 'Previously shipped music and film releases.',
  emptyState = null,
  onEdit,
  onDelete,
}) {
  return (
    <section aria-labelledby="past-releases-heading" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2
            id="past-releases-heading"
            className="font-display text-xl font-semibold tracking-tight text-text-primary"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-sm text-text-secondary">{subtitle}</p>
          )}
        </div>
        <span className="font-mono text-xs text-text-muted tabular-nums">
          {releases.length} {releases.length === 1 ? 'release' : 'releases'}
        </span>
      </div>

      {releases.length === 0 ? (
        emptyState ?? (
          <div className="rounded-card border border-border-subtle bg-surface/60 px-6 py-10 text-center text-sm text-text-secondary">
            No released projects yet.
          </div>
        )
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {releases.map((release) => {
            const CategoryIcon = release.discipline === 'Music' ? Music2 : Film

            return (
              <article
                key={release.id}
                className="group flex flex-col overflow-hidden rounded-card border border-border-subtle bg-surface/75 p-4 transition-all duration-200 hover:border-border-strong hover:bg-surface"
              >
                <div className="overflow-hidden rounded-2xl">
                  <Artwork
                    variant={release.artworkVariant}
                    title={release.title}
                    size="card"
                    className="opacity-90 transition-all duration-300 group-hover:scale-[1.02] group-hover:opacity-100"
                  />
                </div>

                <div className="mt-4 flex flex-1 flex-col justify-between gap-4 px-0.5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base font-semibold tracking-tight text-text-primary">
                        {release.title}
                      </h3>
                      <StatusBadge status={release.status} />
                    </div>
                    <p className="mt-1 text-xs text-text-secondary">
                      {release.creator}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3 text-xs text-text-muted">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5">
                        <CategoryIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        {release.type}
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {formatReleaseDate(release.releaseDate)}
                      </span>
                    </div>

                    {(onEdit || onDelete) && (
                      <div className="flex items-center gap-1">
                        {onEdit && (
                          <button
                            type="button"
                            onClick={() => onEdit(release)}
                            aria-label={`Edit ${release.title}`}
                            title="Edit release"
                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-transparent text-text-muted transition-colors hover:border-border-subtle hover:bg-surface-hover hover:text-text-primary"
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
                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-transparent text-text-muted transition-colors hover:border-rose-500/30 hover:bg-rose-500/10 hover:text-rose-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
