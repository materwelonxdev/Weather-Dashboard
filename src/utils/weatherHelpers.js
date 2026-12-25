/**
 * Converts Celsius to Fahrenheit when unit is 'F'.
 */
export function convertTemp(tempC, unit = 'C') {
  if (tempC === null || tempC === undefined || Number.isNaN(tempC)) return '--';
  if (unit === 'F') {
    return Math.round((tempC * 9) / 5 + 32);
  }
  return Math.round(tempC);
}

/**
 * Converts Celsius to Fahrenheit with 1 decimal precision for charts/stats.
 */
export function convertTempExact(tempC, unit = 'C') {
  if (tempC === null || tempC === undefined || Number.isNaN(tempC)) return null;
  if (unit === 'F') {
    return Number(((tempC * 9) / 5 + 32).toFixed(1));
  }
  return Number(tempC.toFixed(1));
}

/**
 * Maps wind degree (0-360) to 16-point compass direction.
 */
export function getWindDirection(degrees) {
  if (degrees === null || degrees === undefined || Number.isNaN(degrees)) return 'N/A';
  const directions = [
    'N', 'NNE', 'NE', 'ENE',
    'E', 'ESE', 'SE', 'SSE',
    'S', 'SSW', 'SW', 'WSW',
    'W', 'WNW', 'NW', 'NNW',
  ];
  const index = Math.round(((degrees % 360) / 22.5)) % 16;
  return directions[index];
}

/**
 * Returns AQI category, description, and emerald/teal/amber/rose color tokens.
 */
export function getAqiStatus(aqi) {
  if (aqi === null || aqi === undefined) {
    return { label: 'Unavailable', color: 'text-slate-600', barColor: '#64748b', badge: 'bg-slate-100 text-slate-700 border-slate-300' };
  }
  if (aqi <= 50) {
    return { label: 'Good', color: 'text-emerald-700', barColor: '#059669', badge: 'bg-emerald-500/15 text-emerald-800 border-emerald-500/30' };
  }
  if (aqi <= 100) {
    return { label: 'Moderate', color: 'text-teal-700', barColor: '#0D9488', badge: 'bg-teal-500/15 text-teal-800 border-teal-500/30' };
  }
  if (aqi <= 150) {
    return { label: 'Sensitive Groups', color: 'text-amber-700', barColor: '#D97706', badge: 'bg-amber-500/15 text-amber-800 border-amber-500/30' };
  }
  if (aqi <= 200) {
    return { label: 'Unhealthy', color: 'text-orange-700', barColor: '#EA580C', badge: 'bg-orange-500/15 text-orange-800 border-orange-500/30' };
  }
  return { label: 'Very Unhealthy', color: 'text-rose-700', barColor: '#E11D48', badge: 'bg-rose-500/15 text-rose-800 border-rose-500/30' };
}

/**
 * Returns UV index risk level.
 */
export function getUvStatus(uv) {
  if (uv === null || uv === undefined) return { label: 'N/A', color: 'text-slate-500' };
  if (uv < 3) return { label: 'Low', color: 'text-emerald-700' };
  if (uv < 6) return { label: 'Moderate', color: 'text-teal-700' };
  if (uv < 8) return { label: 'High', color: 'text-amber-700' };
  if (uv < 11) return { label: 'Very High', color: 'text-orange-700' };
  return { label: 'Extreme', color: 'text-rose-700' };
}

/**
 * Finds the hourly index matching the current hour string from `current.time` (e.g. "2026-12-24T21:15").
 */
export function findCurrentHourIndex(hourlyTimes = [], currentTimeStr = '') {
  if (!hourlyTimes.length) return 0;
  const hourPrefix = currentTimeStr ? currentTimeStr.slice(0, 13) : '';
  const idx = hourlyTimes.findIndex((t) => t.startsWith(hourPrefix));
  return idx >= 0 ? idx : 0;
}

/**
 * Formats an ISO time string like "2026-12-24T06:58" into "06:58 AM".
 */
export function formatTime12h(isoStr) {
  if (!isoStr) return '--:--';
  const timePart = isoStr.includes('T') ? isoStr.split('T')[1] : isoStr;
  const [hourStr, minStr] = timePart.split(':');
  const hour = Number(hourStr);
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${String(hour12).padStart(2, '0')}:${minStr} ${suffix}`;
}
