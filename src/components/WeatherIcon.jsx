export function WeatherIcon({ icon, isDay = true, className = 'w-12 h-12' }) {
  const idSuffix = `${icon}-${isDay ? 'day' : 'night'}`;

  if (icon === 'clear') {
    if (isDay) {
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`sun-${idSuffix}`} cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="60%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#D97706" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="22" fill="rgba(245, 158, 11, 0.16)" />
          <circle cx="32" cy="32" r="14" fill={`url(#sun-${idSuffix})`} />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`moon-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0D9488" />
            <stop offset="100%" stopColor="#0F766E" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="22" fill="rgba(13, 148, 136, 0.12)" />
        <path
          d="M40.5 41.5A14 14 0 0 1 22.5 23.5a14 14 0 1 0 18 18z"
          fill={`url(#moon-${idSuffix})`}
        />
      </svg>
    );
  }

  if (icon === 'partly-cloudy') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`cloud-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
        </defs>
        {isDay ? (
          <circle cx="42" cy="22" r="10" fill="#F59E0B" />
        ) : (
          <path d="M46 27a9 9 0 0 1-11-11 9 9 0 1 0 11 11z" fill="#0D9488" />
        )}
        <path
          d="M20 46h25a9 9 0 0 0 1.4-17.9A12 12 0 0 0 23.2 25 10 10 0 0 0 20 46z"
          fill={`url(#cloud-${idSuffix})`}
          stroke="#94A3B8"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  if (icon === 'rain' || icon === 'heavy-rain' || icon === 'drizzle') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`raincloud-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
        </defs>
        <path
          d="M19 40h26a8.5 8.5 0 0 0 1.2-16.9A11.5 11.5 0 0 0 24 20.5 9.5 9.5 0 0 0 19 40z"
          fill={`url(#raincloud-${idSuffix})`}
          stroke="#64748B"
          strokeWidth="1"
        />
        <line x1="23" y1="45" x2="20" y2="53" stroke="#059669" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="32" y1="45" x2="29" y2="55" stroke="#0D9488" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="41" y1="45" x2="38" y2="53" stroke="#059669" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (icon === 'thunder') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <path
          d="M19 39h26a8.5 8.5 0 0 0 1.2-16.9A11.5 11.5 0 0 0 24 19.5 9.5 9.5 0 0 0 19 39z"
          fill="#94A3B8"
        />
        <path d="M33 38l-6 10h6l-3 9 10-12h-6l4-7z" fill="#F59E0B" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`basecloud-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
      </defs>
      <path
        d="M19 45h26a9 9 0 0 0 1.4-17.9A12 12 0 0 0 23.2 24 10 10 0 0 0 19 45z"
        fill={`url(#basecloud-${idSuffix})`}
        stroke="#94A3B8"
        strokeWidth="1.2"
      />
      {icon === 'fog' && (
        <>
          <line x1="18" y1="50" x2="46" y2="50" stroke="#0D9488" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
          <line x1="22" y1="55" x2="42" y2="55" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" opacity="0.5" />
        </>
      )}
    </svg>
  );
}
