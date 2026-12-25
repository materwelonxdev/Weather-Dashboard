import { getWeatherCondition } from '../utils/weatherCodes';
import { convertTemp } from '../utils/weatherHelpers';
import { WeatherIcon } from './WeatherIcon';

export function WeeklyForecast({ weatherData, unit }) {
  const { daily } = weatherData;
  const days = daily.time || [];

  const minTemps = daily.temperature_2m_min || [];
  const maxTemps = daily.temperature_2m_max || [];
  const weekMin = Math.min(...minTemps);
  const weekMax = Math.max(...maxTemps);
  const weekSpan = Math.max(1, weekMax - weekMin);

  return (
    <section className="glass-card rounded-3xl p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900 sm:text-lg">
            7-Day Forecast
          </h2>
          <p className="text-xs text-slate-500">
            Daily high/low temperature range
          </p>
        </div>
        <span className="rounded-full border border-emerald-600/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-800">
          Mumbai Outlook
        </span>
      </div>

      <div className="space-y-2.5">
        {days.map((dateStr, idx) => {
          const dateObj = new Date(`${dateStr}T12:00:00`);
          const dayName =
            idx === 0
              ? 'Today'
              : new Intl.DateTimeFormat('en-IN', { weekday: 'short' }).format(dateObj);
          const dateLabel = new Intl.DateTimeFormat('en-IN', {
            day: 'numeric',
            month: 'short',
          }).format(dateObj);

          const rawMin = minTemps[idx];
          const rawMax = maxTemps[idx];
          const displayMin = convertTemp(rawMin, unit);
          const displayMax = convertTemp(rawMax, unit);
          const condition = getWeatherCondition(daily.weather_code?.[idx] ?? 0, true);

          const leftPct = ((rawMin - weekMin) / weekSpan) * 100;
          const widthPct = Math.max(8, ((rawMax - rawMin) / weekSpan) * 100);

          return (
            <div
              key={dateStr}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-900/8 bg-white/55 px-4 py-3 transition hover:border-teal-500/30 hover:bg-white/80 sm:flex-nowrap"
            >
              {/* Day & Date */}
              <div className="w-24 shrink-0">
                <p className="text-sm font-semibold text-slate-900">{dayName}</p>
                <p className="text-xs text-slate-500">{dateLabel}</p>
              </div>

              {/* Icon & Condition */}
              <div className="flex min-w-[130px] items-center gap-2.5">
                <WeatherIcon icon={condition.icon} isDay className="h-6 w-6 shrink-0" />
                <span className="truncate text-xs font-medium text-slate-600">
                  {condition.label}
                </span>
              </div>

              {/* Temp Range Indicator */}
              <div className="flex w-full items-center gap-3 sm:w-auto sm:flex-1 sm:justify-end">
                <span className="w-10 text-right text-xs font-medium text-slate-500">
                  {displayMin}°
                </span>
                <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-slate-200/90 sm:max-w-[140px]">
                  <div
                    className="absolute top-0 h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500"
                    style={{
                      left: `${leftPct}%`,
                      width: `${Math.min(100 - leftPct, widthPct)}%`,
                    }}
                  />
                </div>
                <span className="w-10 text-left text-sm font-bold text-slate-900">
                  {displayMax}°
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
