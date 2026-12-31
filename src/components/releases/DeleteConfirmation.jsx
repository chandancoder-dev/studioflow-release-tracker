import { useEffect } from 'react'
import { AlertTriangle, X } from 'lucide-react'
import { Artwork } from '../ui/Artwork.jsx'
import { formatReleaseDate } from '../../utils/dates.js'

export function DeleteConfirmation({ release, onCancel, onConfirm }) {
  useEffect(() => {
    if (!release) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onCancel()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [release, onCancel])

  if (!release) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onCancel}
        className="fixed inset-0 bg-black/75 backdrop-blur-xs"
      />

      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-[1.5rem] border border-border-strong bg-surface p-6 shadow-studio">
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-500/25 bg-rose-500/10 text-rose-400">
            <AlertTriangle className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close confirmation dialog"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <h2
          id="delete-modal-title"
          className="mt-4 font-display text-lg font-semibold tracking-tight text-text-primary"
        >
          Delete release?
        </h2>

        <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
          This will permanently remove the following project from your studio slate.
        </p>

        <div className="mt-4 flex items-center gap-3.5 rounded-xl border border-border-subtle bg-canvas-deep/80 p-3">
          <Artwork variant={release.artworkVariant} title={release.title} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-text-primary">
              {release.title}
            </p>
            <p className="mt-0.5 truncate text-xs text-text-muted tabular-nums">
              {release.type} · {formatReleaseDate(release.releaseDate)}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-border-subtle bg-transparent px-4 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:border-border-strong hover:bg-surface-hover hover:text-text-primary"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(release)}
            className="rounded-xl border border-rose-500/35 bg-rose-500/90 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-500"
          >
            Delete Release
          </button>
        </div>
      </div>
    </div>
  )
}
