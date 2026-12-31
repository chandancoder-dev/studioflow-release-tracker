import { Menu, Calendar, ChevronRight, Plus } from 'lucide-react'
import { formatTodayLabel } from '../../utils/dates.js'

const SECTION_LABELS = {
  overview: 'Overview',
  all: 'All Releases',
  upcoming: 'Upcoming Releases',
  past: 'Past Releases',
}

export function Topbar({ activeSection, onOpenMobile, onAddRelease }) {
  const currentLabel = SECTION_LABELS[activeSection] ?? 'Overview'
  const todayLabel = formatTodayLabel()

  return (
    <header className="sticky top-0 z-30 border-b border-border-subtle bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Left: mobile trigger + breadcrumb */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobile}
            aria-label="Open navigation menu"
            aria-controls="mobile-studio-nav"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary lg:hidden"
          >
            <Menu className="h-4.5 w-4.5" aria-hidden="true" />
          </button>

          <div className="flex min-w-0 items-center gap-2 text-sm">
            <span className="hidden text-text-muted sm:inline">StudioFlow</span>
            <ChevronRight
              className="hidden h-3.5 w-3.5 shrink-0 text-text-muted/70 sm:inline"
              aria-hidden="true"
            />
            <span className="truncate font-medium text-text-primary">
              {currentLabel}
            </span>
          </div>
        </div>

        {/* Right: current date + Add Release + profile */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <div className="hidden items-center gap-2 rounded-full border border-border-subtle bg-surface/75 px-3 py-1.5 text-xs text-text-secondary md:flex">
            <Calendar className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
            <span className="tabular-nums">{todayLabel}</span>
          </div>

          <button
            type="button"
            onClick={onAddRelease}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-accent-blue to-accent-violet px-3 py-2 text-xs font-semibold text-canvas-deep shadow-lg shadow-accent-blue/15 transition-all hover:brightness-110 active:scale-[0.98] sm:px-3.5 sm:text-sm"
          >
            <Plus className="h-4 w-4 shrink-0" strokeWidth={2.4} aria-hidden="true" />
            <span className="hidden sm:inline">Add Release</span>
            <span className="sm:hidden">Add</span>
          </button>

          <div className="flex items-center gap-2.5">
            <div className="hidden text-right xl:block">
              <p className="text-xs font-medium text-text-primary leading-tight">
                Chandan K R
              </p>
              <p className="text-[11px] text-text-muted leading-tight">
                The Moon Devs
              </p>
            </div>
            <div
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent-blue/25 to-accent-violet/25 text-xs font-semibold text-text-primary ring-1 ring-white/15"
            >
              CK
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
