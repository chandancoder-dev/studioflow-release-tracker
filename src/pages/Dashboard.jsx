import { useCallback, useMemo, useState } from 'react'
import {
  Disc3,
  CalendarClock,
  Clapperboard,
  CheckCircle2,
  SearchX,
  SlidersHorizontal,
} from 'lucide-react'
import { DashboardLayout } from '../components/layout/DashboardLayout.jsx'
import { StatCard } from '../components/ui/StatCard.jsx'
import { Toast } from '../components/ui/Toast.jsx'
import { EmptyState } from '../components/ui/EmptyState.jsx'
import { WelcomeSection } from '../components/dashboard/WelcomeSection.jsx'
import { FeaturedRelease } from '../components/dashboard/FeaturedRelease.jsx'
import { UpcomingReleases } from '../components/dashboard/UpcomingReleases.jsx'
import { PastReleases } from '../components/dashboard/PastReleases.jsx'
import { ReleaseModal } from '../components/releases/ReleaseModal.jsx'
import { DeleteConfirmation } from '../components/releases/DeleteConfirmation.jsx'
import { ReleaseFilters } from '../components/releases/ReleaseFilters.jsx'
import { useReleases } from '../hooks/useReleases.js'
import {
  getReleaseMetrics,
  getUpcomingReleases,
  getPastReleases,
  getFeaturedRelease,
} from '../data/releases.js'
import {
  FILTER_DEFAULTS,
  filterReleases,
  hasActiveFilters,
} from '../utils/filters.js'

