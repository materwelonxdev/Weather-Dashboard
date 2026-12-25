export const MUMBAI_CONFIG = {
  city: 'Mumbai',
  state: 'Maharashtra',
  country: 'India',
  latitude: 19.076,
  longitude: 72.8777,
  timezone: 'Asia/Kolkata',
};

const WEATHER_PARAMS = new URLSearchParams({
  latitude: MUMBAI_CONFIG.latitude.toString(),
  longitude: MUMBAI_CONFIG.longitude.toString(),
  current: [
    'temperature_2m',
    'relative_humidity_2m',
    'apparent_temperature',
    'is_day',
    'precipitation',
    'weather_code',
    'wind_speed_10m',
    'wind_direction_10m',
    'pressure_msl',
  ].join(','),
  hourly: [
    'temperature_2m',
    'precipitation_probability',
    'weather_code',
    'visibility',
    'uv_index',
  ].join(','),
  daily: [
    'weather_code',
    'temperature_2m_max',
    'temperature_2m_min',
    'sunrise',
    'sunset',
    'uv_index_max',
    'precipitation_probability_max',
  ].join(','),
  timezone: MUMBAI_CONFIG.timezone,
  forecast_days: '7',
});

export const WEATHER_API_URL = `https://api.open-meteo.com/v1/forecast?${WEATHER_PARAMS.toString()}`;

/**
 * Fetches current, hourly, and 7-day daily weather forecast for Mumbai from Open-Meteo.
 * @param {AbortSignal} [signal]
 */
export async function fetchWeatherData(signal) {
  const response = await fetch(WEATHER_API_URL, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Weather API error (${response.status}): ${response.statusText}`);
  }

  const data = await response.json();

  if (!data?.current || !data?.hourly || !data?.daily) {
    throw new Error('Incomplete weather data received from Open-Meteo.');
  }

  return data;
}
