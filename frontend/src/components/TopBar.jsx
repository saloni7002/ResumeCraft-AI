import { Menu, Sparkles, CheckCircle2 } from 'lucide-react'

/**
 * TopBar sits at the top of the main content area.
 * Displays the mobile menu button, current view label, and status actions.
 */
function TopBar({ activeSectionLabel, onOpenMobile, onResetOverview }) {
  return (
    <header className="sticky top-0 z-20 border-b border-emerald-sidebar/10 bg-emerald-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobile}
            className="inline-flex items-center justify-center rounded-xl border border-emerald-sidebar/15 bg-emerald-card p-2 text-emerald-ink shadow-xs hover:border-emerald-primary/40 hover:text-emerald-primary lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-ink/60">
              <span>ResumeCraft AI</span>
              <span>/</span>
              <span className="text-emerald-primary">{activeSectionLabel}</span>
            </div>
            <h1 className="text-base font-semibold text-emerald-ink sm:text-lg">
              Emerald Professional Workspace
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1.5 rounded-full border border-emerald-primary/20 bg-emerald-primary/8 px-3 py-1.5 text-xs font-medium text-emerald-primary sm:flex">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Vite + Tailwind Setup Verified</span>
          </div>

          <button
            type="button"
            onClick={onResetOverview}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-primary px-4 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-accent focus:outline-2 focus:outline-offset-2 focus:outline-emerald-primary"
          >
            <Sparkles className="h-4 w-4" />
            <span>Overview</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default TopBar
