import { AlertCircle } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import './App.css';
import { AirQuality } from './components/AirQuality';
import { SunriseSunset } from './components/SunriseSunset';
import { WeatherCharts } from './components/WeatherCharts';
import { WeatherOverview } from './components/WeatherOverview';
import { WeatherStats } from './components/WeatherStats';
import { fetchAirQualityData } from './services/airQualityApi';
import { fetchWeatherData } from './services/weatherApi';

export default function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [airQualityData, setAirQualityData] = useState(null);
  const [unit, setUnit] = useState('C');
  const [lastUpdated, setLastUpdated] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const loadDashboardData = useCallback(async (isRefresh = false, signal) => {
    if (isRefresh) {
      setRefreshing(true);
    }
    setError(null);

    try {
      const [weatherResult, aqResult] = await Promise.all([
        fetchWeatherData(signal),
        fetchAirQualityData(signal),
      ]);
      setWeatherData(weatherResult);
      setAirQualityData(aqResult);
      setLastUpdated(new Date());
    } catch (err) {
      if (err.name === 'AbortError') return;
      setError(err.message || 'Failed to fetch Mumbai weather and air quality data.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function initDashboard() {
      try {
        const [weatherResult, aqResult] = await Promise.all([
          fetchWeatherData(controller.signal),
          fetchAirQualityData(controller.signal),
        ]);
        setWeatherData(weatherResult);
        setAirQualityData(aqResult);
        setLastUpdated(new Date());
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Failed to fetch Mumbai weather and air quality data.');
      } finally {
        setLoading(false);
      }
    }

    initDashboard();
    return () => controller.abort();
  }, []);

  return (
    <div className="aurora-canvas min-h-screen overflow-hidden text-slate-900">
      {/* Animated Aurora Borealis Ambient Ribbons */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="aurora-ribbon-1 absolute -top-40 left-[-10%] h-[420px] w-[70%] rounded-full bg-gradient-to-r from-emerald-300/30 via-teal-200/25 to-transparent blur-[110px]" />
        <div className="aurora-ribbon-2 absolute top-[20%] right-[-12%] h-[380px] w-[60%] rounded-full bg-gradient-to-l from-teal-300/25 via-emerald-200/20 to-transparent blur-[120px]" />
      </div>

      <main className="relative z-10 mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Error State */}
        {error && (
          <div
            role="alert"
            className="glass-card flex flex-col gap-3 rounded-2xl border-rose-500/30 bg-rose-50/80 p-4 text-rose-900 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
              <div>
                <p className="text-sm font-semibold text-rose-950">
                  Unable to load Mumbai weather data
                </p>
                <p className="text-xs text-rose-700">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => loadDashboardData(Boolean(weatherData))}
              className="aurora-btn self-start rounded-xl px-4 py-2 text-xs font-semibold text-white sm:self-auto"
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading Skeleton */}
        {loading && !weatherData && (
          <div className="space-y-6" aria-busy="true" aria-label="Loading Weatherly">
            <div className="glass-card h-64 animate-pulse rounded-[2rem]" />
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <div key={n} className="glass-card h-32 animate-pulse rounded-2xl" />
              ))}
            </div>
            <div className="glass-card h-44 animate-pulse rounded-3xl" />
          </div>
        )}

        {/* Main Weatherly Dashboard */}
        {weatherData && (
          <>
            <WeatherOverview
              weatherData={weatherData}
              unit={unit}
              onToggleUnit={setUnit}
              onRefresh={() => loadDashboardData(true)}
              refreshing={refreshing}
              lastUpdated={lastUpdated}
            />

            <WeatherStats
              weatherData={weatherData}
              airQualityData={airQualityData}
            />

            <WeatherCharts weatherData={weatherData} unit={unit} />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <SunriseSunset weatherData={weatherData} />
              <AirQuality airQualityData={airQualityData} />
            </div>
          </>
        )}

        <footer className="border-t border-slate-900/10 pt-4 text-center text-xs text-slate-500">
          Weatherly • Mumbai, Maharashtra, India • Powered by Open-Meteo
        </footer>
      </main>
    </div>
  );
}
