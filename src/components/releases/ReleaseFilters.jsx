import { RotateCcw, ChevronDown } from 'lucide-react'
import { RELEASE_STATUS_OPTIONS } from '../../data/releases.js'
import { TYPE_FILTER_OPTIONS, hasActiveFilters } from '../../utils/filters.js'
import { SearchInput } from './SearchInput.jsx'

const selectBase =
  'w-full appearance-none rounded-xl border border-border-subtle bg-canvas-deep py-2.5 pr-9 pl-3.5 text-sm text-text-primary transition-colors hover:border-border-strong focus:border-accent-blue focus:outline-none focus:ring-2 focus:ring-accent-blue/25 sm:w-auto sm:min-w-[148px]'

export function ReleaseFilters({
  filters,
  onChange,
  onClear,
  resultCount,
  totalCount,
}) {
  const isFiltered = hasActiveFilters(filters)

  return (
    <section
      aria-label="Search and filter releases"
      className="rounded-card border border-border-subtle bg-surface/90 p-3.5 shadow-panel sm:p-4"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchInput
          value={filters.query}
          onChange={(query) => onChange({ ...filters, query })}
        />

        <div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center lg:flex-nowrap">
          {/* Type filter */}
          <div className="relative">
            <label htmlFor="filter-type" className="sr-only">
              Filter by release type
            </label>
            <select
              id="filter-type"
              value={filters.type}
              onChange={(e) => onChange({ ...filters, type: e.target.value })}
              className={`${selectBase} ${
                filters.type !== 'All' ? 'border-accent-blue/50 bg-accent-blue-soft/40' : ''
              }`}
            >
              {TYPE_FILTER_OPTIONS.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  className="bg-surface text-text-primary"
                >
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            />
          </div>

          {/* Status filter */}
          <div className="relative">
            <label htmlFor="filter-status" className="sr-only">
              Filter by release status
            </label>
            <select
              id="filter-status"
              value={filters.status}
              onChange={(e) => onChange({ ...filters, status: e.target.value })}
              className={`${selectBase} ${
                filters.status !== 'All' ? 'border-accent-violet/50 bg-accent-violet-soft/40' : ''
              }`}
            >
              <option value="All" className="bg-surface text-text-primary">
                All Statuses
              </option>
              {RELEASE_STATUS_OPTIONS.map((statusOption) => (
                <option
                  key={statusOption}
                  value={statusOption}
                  className="bg-surface text-text-primary"
                >
                  {statusOption}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            />
          </div>

          {isFiltered && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-transparent px-3.5 py-2.5 text-xs font-medium text-text-secondary transition-colors hover:border-border-strong hover:bg-surface-hover hover:text-text-primary whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Result summary bar */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-2.5 text-xs text-text-muted">
        <p className="tabular-nums">
          {isFiltered ? (
            <>
              Showing <strong className="font-semibold text-text-primary">{resultCount}</strong> of{' '}
              <strong className="font-semibold text-text-secondary">{totalCount}</strong>{' '}
              {totalCount === 1 ? 'release' : 'releases'}
            </>
          ) : (
            <>
              <strong className="font-semibold text-text-primary">{totalCount}</strong>{' '}
              {totalCount === 1 ? 'release' : 'releases'} in this view
            </>
          )}
        </p>

        {isFiltered && (
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-accent-blue">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-blue" aria-hidden="true" />
            Filters active
          </span>
        )}
      </div>
    </section>
  )
}
