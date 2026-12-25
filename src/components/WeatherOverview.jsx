import { ArrowDown, ArrowUp, MapPin, RefreshCw, Sparkles, Thermometer } from 'lucide-react';
import { useState } from 'react';
import { MUMBAI_CONFIG } from '../services/weatherApi';
import { getWeatherCondition } from '../utils/weatherCodes';
import { convertTemp } from '../utils/weatherHelpers';
import { WeatherIcon } from './WeatherIcon';

export function WeatherOverview({
  weatherData,
  unit,
  onToggleUnit,
  onRefresh,
  refreshing,
  lastUpdated,
}) {
  const { current, daily } = weatherData;
  const condition = getWeatherCondition(current.weather_code, current.is_day);

  const currentTemp = convertTemp(current.temperature_2m, unit);
  const feelsLike = convertTemp(current.apparent_temperature, unit);
  const todayMin = convertTemp(daily.temperature_2m_min?.[0], unit);
  const todayMax = convertTemp(daily.temperature_2m_max?.[0], unit);

  const [fallbackDate] = useState(() => new Date());
  const now = lastUpdated ?? fallbackDate;

  const formattedDate = new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: MUMBAI_CONFIG.timezone,
  }).format(now);

  const formattedTime = new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: MUMBAI_CONFIG.timezone,
  }).format(now);

  return (
    <section className="glass-card relative overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10">
      <div className="pointer-events-none absolute -top-28 left-1/4 h-72 w-72 rounded-full bg-emerald-300/35 blur-[90px]" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-teal-300/30 blur-[90px]" />
      <div className="relative flex flex-col gap-4 border-b border-slate-900/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/20 to-teal-500/15 shadow-sm">
            <Sparkles className="h-5 w-5 text-emerald-600" />
          </div>
          <div>
            <span className="font-display text-lg font-bold tracking-tight text-slate-900">
              Weatherly
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <div
            className="inline-flex rounded-xl border border-slate-900/10 bg-white/70 p-1 shadow-xs"
            role="group"
            aria-label="Temperature unit toggle"
          >
            <button
              type="button"
              onClick={() => onToggleUnit('C')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                unit === 'C'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              °C
            </button>
            <button
              type="button"
              onClick={() => onToggleUnit('F')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                unit === 'F'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              °F
            </button>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={refreshing}
            className="aurora-btn inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
            <span>{refreshing ? 'Syncing...' : 'Refresh'}</span>
          </button>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative mt-7 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border border-slate-900/10 bg-white/75 shadow-sm sm:h-28 sm:w-28">
            <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-emerald-400/15 to-teal-400/10" />
            <WeatherIcon
              icon={condition.icon}
              isDay={condition.isDay}
              className="relative h-16 w-16 sm:h-20 sm:w-20"
            />
          </div>

          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <MapPin className="h-3.5 w-3.5" />
              <span>
                {MUMBAI_CONFIG.city}, {MUMBAI_CONFIG.state}, {MUMBAI_CONFIG.country}
              </span>
            </div>

            <div className="relative mt-1 flex items-baseline gap-2">
              <span className="font-display bg-gradient-to-b from-slate-900 via-slate-800 to-teal-800 bg-clip-text text-7xl font-extrabold tracking-tight text-transparent sm:text-8xl">
                {currentTemp}°
              </span>
              <span className="font-display text-2xl font-semibold text-teal-600 sm:text-3xl">
                {unit}
              </span>
            </div>

            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
              <span className="font-semibold text-slate-900">{condition.label}</span>
              <span className="text-slate-300">•</span>
              <span>{formattedDate}</span>
              <span className="text-slate-300">•</span>
              <span className="font-medium text-teal-700">{formattedTime} IST</span>
            </div>
          </div>
        </div>

        {/* Right: Feels Like & High / Low */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:min-w-[340px]">
          <div className="rounded-2xl border border-slate-900/10 bg-white/65 p-4 text-center backdrop-blur-md">
            <div className="flex items-center justify-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <Thermometer className="h-3.5 w-3.5 text-emerald-600" />
              <span>Feels Like</span>
            </div>
            <p className="mt-2 font-display text-xl font-bold text-slate-900 sm:text-2xl">
              {feelsLike}°{unit}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-900/10 bg-white/65 p-4 text-center backdrop-blur-md">
            <div className="flex items-center justify-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <ArrowUp className="h-3.5 w-3.5 text-emerald-600" />
              <span>High</span>
            </div>
            <p className="mt-2 font-display text-xl font-bold text-slate-900 sm:text-2xl">
              {todayMax}°{unit}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-900/10 bg-white/65 p-4 text-center backdrop-blur-md">
            <div className="flex items-center justify-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <ArrowDown className="h-3.5 w-3.5 text-teal-600" />
              <span>Low</span>
            </div>
            <p className="mt-2 font-display text-xl font-bold text-slate-900 sm:text-2xl">
              {todayMin}°{unit}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
