export interface WeatherNow {
  temperatureC: number
  weatherCode: number
  isDay: boolean
  windKph: number
}

// Open-Meteo: free, no API key, no signup. https://open-meteo.com
export async function fetchCurrentWeather(lat: number, lng: number): Promise<WeatherNow> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,weather_code,is_day,wind_speed_10m`
  const res = await fetch(url)
  if (!res.ok) throw new Error('weather fetch failed')
  const data = await res.json()
  return {
    temperatureC: data.current.temperature_2m,
    weatherCode: data.current.weather_code,
    isDay: data.current.is_day === 1,
    windKph: data.current.wind_speed_10m,
  }
}

// WMO weather codes -> simple icon + label
export function describeWeatherCode(code: number): { icon: string; label: string } {
  if (code === 0) return { icon: '☀️', label: 'Clear sky' }
  if (code <= 2) return { icon: '🌤️', label: 'Partly cloudy' }
  if (code === 3) return { icon: '☁️', label: 'Overcast' }
  if (code <= 48) return { icon: '🌫️', label: 'Foggy' }
  if (code <= 57) return { icon: '🌦️', label: 'Drizzle' }
  if (code <= 67) return { icon: '🌧️', label: 'Rain' }
  if (code <= 77) return { icon: '🌨️', label: 'Snow' }
  if (code <= 82) return { icon: '🌧️', label: 'Rain showers' }
  if (code <= 86) return { icon: '🌨️', label: 'Snow showers' }
  if (code >= 95) return { icon: '⛈️', label: 'Thunderstorm' }
  return { icon: '🌡️', label: 'Unknown' }
}

export function outfitForWeather(code: number): 'rain-jacket' | 'sun-explorer' | 'starter' {
  if ((code >= 51 && code <= 82) || code >= 95) return 'rain-jacket'
  if (code === 0 || code <= 2) return 'sun-explorer'
  return 'starter'
}
