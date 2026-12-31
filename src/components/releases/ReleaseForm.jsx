import { useState } from 'react'
import { AlertCircle, ChevronDown } from 'lucide-react'
import {
  RELEASE_STATUS_OPTIONS,
  RELEASE_STATUSES,
  RELEASE_TYPE_OPTIONS,
} from '../../data/releases.js'
import { ARTWORK_OPTIONS } from '../../data/artworkPresets.js'
import { Artwork } from '../ui/Artwork.jsx'

const DEFAULT_VALUES = {
  title: '',
  type: 'Music Video',
  creator: '',
  releaseDate: '',
  status: RELEASE_STATUSES.DRAFT,
  summary: '',
  artworkVariant: 'midnight',
}

function validateForm(values) {
  const errors = {}

  if (!values.title.trim()) {
    errors.title = 'Release title is required.'
  } else if (values.title.trim().length < 2) {
    errors.title = 'Title must be at least 2 characters.'
  }

  if (!values.type || !RELEASE_TYPE_OPTIONS.includes(values.type)) {
    errors.type = 'Please select a release type.'
  }

  if (!values.creator.trim()) {
    errors.creator = 'Artist or director name is required.'
  }

  if (!values.releaseDate) {
    errors.releaseDate = 'Please choose a release date.'
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.releaseDate)) {
    errors.releaseDate = 'Use a valid date (YYYY-MM-DD).'
  }

  if (!values.status || !RELEASE_STATUS_OPTIONS.includes(values.status)) {
    errors.status = 'Please select a status.'
  }

  return errors
}

const inputBase =
  'w-full rounded-xl border bg-canvas-deep px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/80 transition-colors focus:border-accent-blue focus:outline-none focus:ring-2 focus:ring-accent-blue/25'

