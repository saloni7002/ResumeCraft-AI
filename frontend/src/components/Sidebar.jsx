import { FileCheck2, X, ShieldCheck } from 'lucide-react'
import { NAV_ITEMS } from '../data/navigation'

/**
 * Sidebar component styled with the Emerald Professional dark green (#123C32).
 * Supports desktop fixed layout and a mobile slide-over drawer.
 */
function Sidebar({ activeNav, onSelectNav, isMobileOpen, onCloseMobile }) {
  return (
    <>
      {/* Mobile backdrop overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-emerald-sidebar text-white shadow-xl transition-transform duration-200 ease-out lg:static lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-primary shadow-sm ring-1 ring-white/15">
              <FileCheck2 className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="block text-base font-semibold tracking-tight text-white">
                ResumeCraft AI
              </span>
              <span className="block text-xs text-emerald-200/75">
                Career Studio
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-emerald-100/70 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 space-y-1.5 px-4 py-6" aria-label="Main navigation">
          <p className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-emerald-200/60 uppercase">
            Workspace
          </p>

          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = activeNav === item.id

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectNav(item.id)
                  onCloseMobile()
                }}
                className={`group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-emerald-primary text-white shadow-sm ring-1 ring-white/15'
                    : 'text-emerald-100/80 hover:bg-white/8 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-emerald-200/70 group-hover:text-emerald-accent'
                    }`}
                  />
                  {item.label}
                </span>

                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-white/8 text-emerald-200/70'
                  }`}
                >
                  {item.badge}
                </span>
              </button>
            )
          })}
        </nav>

        {/* Bottom environment readiness box */}
        <div className="p-4">
          <div className="rounded-2xl border border-white/10 bg-white/6 p-4">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-accent opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-accent" />
              </span>
              <span className="text-xs font-semibold text-white">
                Phase 1: Frontend Ready
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-emerald-100/70">
              React, Vite, Tailwind CSS, and Lucide icons are active. FastAPI
              and Groq AI connect in upcoming phases.
            </p>
            <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-emerald-accent">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Clean local workspace</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
