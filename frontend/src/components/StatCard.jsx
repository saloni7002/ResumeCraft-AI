/**
 * StatCard displays a compact summary metric in a crisp white card (#FFFFFF).
 */
function StatCard({ label, value, detail, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-emerald-sidebar/10 bg-emerald-card p-5 shadow-xs transition-all hover:border-emerald-primary/30 hover:shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-emerald-ink/60">{label}</p>
          <p className="mt-1.5 text-lg font-bold tracking-tight text-emerald-ink">
            {value}
          </p>
          <p className="mt-1 text-xs text-emerald-primary">{detail}</p>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-primary/10 text-emerald-primary">
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  )
}

export default StatCard
