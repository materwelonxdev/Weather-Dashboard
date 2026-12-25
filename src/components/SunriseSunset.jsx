import { Sunrise, Sunset } from 'lucide-react';
import { formatTime12h } from '../utils/weatherHelpers';

function parseMinutesFromIso(isoStr) {
  if (!isoStr || !isoStr.includes('T')) return null;
  const [h, m] = isoStr.split('T')[1].split(':').map(Number);
  return h * 60 + m;
}

export function SunriseSunset({ weatherData }) {
  const { daily, current } = weatherData;
  const sunriseIso = daily?.sunrise?.[0];
  const sunsetIso = daily?.sunset?.[0];

  const sunriseMins = parseMinutesFromIso(sunriseIso) ?? 390;
  const sunsetMins = parseMinutesFromIso(sunsetIso) ?? 1110;
  const currentMins = parseMinutesFromIso(current?.time) ?? 720;

  const daylightMins = Math.max(1, sunsetMins - sunriseMins);
  const daylightHrs = Math.floor(daylightMins / 60);
  const daylightRemMins = daylightMins % 60;

  const rawProgress = (currentMins - sunriseMins) / daylightMins;
  const progress = Math.min(1, Math.max(0, rawProgress));
  const isSunUp = currentMins >= sunriseMins && currentMins <= sunsetMins;

  const cx = 140;
  const cy = 115;
  const r = 95;
  const angle = Math.PI * (1 - progress);
  const sunX = cx + r * Math.cos(angle);
  const sunY = cy - r * Math.sin(angle);

  return (
    <section className="glass-card flex flex-col justify-between rounded-3xl p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900 sm:text-lg">
            Sunrise &amp; Sunset
          </h2>
          <p className="text-xs text-slate-500">
            Solar cycle in Mumbai (IST)
          </p>
        </div>
        <span className="rounded-full border border-emerald-600/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-800">
          {daylightHrs}h {daylightRemMins}m daylight
        </span>
      </div>

      <div className="my-4 flex flex-col items-center">
        <svg
          viewBox="0 0 280 135"
          className="w-full max-w-[280px] overflow-visible"
          role="img"
          aria-label="Sun position arc between sunrise and sunset"
        >
          <defs>
            <linearGradient id="sunArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0D9488" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>

          <line
            x1="25"
            y1={cy}
            x2="255"
            y2={cy}
            stroke="rgba(15,23,42,0.14)"
            strokeDasharray="4 4"
            strokeWidth="1.5"
          />

          <path
            d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
            fill="none"
            stroke="rgba(15,23,42,0.14)"
            strokeWidth="3"
            strokeDasharray="5 5"
          />

          {isSunUp && progress > 0 && (
            <path
              d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${sunX} ${sunY}`}
              fill="none"
              stroke="url(#sunArcGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          )}

          <circle cx={cx - r} cy={cy} r="4" fill="#0D9488" />
          <circle cx={cx + r} cy={cy} r="4" fill="#059669" />

          {isSunUp ? (
            <g>
              <circle
                cx={sunX}
                cy={sunY}
                r="13"
                fill="rgba(245, 158, 11, 0.22)"
              />
              <circle
                cx={sunX}
                cy={sunY}
                r="7"
                fill="#F59E0B"
                stroke="#059669"
                strokeWidth="2"
              />
            </g>
          ) : (
            <text
              x={cx}
              y={cy - 34}
              textAnchor="middle"
              fill="#64748B"
              fontSize="11"
            >
              Sun below horizon
            </text>
          )}
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-slate-900/10 bg-white/60 p-3.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Sunrise className="h-4 w-4 text-teal-600" />
            <span>Sunrise</span>
          </div>
          <p className="mt-1.5 font-display text-lg font-bold text-slate-900">
            {formatTime12h(sunriseIso)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-900/10 bg-white/60 p-3.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Sunset className="h-4 w-4 text-emerald-600" />
            <span>Sunset</span>
          </div>
          <p className="mt-1.5 font-display text-lg font-bold text-slate-900">
            {formatTime12h(sunsetIso)}
          </p>
        </div>
      </div>
    </section>
  );
}
