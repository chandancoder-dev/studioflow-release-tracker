import { Calendar, Clock3, Film, Music2, Pencil, Sparkles, Trash2 } from 'lucide-react'
import { Artwork } from '../ui/Artwork.jsx'
import { StatusBadge } from '../ui/StatusBadge.jsx'
import { formatLongDate, formatRelativeCountdown } from '../../utils/dates.js'

export function FeaturedRelease({ release, onEdit, onDelete }) {
  if (!release) return null

  const CategoryIcon = release.discipline === 'Music' ? Music2 : Film
  const formattedDate = formatLongDate(release.releaseDate)
  const countdown = formatRelativeCountdown(release.releaseDate)

  return (
    <section aria-labelledby="featured-release-heading" className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-accent-violet" strokeWidth={1.9} aria-hidden="true" />
          <h2
            id="featured-release-heading"
            className="text-xs font-semibold tracking-[0.14em] text-text-secondary uppercase"
          >
            Featured Upcoming Release
          </h2>
        </div>
        {countdown && (
          <span className="font-mono text-xs text-accent-blue tabular-nums">
            {countdown}
          </span>
        )}
      </div>

      <article className="relative overflow-hidden rounded-[1.5rem] border border-border-strong bg-gradient-to-br from-surface-elevated via-surface to-canvas-deep p-4 shadow-studio sm:p-5 lg:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent-violet/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-accent-blue/10 blur-3xl"
        />

        <div className="relative grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Artwork stage */}
          <div className="lg:col-span-5">
            <Artwork
              variant={release.artworkVariant}
              title={release.title}
              size="featured"
            />
          </div>

          {/* Editorial details */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7 lg:py-1">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <StatusBadge status={release.status} showIcon />
                <span className="inline-flex items-center gap-1.5 rounded-badge border border-border-subtle bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-text-secondary">
                  <CategoryIcon className="h-3 w-3 text-text-muted" aria-hidden="true" />
                  {release.type}
                </span>
                <span className="font-mono text-[11px] tracking-[0.12em] text-text-muted">
                  {release.catalogCode}
                </span>
              </div>

              <h3 className="mt-5 font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
                {release.title}
              </h3>

              <p className="mt-2 text-sm font-medium text-text-secondary">
                {release.creator}
              </p>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-secondary/90">
                {release.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border-subtle pt-5">
              <div>
                <p className="text-[10px] font-medium tracking-[0.14em] text-text-muted uppercase">
                  Release Date
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm font-medium text-text-primary tabular-nums">
                  <Calendar className="h-4 w-4 text-accent-blue" aria-hidden="true" />
                  {formattedDate}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-medium tracking-[0.14em] text-text-muted uppercase">
                  Runtime
                </p>
                <p className="mt-1 flex items-center gap-2 font-mono text-sm font-medium text-text-primary tabular-nums">
                  <Clock3 className="h-4 w-4 text-text-muted" aria-hidden="true" />
                  {release.duration}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-medium tracking-[0.14em] text-text-muted uppercase">
                  Discipline
                </p>
                <p className="mt-1 text-sm font-medium text-text-primary">
                  {release.discipline} Studio
                </p>
              </div>

              {(onEdit || onDelete) && (
                <div className="flex w-full items-center gap-2 pt-1 sm:ml-auto sm:w-auto sm:pt-0">
                  {onEdit && (
                    <button
                      type="button"
                      onClick={() => onEdit(release)}
                      aria-label={`Edit ${release.title}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-surface/80 px-3 py-2 text-xs font-medium text-text-secondary transition-colors hover:border-border-strong hover:bg-surface-hover hover:text-text-primary"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                  )}
                  {onDelete && (
                    <button
                      type="button"
                      onClick={() => onDelete(release)}
                      aria-label={`Delete ${release.title}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-surface/80 px-3 py-2 text-xs font-medium text-text-secondary transition-colors hover:border-rose-500/35 hover:bg-rose-500/10 hover:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
    </section>
  )
}
