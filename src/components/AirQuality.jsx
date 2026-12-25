import { Sun, Wind } from 'lucide-react';
import { getAqiStatus, getUvStatus } from '../utils/weatherHelpers';

export function AirQuality({ airQualityData }) {
  const current = airQualityData?.current;
  const aqi = current?.us_aqi ?? null;
  const pm25 = current?.pm2_5 ?? null;
  const pm10 = current?.pm10 ?? null;
  const uv = current?.uv_index ?? null;

  const aqiStatus = getAqiStatus(aqi);
  const uvStatus = getUvStatus(uv);

  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const pct = aqi !== null ? Math.min(1, Math.max(0.05, aqi / 300)) : 0;
  const strokeDashoffset = circumference * (1 - pct);

  return (
    <section className="glass-card flex flex-col justify-between rounded-3xl p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900 sm:text-lg">
            Air Quality
          </h2>
          <p className="text-xs text-slate-500">
            Particulate matter &amp; AQI index
          </p>
        </div>

        <span
          className={`rounded-full border px-3 py-1 text-xs font-semibold ${aqiStatus.badge}`}
        >
          {aqiStatus.label}
        </span>
      </div>

      <div className="my-5 flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
        <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
          <svg
            className="h-32 w-32 -rotate-90"
            viewBox="0 0 120 120"
            role="img"
            aria-label="Air Quality Index circular progress"
          >
            <defs>
              <linearGradient id="aqiRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#059669" />
                <stop offset="50%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#0D9488" />
              </linearGradient>
            </defs>
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="rgba(15,23,42,0.08)"
              strokeWidth="10"
            />
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="url(#aqiRingGrad)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-700"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-3xl font-extrabold text-slate-900">
              {aqi !== null ? Math.round(aqi) : '--'}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-teal-700">
              US AQI
            </span>
          </div>
        </div>
        
        <div className="grid w-full flex-1 grid-cols-3 gap-2.5 sm:gap-3">
          <div className="rounded-2xl border border-slate-900/10 bg-white/60 p-3 text-center">
            <div className="flex items-center justify-center gap-1 text-[11px] font-medium text-slate-500">
              <Wind className="h-3 w-3 text-teal-600" />
              <span>PM2.5</span>
            </div>
            <p className="mt-1.5 font-display text-lg font-bold text-slate-900">
              {pm25 !== null ? pm25.toFixed(1) : '--'}
            </p>
            <p className="text-[10px] text-slate-500">µg/m³</p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/90">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
                style={{ width: `${pm25 !== null ? Math.min(100, (pm25 / 75) * 100) : 0}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-900/10 bg-white/60 p-3 text-center">
            <div className="flex items-center justify-center gap-1 text-[11px] font-medium text-slate-500">
              <Wind className="h-3 w-3 text-emerald-600" />
              <span>PM10</span>
            </div>
            <p className="mt-1.5 font-display text-lg font-bold text-slate-900">
              {pm10 !== null ? pm10.toFixed(1) : '--'}
            </p>
            <p className="text-[10px] text-slate-500">µg/m³</p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/90">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
                style={{ width: `${pm10 !== null ? Math.min(100, (pm10 / 150) * 100) : 0}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-900/10 bg-white/60 p-3 text-center">
            <div className="flex items-center justify-center gap-1 text-[11px] font-medium text-slate-500">
              <Sun className="h-3 w-3 text-amber-500" />
              <span>UV</span>
            </div>
            <p className="mt-1.5 font-display text-lg font-bold text-slate-900">
              {uv !== null ? uv.toFixed(1) : '--'}
            </p>
            <p className={`text-[10px] font-semibold ${uvStatus.color}`}>
              {uvStatus.label}
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/90">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
                style={{ width: `${uv !== null ? Math.min(100, (uv / 11) * 100) : 0}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
