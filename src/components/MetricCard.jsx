export function MetricCard({ icon: Icon, label, value, unit, detail, accentClass = 'text-sky-400' }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 backdrop-blur-md transition-colors hover:border-white/20 hover:bg-slate-900/75">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
          {label}
        </span>
        <div className={`rounded-lg bg-white/5 p-2 ${accentClass}`}>
          <Icon className="h-4 w-4" />
        </div>
      </div>

      <div className="mt-3 flex items-baseline gap-1.5">
        <span className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {value}
        </span>
        {unit && <span className="text-sm font-medium text-slate-400">{unit}</span>}
      </div>

      {detail && <p className="mt-1.5 text-xs text-slate-400">{detail}</p>}
    </div>
  );
}
