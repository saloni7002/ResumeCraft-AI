import { useState } from 'react'
import { Award, Briefcase, GraduationCap, Mail, MapPin } from 'lucide-react'

/**
 * ResumePreviewCard renders a static, realistic executive resume mockup
 * so the user can visually verify layout typography and Emerald theme contrast.
 */
function ResumePreviewCard() {
  const [accentStyle, setAccentStyle] = useState('emerald')

  const isEmeraldHeader = accentStyle === 'emerald'

  return (
    <aside className="rounded-2xl border border-emerald-sidebar/12 bg-emerald-card p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-sidebar/10 pb-4">
        <div>
          <span className="text-xs font-semibold tracking-wider text-emerald-primary uppercase">
            Sample Resume Preview
          </span>
          <h2 className="mt-0.5 text-base font-semibold text-emerald-ink">
            Interactive Layout Check
          </h2>
        </div>

        {/* Simple React state toggle to verify interactive styling */}
        <div className="inline-flex rounded-xl bg-emerald-bg p-1 ring-1 ring-emerald-sidebar/10">
          <button
            type="button"
            onClick={() => setAccentStyle('emerald')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
              isEmeraldHeader
                ? 'bg-emerald-primary text-white shadow-xs'
                : 'text-emerald-ink/70 hover:text-emerald-ink'
            }`}
          >
            Emerald
          </button>
          <button
            type="button"
            onClick={() => setAccentStyle('classic')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
              !isEmeraldHeader
                ? 'bg-emerald-sidebar text-white shadow-xs'
                : 'text-emerald-ink/70 hover:text-emerald-ink'
            }`}
          >
            Executive
          </button>
        </div>
      </div>

      {/* Document sheet mockup */}
      <div className="mt-5 overflow-hidden rounded-xl border border-emerald-sidebar/15 bg-white shadow-xs">
        <div
          className={`px-5 py-4 text-white transition-colors ${
            isEmeraldHeader ? 'bg-emerald-primary' : 'bg-emerald-sidebar'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold tracking-tight">Aarav Mehta</h3>
              <p className="text-xs text-emerald-50/90">
                Full-Stack Product Engineer
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white">
              <Award className="h-3 w-3" />
              Sample Layout
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-emerald-50/85">
            <span className="inline-flex items-center gap-1">
              <Mail className="h-3 w-3" />
              aarav.mehta@example.com
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              Bengaluru, India
            </span>
          </div>
        </div>

        <div className="space-y-4 p-5 text-xs text-emerald-ink">
          <div>
            <h4 className="font-semibold tracking-wider text-emerald-primary uppercase">
              Summary
            </h4>
            <p className="mt-1.5 leading-relaxed text-emerald-ink/80">
              Product-focused engineer specializing in responsive React
              interfaces, accessible design systems, and clean API integrations.
            </p>
          </div>

          <div>
            <div className="flex items-center gap-1.5 font-semibold tracking-wider text-emerald-primary uppercase">
              <Briefcase className="h-3.5 w-3.5" />
              <h4>Experience</h4>
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="flex items-center justify-between font-semibold text-emerald-ink">
                <span>Frontend Engineer — ClarityLabs</span>
                <span className="text-[11px] font-normal text-emerald-ink/60">
                  2024 – Present
                </span>
              </div>
              <ul className="list-disc space-y-1 pl-4 text-emerald-ink/80">
                <li>
                  Rebuilt core editor workflow with modular React components and
                  Tailwind CSS.
                </li>
                <li>
                  Reduced UI bundle size by 28% using Vite code-splitting.
                </li>
              </ul>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 font-semibold tracking-wider text-emerald-primary uppercase">
              <GraduationCap className="h-3.5 w-3.5" />
              <h4>Core Skills</h4>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {[
                'React.js',
                'JavaScript',
                'Tailwind CSS',
                'Vite',
                'UI Architecture',
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-emerald-primary/20 bg-emerald-bg px-2 py-0.5 text-[11px] font-medium text-emerald-sidebar"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-emerald-ink/55">
        Static sample preview — dynamic resume editing & AI tailoring will be
        added in upcoming phases.
      </p>
    </aside>
  )
}

export default ResumePreviewCard