export function ReleaseForm({ initialValues = null, onSubmit, onCancel, submitLabel = 'Save Release' }) {
  const [values, setValues] = useState(() =>
    initialValues
      ? {
          title: initialValues.title ?? '',
          type: initialValues.type ?? 'Music Video',
          creator: initialValues.creator ?? '',
          releaseDate: initialValues.releaseDate ?? '',
          status: initialValues.status ?? RELEASE_STATUSES.DRAFT,
          summary: initialValues.summary ?? '',
          artworkVariant: initialValues.artworkVariant ?? 'midnight',
        }
      : DEFAULT_VALUES,
  )
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (field, value) => {
    const next = { ...values, [field]: value }
    setValues(next)
    if (submitted) {
      setErrors(validateForm(next))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    const validationErrors = validateForm(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    onSubmit(values)
  }

  const fieldError = (key) =>
    errors[key] ? (
      <p
        id={`error-${key}`}
        role="alert"
        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
      >
        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{errors[key]}</span>
      </p>
    ) : null

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Title */}
      <div>
        <label
          htmlFor="release-title"
          className="mb-1.5 block text-xs font-medium tracking-wide text-text-secondary"
        >
          Release Title <span className="text-accent-violet">*</span>
        </label>
        <input
          id="release-title"
          name="title"
          type="text"
          value={values.title}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder="e.g. Midnight Memories"
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'error-title' : undefined}
          className={`${inputBase} ${errors.title ? 'border-rose-500/60' : 'border-border-subtle hover:border-border-strong'}`}
          autoFocus
        />
        {fieldError('title')}
      </div>

      {/* Type + Status row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="release-type"
            className="mb-1.5 block text-xs font-medium tracking-wide text-text-secondary"
          >
            Release Type <span className="text-accent-violet">*</span>
          </label>
          <div className="relative">
            <select
              id="release-type"
              name="type"
              value={values.type}
              onChange={(e) => handleChange('type', e.target.value)}
              aria-invalid={Boolean(errors.type)}
              aria-describedby={errors.type ? 'error-type' : undefined}
              className={`${inputBase} appearance-none pr-9 ${errors.type ? 'border-rose-500/60' : 'border-border-subtle hover:border-border-strong'}`}
            >
              {RELEASE_TYPE_OPTIONS.map((typeOption) => (
                <option key={typeOption} value={typeOption} className="bg-surface text-text-primary">
                  {typeOption}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            />
          </div>
          {fieldError('type')}
        </div>

        <div>
          <label
            htmlFor="release-status"
            className="mb-1.5 block text-xs font-medium tracking-wide text-text-secondary"
          >
            Release Status <span className="text-accent-violet">*</span>
          </label>
          <div className="relative">
            <select
              id="release-status"
              name="status"
              value={values.status}
              onChange={(e) => handleChange('status', e.target.value)}
              aria-invalid={Boolean(errors.status)}
              aria-describedby={errors.status ? 'error-status' : undefined}
              className={`${inputBase} appearance-none pr-9 ${errors.status ? 'border-rose-500/60' : 'border-border-subtle hover:border-border-strong'}`}
            >
              {RELEASE_STATUS_OPTIONS.map((statusOption) => (
                <option key={statusOption} value={statusOption} className="bg-surface text-text-primary">
                  {statusOption}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            />
          </div>
          {fieldError('status')}
        </div>
      </div>

      {/* Creator + Release Date row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="release-creator"
            className="mb-1.5 block text-xs font-medium tracking-wide text-text-secondary"
          >
            Artist or Director <span className="text-accent-violet">*</span>
          </label>
          <input
            id="release-creator"
            name="creator"
            type="text"
            value={values.creator}
            onChange={(e) => handleChange('creator', e.target.value)}
            placeholder="e.g. Aria Vance · Dir. Kaelen Ortiz"
            aria-invalid={Boolean(errors.creator)}
            aria-describedby={errors.creator ? 'error-creator' : undefined}
            className={`${inputBase} ${errors.creator ? 'border-rose-500/60' : 'border-border-subtle hover:border-border-strong'}`}
          />
          {fieldError('creator')}
        </div>

        <div>
          <label
            htmlFor="release-date"
            className="mb-1.5 block text-xs font-medium tracking-wide text-text-secondary"
          >
            Release Date <span className="text-accent-violet">*</span>
          </label>
          <input
            id="release-date"
            name="releaseDate"
            type="date"
            value={values.releaseDate}
            onChange={(e) => handleChange('releaseDate', e.target.value)}
            aria-invalid={Boolean(errors.releaseDate)}
            aria-describedby={errors.releaseDate ? 'error-releaseDate' : undefined}
            className={`${inputBase} tabular-nums ${errors.releaseDate ? 'border-rose-500/60' : 'border-border-subtle hover:border-border-strong'}`}
          />
          {fieldError('releaseDate')}
        </div>
      </div>

      {/* Description (optional) */}
      <div>
        <label
          htmlFor="release-summary"
          className="mb-1.5 flex items-center justify-between text-xs font-medium tracking-wide text-text-secondary"
        >
          <span>Description</span>
          <span className="text-[11px] font-normal text-text-muted">Optional</span>
        </label>
        <textarea
          id="release-summary"
          name="summary"
          rows={3}
          value={values.summary}
          onChange={(e) => handleChange('summary', e.target.value)}
          placeholder="Short creative synopsis or production note..."
          className={`${inputBase} resize-none border-border-subtle hover:border-border-strong`}
        />
      </div>

      {/* Artwork preset selector (optional) */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium tracking-wide text-text-secondary">
            Artwork Style
          </span>
          <span className="text-[11px] text-text-muted">Optional</span>
        </div>
        <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-8">
          {ARTWORK_OPTIONS.map((preset) => {
            const isSelected = values.artworkVariant === preset.id
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleChange('artworkVariant', preset.id)}
                aria-label={`Select ${preset.label} artwork style`}
                aria-pressed={isSelected}
                title={preset.label}
                className={`group flex flex-col items-center gap-1 rounded-xl p-1 transition-all ${
                  isSelected
                    ? 'bg-surface-elevated ring-2 ring-accent-blue'
                    : 'opacity-75 hover:bg-surface-elevated/60 hover:opacity-100'
                }`}
              >
                <Artwork variant={preset.id} size="sm" className="!h-10 !w-full !rounded-lg" />
              </button>
            )
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse gap-2.5 border-t border-border-subtle pt-5 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-border-subtle bg-transparent px-4 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:border-border-strong hover:bg-surface-hover hover:text-text-primary"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-xl bg-gradient-to-r from-accent-blue to-accent-violet px-5 py-2.5 text-sm font-semibold text-canvas-deep shadow-lg shadow-accent-blue/15 transition-all hover:brightness-110 active:scale-[0.99]"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  )
}
