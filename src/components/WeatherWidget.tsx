import { useEffect, useState } from 'react'
import { describeWeatherCode, fetchCurrentWeather, type WeatherNow } from '../lib/weather'

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherNow | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!('geolocation' in navigator)) {
      setError(true)
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        fetchCurrentWeather(pos.coords.latitude, pos.coords.longitude)
          .then(setWeather)
          .catch(() => setError(true))
      },
      () => setError(true),
      { timeout: 8000 },
    )
  }, [])

  if (error) return <span className="text-sm opacity-60">🌡️ weather unavailable</span>
  if (!weather) return <span className="text-sm opacity-60">Loading weather…</span>

  const { icon, label } = describeWeatherCode(weather.weatherCode)
  return (
    <div className="flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 text-sm shadow-sm dark:bg-white/10" title={label}>
      <span>{icon}</span>
      <span className="font-medium">{Math.round(weather.temperatureC)}°C</span>
    </div>
  )
}
