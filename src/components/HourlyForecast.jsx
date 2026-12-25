import { Droplets } from 'lucide-react';
import { getWeatherCondition } from '../utils/weatherCodes';
import {
  convertTemp,
  findCurrentHourIndex,
  formatTime12h,
} from '../utils/weatherHelpers';
import { WeatherIcon } from './WeatherIcon';

export function HourlyForecast({ weatherData, unit }) {
  const { current, hourly } = weatherData;
  const startIdx = findCurrentHourIndex(hourly.time, current.time);
  const hours = hourly.time.slice(startIdx, startIdx + 24);

  return (
    <section className="glass-card rounded-3xl p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900 sm:text-lg">
            Hourly Forecast
          </h2>
          <p className="text-xs text-slate-500">
            24-hour temperature &amp; precipitation outlook
          </p>
        </div>
        <span className="rounded-full border border-teal-600/25 bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-800">
          Next 24h • IST
        </span>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2">
        {hours.map((timeStr, offset) => {
          const idx = startIdx + offset;
          const isCurrent = offset === 0;
          const temp = convertTemp(hourly.temperature_2m[idx], unit);
          const rainProb = hourly.precipitation_probability?.[idx] ?? 0;
          const code = hourly.weather_code?.[idx] ?? 0;
          const hourNum = Number(timeStr.split('T')[1]?.split(':')[0] ?? 12);
          const isDayHour = hourNum >= 6 && hourNum < 19;
          const condition = getWeatherCondition(code, isDayHour);

          return (
            <div
              key={timeStr}
              className={`flex min-w-[94px] shrink-0 flex-col items-center justify-between rounded-2xl p-3.5 text-center transition ${
                isCurrent
                  ? 'glass-card-teal-glow'
                  : 'border border-slate-900/10 bg-white/60 hover:border-teal-500/40'
              }`}
            >
              <span
                className={`text-xs font-semibold ${
                  isCurrent ? 'text-teal-800' : 'text-slate-600'
                }`}
              >
                {isCurrent ? 'Now' : formatTime12h(timeStr)}
              </span>

              <div className="my-3">
                <WeatherIcon
                  icon={condition.icon}
                  isDay={condition.isDay}
                  className="h-9 w-9"
                />
              </div>

              <span className="font-display text-lg font-bold text-slate-900">
                {temp}°{unit}
              </span>

              <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700">
                <Droplets className="h-3 w-3 text-emerald-600" />
                {rainProb}%
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
