import { ChevronDown, ChevronUp, Code2 } from 'lucide-react';
import { useState } from 'react';
import { OPEN_METEO_URL } from '../services/weatherApi';

export function JsonInspector({ data, httpStatus }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-md">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-white/5"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-400">
            <Code2 className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">
              Live Open-Meteo JSON Response
            </h2>
            <p className="text-xs text-slate-400">
              Parsed dynamically from GET /v1/forecast
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {httpStatus && (
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
              HTTP {httpStatus} OK
            </span>
          )}
          {isOpen ? (
            <ChevronUp className="h-4 w-4 text-slate-400" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-400" />
          )}
        </div>
      </button>

      {isOpen && (
        <div className="border-t border-white/10 px-5 py-4">
          <div className="mb-3 rounded-lg bg-slate-950/70 px-3 py-2 font-mono text-xs text-sky-300 break-all">
            {OPEN_METEO_URL}
          </div>
          <pre className="max-h-80 overflow-auto rounded-xl bg-slate-950/80 p-4 font-mono text-xs leading-relaxed text-slate-200">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      )}
    </section>
  );
}
