import { useCallback, useMemo, useState } from 'react'
import { Disc3, CalendarClock, Clapperboard, CheckCircle2 } from 'lucide-react'
import { DashboardLayout } from '../components/layout/DashboardLayout.jsx'
import { StatCard } from '../components/ui/StatCard.jsx'
import { Toast } from '../components/ui/Toast.jsx'
import { WelcomeSection } from '../components/dashboard/WelcomeSection.jsx'
import { FeaturedRelease } from '../components/dashboard/FeaturedRelease.jsx'
import { UpcomingReleases } from '../components/dashboard/UpcomingReleases.jsx'
import { PastReleases } from '../components/dashboard/PastReleases.jsx'
import { ReleaseModal } from '../components/releases/ReleaseModal.jsx'
import { DeleteConfirmation } from '../components/releases/DeleteConfirmation.jsx'
import { useReleases } from '../hooks/useReleases.js'
import {
  getReleaseMetrics,
  getUpcomingReleases,
  getPastReleases,
  getFeaturedRelease,
} from '../data/releases.js'

export function Dashboard() {
  const { releases, addRelease, updateRelease, deleteRelease } = useReleases()
  const [activeSection, setActiveSection] = useState('overview')

  // Modal & feedback state
  const [modalState, setModalState] = useState({ isOpen: false, mode: 'create', release: null })
  const [releaseToDelete, setReleaseToDelete] = useState(null)
  const [toast, setToast] = useState(null)

  const dismissToast = useCallback(() => setToast(null), [])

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

  const secondaryUpcoming = useMemo(
    () => upcomingReleases.filter((r) => r.id !== featuredRelease?.id),
    [upcomingReleases, featuredRelease],
  )

  const renderSection = () => {
    if (activeSection === 'all') {
      return (
        <div className="space-y-9">
          <WelcomeSection
            eyebrow="Studio Catalog"
            title="All studio releases."
            subtitle="Complete directory of music and film projects across every stage of production."
            metrics={metrics}
          />
          <UpcomingReleases
            releases={[...upcomingReleases, ...pastReleases]}
            title="Complete Release Slate"
            subtitle="Every active, scheduled, draft, and released project in one ledger."
            emptyMessage="No releases yet. Click Add Release to create your first project."
            onEdit={openEditModal}
            onDelete={handleRequestDelete}
          />
        </div>
      )
    }

    if (activeSection === 'upcoming') {
      return (
        <div className="space-y-9">
          <WelcomeSection
            eyebrow="Upcoming Slate"
            title="What's coming next."
            subtitle="Future-dated drops, films in production, and early drafts on the calendar."
            metrics={metrics}
          />
          <FeaturedRelease
            release={featuredRelease}
            onEdit={openEditModal}
            onDelete={handleRequestDelete}
          />
          <UpcomingReleases
            releases={upcomingReleases}
            title="All Upcoming Projects"
            subtitle="Ordered chronologically by target release date."
            onEdit={openEditModal}
            onDelete={handleRequestDelete}
          />
        </div>
      )
    }

    if (activeSection === 'past') {
      return (
        <div className="space-y-9">
          <WelcomeSection
            eyebrow="Catalog Archive"
            title="Past releases."
            subtitle="Projects with release dates prior to today, retaining their explicit status."
          />
          <PastReleases
            releases={pastReleases}
            title="Past Release Catalog"
            subtitle="Sorted by most recent release date."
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
            onEdit={openEditModal}
            onDelete={handleRequestDelete}
          />

          <PastReleases
            releases={pastReleases}
            title="Past Releases"
            subtitle="Projects whose release date has passed."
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
