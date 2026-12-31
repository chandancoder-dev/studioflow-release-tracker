import { useEffect, useState } from 'react'
import { Sidebar } from './Sidebar.jsx'
import { Topbar } from './Topbar.jsx'

export function DashboardLayout({
  activeSection,
  onSelectSection,
  counts,
  onAddRelease,
  children,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (!mobileOpen) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  return (
    <div className="min-h-svh bg-canvas text-text-primary">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={onSelectSection}
        counts={counts}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-h-svh flex-col lg:pl-64">
        <Topbar
          activeSection={activeSection}
          onOpenMobile={() => setMobileOpen(true)}
          onAddRelease={onAddRelease}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-7 sm:px-6 sm:py-9 lg:px-10 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  )
}
