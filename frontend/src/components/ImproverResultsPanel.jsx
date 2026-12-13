

import { useState } from 'react'
import {
  Check,
  CheckCircle2,
  Copy,
  Sparkles,
  Tags,
  Zap,
  Loader2,
} from 'lucide-react'
import BulletComparisonPanel from './BulletComparisonPanel'

function ImproverResultsPanel({ isLoading, result }) {
  const [copied, setCopied] = useState(false)

  // Safely prepare results received from the backend
  const actionVerbs = Array.isArray(result?.actionVerbs)
    ? result.actionVerbs
    : []

  const stopWords = new Set([
    'and', 'the', 'with', 'for', 'from', 'that',
    'this', 'using', 'into', 'your', 'you', 'are',
    'was', 'were', 'have', 'has', 'had', 'a', 'an',
    'in', 'on', 'of', 'to', 'or', 'by', 'as'
  ])

  const detectedKeywords = Array.isArray(result?.detectedKeywords)
    ? [...new Set(
        result.detectedKeywords
          .map((word) => String(word).trim())
          .filter((word) => word && !stopWords.has(word.toLowerCase()))
      )]
    : []

  const handleCopyResult = async () => {
    if (!result?.improvedBullet) return

    try {
      await navigator.clipboard.writeText(result.improvedBullet)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Copy failed:', error)
      setCopied(false)
    }
  }

  // Loading state
  if (isLoading) {
    return (
      <section
        aria-live="polite"
        aria-label="Generating improved resume bullet point"
        className="rounded-3xl border border-emerald-sidebar/12 bg-emerald-card p-6 shadow-sm sm:p-8"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-primary/10 text-emerald-primary">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>

          <div>
            <h2 className="text-base font-semibold text-emerald-ink">
              Generating Your Improved Bullet Point...
            </h2>
            <p className="text-xs text-emerald-ink/65">
              Analyzing your resume content, job role, and relevant keywords.
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4 animate-pulse">
          <div className="h-28 rounded-2xl bg-emerald-bg" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="h-24 rounded-2xl bg-emerald-bg" />
            <div className="h-24 rounded-2xl bg-emerald-bg" />
          </div>
          <div className="h-36 rounded-2xl bg-emerald-bg" />
        </div>
      </section>
    )
  }

  // Empty state
  if (!result) {
    return (
      <section
        aria-label="Results empty state"
        className="rounded-3xl border border-dashed border-emerald-sidebar/20 bg-emerald-card p-8 text-center shadow-xs sm:p-10"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-primary/10 text-emerald-primary">
          <Sparkles className="h-6 w-6" />
        </div>

        <h2 className="mt-4 text-lg font-semibold text-emerald-ink">
          Your Improved Resume Results Will Appear Here
        </h2>

        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-emerald-ink/65">
          Enter your original bullet point above and press{' '}
          <span className="font-semibold text-emerald-ink">
            Improve My Bullet Point
          </span>{' '}
          to see your personalized results.
        </p>

        <div className="mx-auto mt-6 grid max-w-2xl grid-cols-1 gap-3 text-left sm:grid-cols-2">
          {[
            'Improved Resume Bullet Point + Copy button',
            'Professional Action Verbs',
            'Skills and Keywords Detection',
            'Before vs After Comparison',
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-2.5 rounded-xl border border-emerald-sidebar/10 bg-emerald-bg/70 px-3.5 py-2.5 text-xs font-medium text-emerald-ink/80"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-primary" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>
    )
  }

  // Results state
  return (
    <section
      aria-label="Improved resume bullet point results"
      className="space-y-6"
    >
      {/* Improved Bullet Point */}
      <div className="rounded-3xl border border-emerald-primary/25 bg-emerald-card p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-emerald-sidebar/10 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-primary text-white shadow-xs">
              <Sparkles className="h-4 w-4" />
            </span>

            <div>
              <h2 className="text-base font-semibold text-emerald-ink sm:text-lg">
                Improved Resume Bullet Point
              </h2>
              <p className="text-xs text-emerald-ink/60">
                Personalized for {result.jobRole} ({result.experienceLevel})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyResult}
            disabled={!result.improvedBullet}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-all duration-200 ${
              copied
                ? 'border-emerald-accent bg-emerald-accent text-white shadow-xs'
                : 'border-emerald-primary/25 bg-emerald-bg text-emerald-primary hover:border-emerald-primary hover:bg-emerald-primary hover:text-white'
            }`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Result</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-5 rounded-2xl border border-emerald-primary/20 bg-emerald-bg/70 p-5">
          <p className="text-base font-medium leading-relaxed text-emerald-ink">
            • {result.improvedBullet}
          </p>
        </div>
      </div>

      {/* Action Verbs and Keywords */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-sidebar/12 bg-emerald-card p-5 shadow-xs sm:p-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-primary/10 text-emerald-primary">
              <Zap className="h-4 w-4" />
            </span>

            <div>
              <h3 className="text-sm font-semibold text-emerald-ink">
                Professional Action Verbs
              </h3>
              <p className="text-xs text-emerald-ink/60">
                Identified in your improved bullet point
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {actionVerbs.length > 0 ? (
              actionVerbs.map((verb) => (
                <span
                  key={verb}
                  className="rounded-xl border border-emerald-primary/25 bg-emerald-primary/8 px-3 py-1.5 text-xs font-semibold text-emerald-primary transition-colors hover:bg-emerald-primary hover:text-white"
                >
                  {verb}
                </span>
              ))
            ) : (
              <p className="text-xs text-emerald-ink/60">
                No action verbs detected.
              </p>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-sidebar/12 bg-emerald-card p-5 shadow-xs sm:p-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-primary/10 text-emerald-primary">
              <Tags className="h-4 w-4" />
            </span>

            <div>
              <h3 className="text-sm font-semibold text-emerald-ink">
                Skills &amp; Keywords Detected
              </h3>
              <p className="text-xs text-emerald-ink/60">
                {result.hasTargetJd
                  ? 'Relevant terms found in your target job description'
                  : 'Terms identified from your resume bullet'}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {detectedKeywords.length > 0 ? (
              detectedKeywords.map((keyword) => (
                <span
                  key={keyword}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-sidebar/12 bg-emerald-bg px-3 py-1.5 text-xs font-medium text-emerald-sidebar"
                >
                  <CheckCircle2 className="h-3 w-3 text-emerald-accent" />
                  {keyword}
                </span>
              ))
            ) : (
              <p className="text-xs text-emerald-ink/60">
                No matching keywords detected.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Before vs After */}
      <BulletComparisonPanel
        originalBullet={result.originalBullet}
        improvedBullet={result.improvedBullet}
      />
    </section>
  )
}

export default ImproverResultsPanel