export function Dashboard() {
  const { releases, addRelease, updateRelease, deleteRelease } = useReleases()
  const [activeSection, setActiveSection] = useState('overview')
  const [filters, setFilters] = useState(FILTER_DEFAULTS)

  // Modal & feedback state
  const [modalState, setModalState] = useState({ isOpen: false, mode: 'create', release: null })
  const [releaseToDelete, setReleaseToDelete] = useState(null)
  const [toast, setToast] = useState(null)

  const dismissToast = useCallback(() => setToast(null), [])
  const clearFilters = useCallback(() => setFilters(FILTER_DEFAULTS), [])

  const openCreateModal = useCallback(() => {
    setModalState({ isOpen: true, mode: 'create', release: null })
  }, [])

  const openEditModal = useCallback((release) => {
    setModalState({ isOpen: true, mode: 'edit', release })
  }, [])

  const closeModal = useCallback(() => {
    setModalState({ isOpen: false, mode: 'create', release: null })
  }, [])

  const handleSaveRelease = useCallback(
    (formData) => {
      if (modalState.mode === 'edit' && modalState.release) {
        updateRelease(modalState.release.id, formData)
        setToast({ message: `Updated "${formData.title.trim()}".`, variant: 'success' })
      } else {
        addRelease(formData)
        setToast({ message: `Added "${formData.title.trim()}" to the slate.`, variant: 'success' })
      }
      closeModal()
    },
    [modalState, addRelease, updateRelease, closeModal],
  )

  const handleRequestDelete = useCallback((release) => {
    setReleaseToDelete(release)
  }, [])

  const handleCancelDelete = useCallback(() => {
    setReleaseToDelete(null)
  }, [])

  const handleConfirmDelete = useCallback(
    (release) => {
      deleteRelease(release.id)
      setReleaseToDelete(null)
      setToast({ message: `Deleted "${release.title}".`, variant: 'success' })
    },
    [deleteRelease],
  )

  const metrics = useMemo(() => getReleaseMetrics(releases), [releases])
  const upcomingReleases = useMemo(() => getUpcomingReleases(releases), [releases])
  const pastReleases = useMemo(() => getPastReleases(releases), [releases])
  const featuredRelease = useMemo(() => getFeaturedRelease(releases), [releases])
  const allOrderedReleases = useMemo(
    () => [...upcomingReleases, ...pastReleases],
    [upcomingReleases, pastReleases],
  )

  const filteredAll = useMemo(
    () => filterReleases(allOrderedReleases, filters),
    [allOrderedReleases, filters],
  )
  const filteredUpcoming = useMemo(
    () => filterReleases(upcomingReleases, filters),
    [upcomingReleases, filters],
  )
  const filteredPast = useMemo(
    () => filterReleases(pastReleases, filters),
    [pastReleases, filters],
  )

  const secondaryUpcoming = useMemo(
    () => upcomingReleases.filter((r) => r.id !== featuredRelease?.id),
    [upcomingReleases, featuredRelease],
  )

  const buildEmptyState = (totalInView, scopeLabel) => {
    if (totalInView === 0) {
      return (
        <EmptyState
          icon={Disc3}
          title={`No ${scopeLabel} yet`}
          description="Add a new music or film project to start building this slate."
          actionLabel="Add Release"
          onAction={openCreateModal}
        />
      )
    }

    const hasQuery = filters.query.trim().length > 0
    if (hasQuery) {
      return (
        <EmptyState
          icon={SearchX}
          title={`No results for "${filters.query.trim()}"`}
          description="Try a different title keyword or clear your active filters to see all releases in this view."
          actionLabel="Clear Filters"
          onAction={clearFilters}
        />
      )
    }

    return (
      <EmptyState
        icon={SlidersHorizontal}
        title="No releases match these filters"
        description="Adjust your type or status selections, or clear filters to restore the full list."
        actionLabel="Clear Filters"
        onAction={clearFilters}
      />
    )
  }

  const isFiltered = hasActiveFilters(filters)

  const renderSection = () => {
    if (activeSection === 'all') {
      return (
        <div className="space-y-7">
          <WelcomeSection
            eyebrow="Studio Catalog"
            title="All studio releases."
            subtitle="Complete directory of music and film projects across every stage of production."
            metrics={metrics}
          />
          <ReleaseFilters
            filters={filters}
            onChange={setFilters}
            onClear={clearFilters}
            resultCount={filteredAll.length}
            totalCount={allOrderedReleases.length}
          />
          <UpcomingReleases
            releases={filteredAll}
            title="Complete Release Slate"
            subtitle="Every active, scheduled, draft, and released project in one ledger."
            emptyState={buildEmptyState(allOrderedReleases.length, 'releases')}
            onEdit={openEditModal}
            onDelete={handleRequestDelete}
          />
        </div>
      )
    }

    if (activeSection === 'upcoming') {
      return (
        <div className="space-y-7">
          <WelcomeSection
            eyebrow="Upcoming Slate"
            title="What's coming next."
            subtitle="Today and future-dated releases, retaining each project's explicit status."
            metrics={metrics}
          />
          <ReleaseFilters
            filters={filters}
            onChange={setFilters}
            onClear={clearFilters}
            resultCount={filteredUpcoming.length}
            totalCount={upcomingReleases.length}
          />
          {!isFiltered && (
            <FeaturedRelease
              release={featuredRelease}
              onEdit={openEditModal}
              onDelete={handleRequestDelete}
            />
          )}
          <UpcomingReleases
            releases={filteredUpcoming}
            title="Upcoming Projects"
            subtitle="Ordered chronologically by target release date."
            emptyState={buildEmptyState(upcomingReleases.length, 'upcoming releases')}
            onEdit={openEditModal}
            onDelete={handleRequestDelete}
          />
        </div>
      )
    }

    if (activeSection === 'past') {
      return (
        <div className="space-y-7">
          <WelcomeSection
            eyebrow="Catalog Archive"
            title="Past releases."
            subtitle="Projects with release dates prior to today, retaining their explicit status."
          />
          <ReleaseFilters
            filters={filters}
            onChange={setFilters}
            onClear={clearFilters}
            resultCount={filteredPast.length}
            totalCount={pastReleases.length}
          />
          <PastReleases
            releases={filteredPast}
            title="Past Release Catalog"
            subtitle="Sorted by most recent release date."
            emptyState={buildEmptyState(pastReleases.length, 'past releases')}
            onEdit={openEditModal}
            onDelete={handleRequestDelete}
          />
        </div>
      )
    }

    // Default: Overview
    return (
      <div className="space-y-10">
        <WelcomeSection metrics={metrics} />

        {/* Summary statistics */}
        <section aria-label="Release summary statistics">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Total Releases"
              value={metrics.total}
              meta={`${metrics.musicCount} music · ${metrics.filmCount} film`}
              icon={Disc3}
              variant="primary"
            />
            <StatCard
              label="Upcoming"
              value={metrics.upcoming}
              meta={`${metrics.scheduled} scheduled · ${metrics.draft} draft`}
              icon={CalendarClock}
              variant="upcoming"
            />
            <StatCard
              label="In Production"
              value={metrics.inProduction}
              meta="Active studio work"
              icon={Clapperboard}
              variant="production"
            />
            <StatCard
              label="Released"
              value={metrics.released}
              meta="Live in catalog"
              icon={CheckCircle2}
              variant="released"
            />
          </div>
        </section>

        {/* Featured spotlight */}
        <FeaturedRelease
          release={featuredRelease}
          onEdit={openEditModal}
          onDelete={handleRequestDelete}
        />

        {/* Upcoming list & Past archive */}
        <div className="space-y-10">
          <UpcomingReleases
            releases={secondaryUpcoming}
            title="Upcoming Releases"
            subtitle="Next projects on the calendar following the featured premiere."
            emptyState={buildEmptyState(secondaryUpcoming.length, 'additional upcoming releases')}
            onEdit={openEditModal}
            onDelete={handleRequestDelete}
          />

          <PastReleases
            releases={pastReleases}
            title="Past Releases"
            subtitle="Projects whose release date has passed."
            emptyState={buildEmptyState(pastReleases.length, 'past releases')}
            onEdit={openEditModal}
            onDelete={handleRequestDelete}
          />
        </div>
      </div>
    )
  }

  return (
    <DashboardLayout
      activeSection={activeSection}
      onSelectSection={setActiveSection}
      counts={metrics}
      onAddRelease={openCreateModal}
    >
      {renderSection()}

      <ReleaseModal
        isOpen={modalState.isOpen}
        mode={modalState.mode}
        release={modalState.release}
        onClose={closeModal}
        onSave={handleSaveRelease}
      />

      <DeleteConfirmation
        release={releaseToDelete}
        onCancel={handleCancelDelete}
        onConfirm={handleConfirmDelete}
      />

      <Toast toast={toast} onDismiss={dismissToast} />
    </DashboardLayout>
  )
}
