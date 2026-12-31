import { useEffect } from 'react'
import { X } from 'lucide-react'
import { ReleaseForm } from './ReleaseForm.jsx'

export function ReleaseModal({ isOpen, mode = 'create', release = null, onClose, onSave }) {
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const isEdit = mode === 'edit' && release

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="release-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-xs"
      />

      <div className="relative z-10 flex max-h-[90svh] w-full max-w-xl flex-col overflow-hidden rounded-[1.5rem] border border-border-strong bg-surface shadow-studio">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <p className="text-[11px] font-medium tracking-[0.14em] text-accent-blue uppercase">
              {isEdit ? 'Edit Project' : 'New Project'}
            </p>
            <h2
              id="release-modal-title"
              className="mt-1 font-display text-xl font-semibold tracking-tight text-text-primary"
            >
              {isEdit ? `Edit "${release.title}"` : 'Add Release'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle text-text-secondary transition-colors hover:border-border-strong hover:bg-surface-hover hover:text-text-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-5 py-5 sm:px-6">
          <ReleaseForm
            key={isEdit ? release.id : 'new'}
            initialValues={isEdit ? release : null}
            onSubmit={onSave}
            onCancel={onClose}
            submitLabel={isEdit ? 'Save Changes' : 'Save Release'}
          />
        </div>
      </div>
    </div>
  )
}
