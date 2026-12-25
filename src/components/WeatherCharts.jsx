import { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  convertTempExact,
  findCurrentHourIndex,
  formatTime12h,
} from '../utils/weatherHelpers';

function GlassTooltip({ active, payload, label, unitSuffix = '' }) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="rounded-xl border border-teal-500/30 bg-white/95 px-3.5 py-2.5 text-xs shadow-lg backdrop-blur-md">
      <p className="mb-1.5 font-semibold text-slate-900">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 text-slate-700">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-slate-500">{entry.name}:</span>
          <span className="font-semibold text-slate-900">
            {entry.value}
            {unitSuffix}
          </span>
        </div>
      ))}
    </div>
  );
}

export function WeatherCharts({ weatherData, unit }) {
  const [activeTab, setActiveTab] = useState('hourly');
  const { current, hourly, daily } = weatherData;

  const startIdx = findCurrentHourIndex(hourly.time, current.time);
  const hourlyChartData = hourly.time
    .slice(startIdx, startIdx + 24)
    .map((timeStr, offset) => {
      const idx = startIdx + offset;
      return {
        time: offset === 0 ? 'Now' : formatTime12h(timeStr).replace(':00 ', ''),
        temp: convertTempExact(hourly.temperature_2m[idx], unit),
        rainProb: hourly.precipitation_probability?.[idx] ?? 0,
      };
    });

  const weeklyChartData = (daily.time || []).map((dateStr, idx) => {
    const dayLabel =
      idx === 0
        ? 'Today'
        : new Intl.DateTimeFormat('en-IN', { weekday: 'short' }).format(
            new Date(`${dateStr}T12:00:00`)
          );
    return {
      day: dayLabel,
      max: convertTempExact(daily.temperature_2m_max?.[idx], unit),
      min: convertTempExact(daily.temperature_2m_min?.[idx], unit),
    };
  });

  const tabs = [
    { id: 'hourly', label: 'Hourly Temp' },
    { id: 'weekly', label: 'Weekly Trend' },
    { id: 'rain', label: 'Rain Probability' },
  ];

  return (
    <section className="glass-card rounded-3xl p-5 sm:p-6">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900 sm:text-lg">
            Weather Analytics &amp; Trends
          </h2>
          <p className="text-xs text-slate-500">
            Interactive Recharts visualizations for Mumbai
          </p>
        </div>

        <div className="inline-flex self-start rounded-xl border border-slate-900/10 bg-white/70 p-1 sm:self-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 font-semibold text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-72 w-full">
        {activeTab === 'hourly' && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={hourlyChartData} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id="hourlyTempGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.08)" />
              <XAxis dataKey="time" stroke="#475569" fontSize={11} tickLine={false} />
              <YAxis stroke="#475569" fontSize={11} tickLine={false} domain={['auto', 'auto']} />
              <Tooltip content={<GlassTooltip unitSuffix={`°${unit}`} />} />
              <Area
                type="monotone"
                dataKey="temp"
                name="Temperature"
                stroke="#059669"
                strokeWidth={2.5}
                fill="url(#hourlyTempGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {activeTab === 'weekly' && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weeklyChartData} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.08)" />
              <XAxis dataKey="day" stroke="#475569" fontSize={11} tickLine={false} />
              <YAxis stroke="#475569" fontSize={11} tickLine={false} domain={['auto', 'auto']} />
              <Tooltip content={<GlassTooltip unitSuffix={`°${unit}`} />} />
              <Line
                type="monotone"
                dataKey="max"
                name="Max Temp"
                stroke="#059669"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#059669' }}
              />
              <Line
                type="monotone"
                dataKey="min"
                name="Min Temp"
                stroke="#0D9488"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#0D9488' }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}

        {activeTab === 'rain' && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={hourlyChartData} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.08)" />
              <XAxis dataKey="time" stroke="#475569" fontSize={11} tickLine={false} />
              <YAxis stroke="#475569" fontSize={11} tickLine={false} domain={[0, 100]} />
              <Tooltip content={<GlassTooltip unitSuffix="%" />} />
              <Bar
                dataKey="rainProb"
                name="Rain Probability"
                fill="#0D9488"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
