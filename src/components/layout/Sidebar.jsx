import { useRef } from 'react'
import {
  Clapperboard,
  LayoutGrid,
  Disc3,
  CalendarClock,
  CheckCircle2,
  X,
} from 'lucide-react'
import { useDialogA11y } from '../../hooks/useDialogA11y.js'

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'all', label: 'All Releases', icon: Disc3 },
  { id: 'upcoming', label: 'Upcoming Releases', icon: CalendarClock },
  { id: 'past', label: 'Past Releases', icon: CheckCircle2 },
]

function SidebarContent({ activeSection, onSelectSection, counts, onCloseMobile }) {
  const getCount = (id) => {
    if (id === 'all') return counts.total
    if (id === 'upcoming') return counts.upcoming
    if (id === 'past') return counts.past
    return null
  }

  return (
    <div className="flex h-full flex-col justify-between px-4 py-6">
      <div>
        {/* Brand */}
        <div className="flex items-center justify-between px-2 pb-7">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue-soft to-accent-violet-soft shadow-icon ring-1 ring-white/10">
              <Clapperboard
                className="h-4.5 w-4.5 text-accent-violet"
                strokeWidth={1.9}
                aria-hidden="true"
              />
            </div>
            <div className="min-w-0">
              <p className="font-display text-base font-semibold tracking-tight text-text-primary leading-tight">
                StudioFlow
              </p>
              <p className="truncate text-[11px] font-medium tracking-[0.08em] text-text-muted uppercase">
                The Moon Devs
              </p>
            </div>
          </div>

          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary lg:hidden"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Navigation */}
        <div className="px-2 pb-2">
          <p className="text-[10px] font-medium tracking-[0.16em] text-text-muted uppercase">
            Control Room
          </p>
        </div>

        <nav aria-label="Studio navigation" className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id
            const count = getCount(item.id)

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectSection(item.id)
                  onCloseMobile?.()
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-surface-elevated text-text-primary ring-1 ring-border-strong'
                    : 'text-text-secondary hover:bg-surface/80 hover:text-text-primary'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-2 bottom-2 left-0 w-0.5 rounded-r-full bg-gradient-to-b from-accent-blue to-accent-violet"
                  />
                )}
                <span className="flex min-w-0 items-center gap-3">
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isActive
                        ? 'text-accent-blue'
                        : 'text-text-muted group-hover:text-text-secondary'
                    }`}
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {count !== null && (
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-text-secondary' : 'text-text-muted'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Bottom studio workspace & profile */}
      <div className="space-y-3 pt-6">
        <div className="rounded-xl border border-border-subtle bg-surface/70 px-3.5 py-3">
          <p className="text-[10px] font-medium tracking-[0.14em] text-text-muted uppercase">
            Workspace
          </p>
          <p className="mt-1 text-xs font-medium text-text-primary">
            AI Film & Music Studio
          </p>
          <p className="mt-0.5 text-[11px] text-text-muted">
            Q1 2027 Release Slate
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl px-2 py-2">
          <div
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent-blue/25 to-accent-violet/25 text-xs font-semibold text-text-primary ring-1 ring-white/15"
          >
            CK
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-text-primary">
              Chandan K R
            </p>
            <p className="truncate text-[11px] text-text-muted">
              Creative Producer
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Sidebar({
  activeSection,
  onSelectSection,
  counts,
  mobileOpen,
  onCloseMobile,
}) {
  const drawerRef = useRef(null)
  useDialogA11y(mobileOpen, onCloseMobile, drawerRef)

  return (
    <>
      {/* Desktop rail */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-border-subtle lg:bg-canvas-deep">
        <SidebarContent
          activeSection={activeSection}
          onSelectSection={onSelectSection}
          counts={counts}
        />
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div
          id="mobile-studio-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Studio navigation"
          className="fixed inset-0 z-50 flex lg:hidden"
        >
          <div
            aria-hidden="true"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
          />
          <aside
            ref={drawerRef}
            className="relative z-10 flex w-72 max-w-[85vw] flex-col overflow-y-auto border-r border-border-strong bg-canvas-deep shadow-2xl"
          >
            <SidebarContent
              activeSection={activeSection}
              onSelectSection={onSelectSection}
              counts={counts}
              onCloseMobile={onCloseMobile}
            />
          </aside>
        </div>
      )}
    </>
  )
}
