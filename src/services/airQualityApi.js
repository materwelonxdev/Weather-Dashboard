import { MUMBAI_CONFIG } from './weatherApi';

const AQ_PARAMS = new URLSearchParams({
  latitude: MUMBAI_CONFIG.latitude.toString(),
  longitude: MUMBAI_CONFIG.longitude.toString(),
  current: ['us_aqi', 'pm2_5', 'pm10', 'uv_index'].join(','),
  timezone: MUMBAI_CONFIG.timezone,
});

export const AIR_QUALITY_API_URL = `https://air-quality-api.open-meteo.com/v1/air-quality?${AQ_PARAMS.toString()}`;

/**
 * Fetches current air quality metrics (US AQI, PM2.5, PM10, UV Index) for Mumbai.
 * @param {AbortSignal} [signal]
 */
export async function fetchAirQualityData(signal) {
  const response = await fetch(AIR_QUALITY_API_URL, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Air Quality API error (${response.status}): ${response.statusText}`);
  }

  const data = await response.json();

  if (!data?.current) {
    throw new Error('Incomplete air quality data received from Open-Meteo.');
  }

  return data;
}
