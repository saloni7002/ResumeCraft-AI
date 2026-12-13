import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import TopBar from '../components/TopBar'
import { NAV_ITEMS } from '../data/navigation'

/**
 * MainLayout provides the shared application shell:
 * - Left Emerald Sidebar (#123C32)
 * - Right scrollable workspace area (#F8FAF7) with TopBar
 */
function MainLayout({ activeNav, onSelectNav, children }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const currentItem =
    NAV_ITEMS.find((item) => item.id === activeNav) || NAV_ITEMS[0]

  return (
    <div className="flex min-h-screen bg-emerald-bg text-emerald-ink">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={onSelectNav}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          activeSectionLabel={currentItem.label}
          onOpenMobile={() => setIsMobileOpen(true)}
          onResetOverview={() => onSelectNav('overview')}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  )
}

export default MainLayout
