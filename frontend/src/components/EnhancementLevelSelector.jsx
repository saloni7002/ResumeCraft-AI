import { Check } from 'lucide-react'
import { IMPROVEMENT_LEVELS } from '../data/enhancerData'

/**
 * EnhancementLevelSelector lets the user pick one of three improvement tones:
 * Professional, Strong and Impactful, or Concise.
 */
function EnhancementLevelSelector({ selectedLevel, onSelectLevel }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-emerald-ink">
        Improvement Level
      </label>
      <p className="mt-0.5 text-xs text-emerald-ink/60">
        Choose the writing style for your enhanced resume bullet points.
      </p>

      <div
        className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3"
        role="radiogroup"
        aria-label="Improvement level"
      >
        {IMPROVEMENT_LEVELS.map((level) => {
          const Icon = level.icon
          const isSelected = selectedLevel === level.id

          return (
            <button
              key={level.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectLevel(level.id)}
              className={`group relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-200 ${
                isSelected
                  ? 'border-emerald-primary bg-emerald-primary/6 shadow-xs ring-2 ring-emerald-primary/20'
                  : 'border-emerald-sidebar/12 bg-emerald-card hover:border-emerald-primary/35 hover:bg-emerald-bg/60'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                    isSelected
                      ? 'bg-emerald-primary text-white'
                      : 'bg-emerald-bg text-emerald-primary group-hover:bg-emerald-primary/15'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>

                {isSelected && (
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-primary text-white">
                    <Check className="h-3 w-3" />
                  </span>
                )}
              </div>

              <span className="mt-3 text-sm font-semibold text-emerald-ink">
                {level.label}
              </span>
              <span className="mt-1 text-xs leading-relaxed text-emerald-ink/65">
                {level.description}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default EnhancementLevelSelector
