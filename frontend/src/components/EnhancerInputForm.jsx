import {
  AlertCircle,
  Briefcase,
  ChevronDown,
  GraduationCap,
  Loader2,
  RotateCcw,
  Wand2,
} from 'lucide-react'
import { EXPERIENCE_LEVELS } from '../data/enhancerData'

/**
 * EnhancerInputForm collects the user's Job Role, Experience Level,
 * Original Resume Bullet Point, and optional Target Job Description.
 */
function EnhancerInputForm({
  jobRole,
  onJobRoleChange,
  experienceLevel,
  onExperienceLevelChange,
  originalBullet,
  onOriginalBulletChange,
  targetJobDescription,
  onTargetJobDescriptionChange,
  errorMessage,
  isLoading,
  onLoadSample,
  onReset,
  onSubmit,
}) {
  return (
    <section className="rounded-3xl border border-emerald-sidebar/12 bg-emerald-card p-6 shadow-sm sm:p-8">
      <form onSubmit={onSubmit} className="space-y-6">
        {/* Card header with quick-fill & reset controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-sidebar/10 pb-4">
          <div>
            <h2 className="text-base font-semibold text-emerald-ink sm:text-lg">
              Input Your Resume Details
            </h2>
            <p className="mt-0.5 text-xs text-emerald-ink/60">
              Fill in your role and bullet point below to preview a tailored
              sample improvement.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onLoadSample}
              disabled={isLoading}
              className="rounded-xl border border-emerald-primary/25 bg-emerald-bg px-3 py-1.5 text-xs font-semibold text-emerald-primary transition-colors hover:bg-emerald-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              Load Sample
            </button>
            <button
              type="button"
              onClick={onReset}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-sidebar/15 bg-emerald-card px-3 py-1.5 text-xs font-medium text-emerald-ink/75 transition-colors hover:border-emerald-sidebar/30 hover:text-emerald-ink disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Job Role & Experience Level */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label
              htmlFor="job-role"
              className="block text-sm font-semibold text-emerald-ink"
            >
              Job Role
            </label>
            <div className="relative mt-2">
              <Briefcase className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-emerald-primary/75" />
              <input
                id="job-role"
                type="text"
                value={jobRole}
                onChange={(event) => onJobRoleChange(event.target.value)}
                placeholder="e.g., Frontend Engineer, Product Analyst"
                className="w-full rounded-xl border border-emerald-sidebar/15 bg-emerald-bg/50 py-2.5 pr-4 pl-10 text-sm text-emerald-ink placeholder:text-emerald-ink/40 transition-all focus:border-emerald-primary focus:bg-white focus:ring-3 focus:ring-emerald-primary/15 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="experience-level"
              className="block text-sm font-semibold text-emerald-ink"
            >
              Experience Level
            </label>
            <div className="relative mt-2">
              <GraduationCap className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-emerald-primary/75" />
              <select
                id="experience-level"
                value={experienceLevel}
                onChange={(event) => onExperienceLevelChange(event.target.value)}
                className="w-full appearance-none rounded-xl border border-emerald-sidebar/15 bg-emerald-bg/50 py-2.5 pr-10 pl-10 text-sm font-medium text-emerald-ink transition-all focus:border-emerald-primary focus:bg-white focus:ring-3 focus:ring-emerald-primary/15 focus:outline-none"
              >
                {EXPERIENCE_LEVELS.map((level) => (
                  <option key={level.value} value={level.value}>
                    {level.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-emerald-ink/50" />
            </div>
          </div>
        </div>

        {/* Original Resume Bullet Point */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="original-bullet"
              className="block text-sm font-semibold text-emerald-ink"
            >
              Original Resume Bullet Point
            </label>
            <span className="text-xs text-emerald-ink/50">
              {originalBullet.length} characters
            </span>
          </div>

          <textarea
            id="original-bullet"
            rows={4}
            value={originalBullet}
            onChange={(event) => onOriginalBulletChange(event.target.value)}
            placeholder="Paste a bullet point from your resume, e.g.&#10;Worked on the company React dashboard, fixed UI bugs, and helped connect backend APIs."
            className="mt-2 w-full rounded-2xl border border-emerald-sidebar/15 bg-emerald-bg/50 px-4 py-3.5 text-sm leading-relaxed text-emerald-ink placeholder:text-emerald-ink/40 transition-all focus:border-emerald-primary focus:bg-white focus:ring-3 focus:ring-emerald-primary/15 focus:outline-none"
          />

          {errorMessage && (
            <div
              role="alert"
              className="mt-2 flex items-center gap-2 text-xs font-medium text-red-600"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}
        </div>

        {/* Optional Target Job Description */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="target-jd"
              className="block text-sm font-semibold text-emerald-ink"
            >
              Target Job Description{' '}
              <span className="font-normal text-emerald-ink/50">
                (Optional)
              </span>
            </label>
            <span className="text-xs text-emerald-ink/50">
              Helps detect matching skills
            </span>
          </div>

          <textarea
            id="target-jd"
            rows={3}
            value={targetJobDescription}
            onChange={(event) =>
              onTargetJobDescriptionChange(event.target.value)
            }
            placeholder="Paste key requirements from the job posting to highlight matching keywords (e.g., React, Tailwind CSS, REST APIs)..."
            className="mt-2 w-full rounded-2xl border border-emerald-sidebar/15 bg-emerald-bg/50 px-4 py-3 text-sm leading-relaxed text-emerald-ink placeholder:text-emerald-ink/40 transition-all focus:border-emerald-primary focus:bg-white focus:ring-3 focus:ring-emerald-primary/15 focus:outline-none"
          />
        </div>

        {/* Primary Action Row */}
        <div className="flex flex-col justify-between gap-4 border-t border-emerald-sidebar/10 pt-5 sm:flex-row sm:items-center">
          <p className="text-xs text-emerald-ink/60">
            Powered by <span className="font-semibold text-emerald-primary">Groq AI</span> — generating real AI-powered resume improvements.
          </p>

          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-accent hover:shadow-md focus:outline-2 focus:outline-offset-2 focus:outline-emerald-primary active:translate-y-0 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Generating with Groq AI...</span>
              </>
            ) : (
              <>
                <Wand2 className="h-4 w-4" />
                <span>Improve My Bullet Point</span>
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  )
}

export default EnhancerInputForm
