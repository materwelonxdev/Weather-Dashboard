import {
  CloudRain,
  Compass,
  Droplets,
  Eye,
  Gauge,
  Sun,
  Wind,
} from 'lucide-react';
import {
  findCurrentHourIndex,
  getUvStatus,
  getWindDirection,
} from '../utils/weatherHelpers';

export function WeatherStats({ weatherData, airQualityData }) {
  const { current, hourly } = weatherData;
  const hourIdx = findCurrentHourIndex(hourly?.time, current?.time);

  const humidity = current.relative_humidity_2m;
  const windSpeed = current.wind_speed_10m;
  const windDeg = current.wind_direction_10m;
  const windDir = getWindDirection(windDeg);
  const pressure = current.pressure_msl;
  const precipitation = current.precipitation;

  const visibilityMeters = hourly?.visibility?.[hourIdx];
  const visibilityKm =
    visibilityMeters !== undefined && visibilityMeters !== null
      ? Number((visibilityMeters / 1000).toFixed(1))
      : null;

  const uvValue =
    airQualityData?.current?.uv_index ?? hourly?.uv_index?.[hourIdx] ?? null;
  const uvStatus = getUvStatus(uvValue);

  const stats = [
    {
      label: 'Humidity',
      value: `${humidity}%`,
      sub: humidity >= 75 ? 'Humid coastal air' : 'Balanced moisture',
      icon: Droplets,
      progress: Math.min(100, Math.max(0, humidity)),
    },
    {
      label: 'Wind Speed',
      value: `${windSpeed} km/h`,
      sub: windSpeed >= 20 ? 'Breezy gusts' : 'Gentle airflow',
      icon: Wind,
      progress: Math.min(100, Math.round((windSpeed / 50) * 100)),
    },
    {
      label: 'Wind Direction',
      value: windDir,
      sub: `${windDeg}° azimuth`,
      icon: Compass,
      progress: Math.round(((windDeg % 360) / 360) * 100),
    },
    {
      label: 'Pressure',
      value: `${Math.round(pressure)} hPa`,
      sub: pressure >= 1013 ? 'Stable high' : 'Low system',
      icon: Gauge,
      progress: Math.min(100, Math.max(10, Math.round(((pressure - 980) / 60) * 100))),
    },
    {
      label: 'UV Index',
      value: uvValue !== null ? uvValue.toFixed(1) : '--',
      sub: uvStatus.label,
      icon: Sun,
      progress: uvValue !== null ? Math.min(100, Math.round((uvValue / 11) * 100)) : 0,
    },
    {
      label: 'Visibility',
      value: visibilityKm !== null ? `${visibilityKm} km` : '--',
      sub: visibilityKm >= 8 ? 'Clear horizon' : 'Light haze',
      icon: Eye,
      progress: visibilityKm !== null ? Math.min(100, Math.round((visibilityKm / 24) * 100)) : 0,
    },
    {
      label: 'Precipitation',
      value: `${precipitation} mm`,
      sub: precipitation > 0 ? 'Active rainfall' : 'Dry skies',
      icon: CloudRain,
      progress: Math.min(100, Math.max(precipitation > 0 ? 15 : 4, Math.round((precipitation / 20) * 100))),
    },
  ];

  return (
    <section aria-label="Weather Statistics">
      <div className="mb-3.5 flex items-center justify-between">
        <h2 className="font-display text-base font-semibold text-slate-900 sm:text-lg">
          Atmospheric Telemetry
        </h2>
        <span className="text-xs font-medium text-teal-700">Mumbai Live Sensors</span>
      </div>

      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="glass-card flex flex-col justify-between rounded-2xl p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {item.label}
                </span>
                <Icon className="h-4 w-4 shrink-0 text-emerald-600" />
              </div>

              <div className="mt-3">
                <p className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                  {item.value}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-slate-500">
                  {item.sub}
                </p>
              </div>

              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
