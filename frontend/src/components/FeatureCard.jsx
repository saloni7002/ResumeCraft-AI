/**
 * FeatureCard highlights an upcoming or active capability of ResumeCraft AI.
 */
function FeatureCard({ title, description, status, icon: Icon }) {
  const isReady = status === 'UI Ready' || status === 'Preview Active'

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-emerald-sidebar/10 bg-emerald-card p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-emerald-primary/35 hover:shadow-md">
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-bg text-emerald-primary ring-1 ring-emerald-primary/15 transition-colors group-hover:bg-emerald-primary group-hover:text-white">
            <Icon className="h-5 w-5" />
          </div>

          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
              isReady
                ? 'bg-emerald-accent/15 text-emerald-primary'
                : 'bg-emerald-sidebar/8 text-emerald-ink/70'
            }`}
          >
            {status}
          </span>
        </div>

        <h3 className="mt-4 text-base font-semibold text-emerald-ink">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-emerald-ink/70">
          {description}
        </p>
      </div>
    </article>
  )
}

export default FeatureCard
