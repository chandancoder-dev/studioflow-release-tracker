import { useMemo, useState } from 'react'
import { Disc3, CalendarClock, Clapperboard, CheckCircle2 } from 'lucide-react'
import { DashboardLayout } from '../components/layout/DashboardLayout.jsx'
import { StatCard } from '../components/ui/StatCard.jsx'
import { WelcomeSection } from '../components/dashboard/WelcomeSection.jsx'
import { FeaturedRelease } from '../components/dashboard/FeaturedRelease.jsx'
import { UpcomingReleases } from '../components/dashboard/UpcomingReleases.jsx'
import { PastReleases } from '../components/dashboard/PastReleases.jsx'
import {
  releases,
  getReleaseMetrics,
  getUpcomingReleases,
  getPastReleases,
  getFeaturedRelease,
} from '../data/releases.js'

export function Dashboard() {
  const [activeSection, setActiveSection] = useState('overview')

  const metrics = useMemo(() => getReleaseMetrics(releases), [])
  const upcomingReleases = useMemo(() => getUpcomingReleases(releases), [])
  const pastReleases = useMemo(() => getPastReleases(releases), [])
  const featuredRelease = useMemo(() => getFeaturedRelease(releases), [])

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
            subtitle="Scheduled drops, films in production, and early drafts on the calendar."
            metrics={metrics}
          />
          <FeaturedRelease release={featuredRelease} />
          <UpcomingReleases
            releases={upcomingReleases}
            title="All Upcoming Projects"
            subtitle="Ordered chronologically by target release date."
          />
        </div>
      )
    }

    if (activeSection === 'past') {
      return (
        <div className="space-y-9">
          <WelcomeSection
            eyebrow="Catalog Archive"
            title="Previously released."
            subtitle="Finished music and film releases shipped by The Moon Devs."
          />
          <PastReleases
            releases={pastReleases}
            title="Released Catalog"
            subtitle="Published masters sorted by most recent release date."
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
        <FeaturedRelease release={featuredRelease} />

        {/* Editorial split: Upcoming list & Released archive */}
        <div className="space-y-10">
          <UpcomingReleases
            releases={secondaryUpcoming}
            title="Upcoming Releases"
            subtitle="Next projects on the calendar following the featured premiere."
          />

          <PastReleases
            releases={pastReleases}
            title="Past Releases"
            subtitle="Recently shipped projects in the studio archive."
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
    >
      {renderSection()}
    </DashboardLayout>
  )
}
