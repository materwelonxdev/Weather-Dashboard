/**
 * Maps WMO Weather interpretation codes (WW) from Open-Meteo to human-readable
 * descriptions, icon identifiers, and subtle UI theme accents.
 */
const WMO_WEATHER_MAP = {
  0: { label: 'Clear Sky', icon: 'clear', category: 'clear' },
  1: { label: 'Mainly Clear', icon: 'partly-cloudy', category: 'clear' },
  2: { label: 'Partly Cloudy', icon: 'partly-cloudy', category: 'cloudy' },
  3: { label: 'Overcast', icon: 'cloudy', category: 'cloudy' },
  45: { label: 'Foggy', icon: 'fog', category: 'fog' },
  48: { label: 'Depositing Rime Fog', icon: 'fog', category: 'fog' },
  51: { label: 'Light Drizzle', icon: 'drizzle', category: 'rain' },
  53: { label: 'Moderate Drizzle', icon: 'drizzle', category: 'rain' },
  55: { label: 'Dense Drizzle', icon: 'drizzle', category: 'rain' },
  56: { label: 'Light Freezing Drizzle', icon: 'drizzle', category: 'rain' },
  57: { label: 'Dense Freezing Drizzle', icon: 'drizzle', category: 'rain' },
  61: { label: 'Slight Rain', icon: 'rain', category: 'rain' },
  63: { label: 'Moderate Rain', icon: 'rain', category: 'rain' },
  65: { label: 'Heavy Rain', icon: 'heavy-rain', category: 'rain' },
  66: { label: 'Light Freezing Rain', icon: 'rain', category: 'rain' },
  67: { label: 'Heavy Freezing Rain', icon: 'heavy-rain', category: 'rain' },
  71: { label: 'Slight Snowfall', icon: 'snow', category: 'snow' },
  73: { label: 'Moderate Snowfall', icon: 'snow', category: 'snow' },
  75: { label: 'Heavy Snowfall', icon: 'snow', category: 'snow' },
  77: { label: 'Snow Grains', icon: 'snow', category: 'snow' },
  80: { label: 'Slight Rain Showers', icon: 'rain', category: 'rain' },
  81: { label: 'Moderate Rain Showers', icon: 'rain', category: 'rain' },
  82: { label: 'Violent Rain Showers', icon: 'heavy-rain', category: 'rain' },
  85: { label: 'Slight Snow Showers', icon: 'snow', category: 'snow' },
  86: { label: 'Heavy Snow Showers', icon: 'snow', category: 'snow' },
  95: { label: 'Thunderstorm', icon: 'thunder', category: 'storm' },
  96: { label: 'Thunderstorm with Slight Hail', icon: 'thunder', category: 'storm' },
  99: { label: 'Thunderstorm with Heavy Hail', icon: 'thunder', category: 'storm' },
};

export function getWeatherCondition(code, isDay = 1) {
  const entry = WMO_WEATHER_MAP[code] ?? {
    label: `Weather Code ${code}`,
    icon: 'cloudy',
    category: 'cloudy',
  };

  return {
    ...entry,
    isDay: Boolean(isDay),
  };
}
