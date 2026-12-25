# Weatherly — Mumbai Weather Dashboard

A single-city, responsive **Light Glassmorphism** weather dashboard built with React, Vite, Tailwind CSS, and Recharts, powered by the live **Open-Meteo Weather & Air Quality APIs** for **Mumbai, Maharashtra, India** (`19.0760° N, 72.8777° E`).

---

## Features

- **Weather Overview**: Current temperature with °C / °F toggle, illustrative SVG weather icon, weather condition, feels-like temperature, today's high/low, IST date & time, and manual **Refresh** button.
- **Atmospheric Telemetry (7 Cards)**: Humidity, Wind Speed, Wind Direction (compass & azimuth), Atmospheric Pressure, UV Index, Visibility, and Precipitation with progress indicators.
- **24-Hour Forecast**: Horizontally scrollable hourly cards showing time, weather icon, temperature, and rain probability, with the current hour (`Now`) highlighted.
- **Interactive Charts (Recharts)**: Hourly temperature area chart, weekly temperature trend line chart, and hourly rain probability bar chart.
- **Sunrise & Sunset**: Curved SVG sun-path arc showing current sun position, daylight duration, and IST sunrise/sunset times.
- **Air Quality**: Circular SVG US AQI progress ring with category badge alongside PM2.5, PM10, and UV Index cards.
- **Resilient Data Fetching**: Concurrent API requests with `AbortController`, loading skeletons, and error handling with a retry action.

---

## Tech Stack

- **React 19** & **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Recharts** (data visualization)
- **Lucide React** (UI icons)
- **Open-Meteo APIs** (no API key required)

---

## API Integration

All requests use Mumbai's fixed coordinates (`latitude=19.0760`, `longitude=72.8777`, `timezone=Asia/Kolkata`):

- **Weather Forecast API** (`src/services/weatherApi.js`):
  - Endpoint: `https://api.open-meteo.com/v1/forecast`
  - Fetches `current`, `hourly`, and `daily` weather fields.
- **Air Quality API** (`src/services/airQualityApi.js`):
  - Endpoint: `https://air-quality-api.open-meteo.com/v1/air-quality`
  - Fetches `us_aqi`, `pm2_5`, `pm10`, and `uv_index`.

---

## Project Structure

```text
mumbai-weather-dashboard/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── main.jsx
    ├── components/
    │   ├── AirQuality.jsx
    │   ├── HourlyForecast.jsx
    │   ├── SunriseSunset.jsx
    │   ├── WeatherCharts.jsx
    │   ├── WeatherIcon.jsx
    │   ├── WeatherOverview.jsx
    │   └── WeatherStats.jsx
    ├── services/
    │   ├── airQualityApi.js
    │   └── weatherApi.js
    └── utils/
        ├── weatherCodes.js
        └── weatherHelpers.js
```

---

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Lint & build for production**:
   ```bash
   npm run lint
   npm run build
   ```
