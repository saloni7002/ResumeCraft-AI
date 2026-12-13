import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Palette,
  Sparkles,
} from 'lucide-react'
import StatCard from '../components/StatCard'
import FeatureCard from '../components/FeatureCard'
import ResumePreviewCard from '../components/ResumePreviewCard'
import {
  PLATFORM_FEATURES,
  SETUP_CHECKLIST,
  STACK_STATS,
  THEME_SWATCHES,
} from '../data/landingData'
import { NAV_ITEMS } from '../data/navigation'

/**
 * LandingPage serves as the initial verification screen for ResumeCraft AI.
 * It confirms React, Vite, Tailwind CSS, Lucide icons, and the Emerald Professional theme.
 */
function LandingPage({ activeNav, onSelectNav }) {
  const selectedNavItem = NAV_ITEMS.find((item) => item.id === activeNav)
  const isOverview = activeNav === 'overview'

  return (
    <div className="space-y-8">
      {/* Contextual banner when a future module is clicked in the sidebar */}
      {!isOverview && selectedNavItem && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-primary/25 bg-emerald-primary/8 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-primary text-white">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-emerald-ink">
                {selectedNavItem.label} module is ready for use
              </p>

              <p className="text-xs text-emerald-ink/70">
                The Phase 1 frontend foundation is complete. FastAPI backend
                and Groq AI integration are implemented and tested locally.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectNav('overview')}
            className="rounded-xl bg-emerald-card px-3.5 py-2 text-xs font-semibold text-emerald-primary shadow-xs ring-1 ring-emerald-primary/20 hover:bg-emerald-primary hover:text-white"
          >
            Back to Overview
          </button>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-emerald-sidebar/12 bg-emerald-card p-7 shadow-sm sm:p-10">
        {/* Subtle decorative emerald glow */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-emerald-accent/12 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-accent/30 bg-emerald-accent/10 px-3.5 py-1 text-xs font-semibold text-emerald-primary">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI-Powered Resume Improvement Platform</span>
            </div>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-emerald-ink sm:text-4xl">
              Build tailored, ATS-ready resumes with{' '}
              <span className="text-emerald-primary">ResumeCraft AI</span>
            </h2>

            <p className="mt-3.5 text-base leading-relaxed text-emerald-ink/75">
              Welcome to ResumeCraft AI! Our React frontend, FastAPI backend,
              and Groq AI integration are implemented and tested locally.
              Improve your resume bullet points with AI-powered suggestions.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#setup-checklist"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-primary px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-accent"
              >
                <span>Verify Setup Checklist</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => onSelectNav('builder')}
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-sidebar/15 bg-emerald-bg px-5 py-2.5 text-sm font-semibold text-emerald-ink transition-colors hover:border-emerald-primary/40 hover:text-emerald-primary"
              >
                Preview Upcoming Modules
              </button>
            </div>
          </div>

          {/* Theme Palette Swatches */}
          <div className="shrink-0 rounded-2xl border border-emerald-sidebar/10 bg-emerald-bg p-4 lg:w-72">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-ink">
              <Palette className="h-4 w-4 text-emerald-primary" />
              <span>Emerald Professional Palette</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {THEME_SWATCHES.map((swatch) => (
                <div
                  key={swatch.name}
                  className="flex items-center gap-2.5 rounded-xl border border-emerald-sidebar/10 bg-emerald-card px-2.5 py-2"
                >
                  <span
                    className="h-5 w-5 shrink-0 rounded-md border border-black/10"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold text-emerald-ink">
                      {swatch.name}
                    </p>
                    <p className="font-mono text-[10px] text-emerald-ink/60">
                      {swatch.hex}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Top Stack Summary Cards */}
      <section aria-label="Tech stack summary">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {STACK_STATS.map((stat) => (
            <StatCard
              key={stat.id}
              label={stat.label}
              value={stat.value}
              detail={stat.detail}
              icon={stat.icon}
            />
          ))}
        </div>
      </section>

      {/* Main Content Grid: Capabilities + Sample Resume Preview */}
      <section className="grid grid-cols-1 gap-8 xl:grid-cols-12">
        {/* Left column: Features & Setup Checklist */}
        <div className="space-y-8 xl:col-span-7">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-emerald-ink">
                  Planned Workspace Capabilities
                </h2>
                <p className="text-sm text-emerald-ink/65">
                  Modular architecture ready to expand step by step.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PLATFORM_FEATURES.map((feature) => (
                <FeatureCard
                  key={feature.id}
                  title={feature.title}
                  description={feature.description}
                  status={feature.status}
                  icon={feature.icon}
                />
              ))}
            </div>
          </div>

          {/* Setup Verification Checklist */}
          <div
            id="setup-checklist"
            className="rounded-2xl border border-emerald-sidebar/12 bg-emerald-card p-6 shadow-xs"
          >
            <h2 className="text-base font-semibold text-emerald-ink">
              Frontend Setup Verification
            </h2>
            <p className="mt-1 text-xs text-emerald-ink/65">
              Everything below confirms your React + Vite + Tailwind setup is
              working properly.
            </p>

            <ul className="mt-4 space-y-3">
              {SETUP_CHECKLIST.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-emerald-sidebar/8 bg-emerald-bg/70 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    {item.done ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-primary" />
                    ) : (
                      <Clock className="h-4 w-4 shrink-0 text-emerald-ink/45" />
                    )}
                    <span className="text-sm text-emerald-ink">
                      {item.title}
                    </span>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      item.done
                        ? 'bg-emerald-accent/15 text-emerald-primary'
                        : 'bg-emerald-sidebar/10 text-emerald-ink/60'
                    }`}
                  >
                    {item.done ? 'Verified' : 'Later Phase'}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right column: Interactive Resume Preview Card */}
        <div className="xl:col-span-5">
          <ResumePreviewCard />
        </div>
      </section>
    </div>
  )
}

export default LandingPage
