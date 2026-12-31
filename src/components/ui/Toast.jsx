import { useEffect } from 'react'
import { CheckCircle2, AlertCircle, X } from 'lucide-react'

export function Toast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(onDismiss, 3600)
    return () => window.clearTimeout(timer)
  }, [toast, onDismiss])

  if (!toast) return null

  const isError = toast.variant === 'error'
  const Icon = isError ? AlertCircle : CheckCircle2

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-4 z-[60] max-w-sm sm:right-6 sm:bottom-6"
    >
      <div
        className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm shadow-studio backdrop-blur-md ${
          isError
            ? 'border-rose-500/30 bg-surface-elevated/95 text-rose-200'
            : 'border-status-released-border bg-surface-elevated/95 text-text-primary'
        }`}
      >
        <Icon
          className={`h-4 w-4 shrink-0 ${isError ? 'text-rose-400' : 'text-status-released'}`}
          aria-hidden="true"
        />
        <span className="leading-snug">{toast.message}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="ml-1 rounded-md p-1 text-text-muted transition-colors hover:text-text-primary"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
