import { ArrowRightLeft, FileText, Sparkles } from 'lucide-react'

/**
 * BulletComparisonPanel renders the Before vs After comparison side by side
 * on desktop (lg:grid-cols-2) and stacked on tablet/mobile.
 */
function BulletComparisonPanel({ originalBullet, improvedBullet }) {
  return (
    <div className="rounded-2xl border border-emerald-sidebar/12 bg-emerald-card p-5 shadow-xs sm:p-6">
      <div className="flex items-center justify-between gap-3 border-b border-emerald-sidebar/10 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-primary/10 text-emerald-primary">
            <ArrowRightLeft className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-emerald-ink">
              Before vs After Comparison
            </h3>
            <p className="text-xs text-emerald-ink/60">
              Side-by-side comparison showing original phrasing next to the
              AI-improved version.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Before card */}
        <div className="rounded-2xl border border-emerald-sidebar/12 bg-emerald-bg/70 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-emerald-ink/70 uppercase">
              <FileText className="h-3.5 w-3.5 text-emerald-sidebar" />
              Before (Original)
            </span>
            <span className="rounded-full bg-emerald-sidebar/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-ink/70">
              Draft
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-emerald-ink/85">
            {originalBullet}
          </p>
        </div>

        {/* After card */}
        <div className="rounded-2xl border border-emerald-primary/30 bg-emerald-primary/5 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-emerald-primary uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              After (AI Improved)
            </span>
            <span className="rounded-full bg-emerald-accent/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-primary">
              AI Generated
            </span>
          </div>

          <p className="mt-3 text-sm font-medium leading-relaxed text-emerald-ink">
            {improvedBullet}
          </p>
        </div>
      </div>
    </div>
  )
}

export default BulletComparisonPanel