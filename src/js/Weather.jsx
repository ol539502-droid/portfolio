import { useState } from 'react'

// The weather service sends a number for the sky. Bigger number, worse weather.
function describeSky(code) {
  if (code === 0) return 'clear sky'
  if (code <= 3) return 'some clouds'
  if (code <= 48) return 'fog'
  if (code <= 67) return 'rain'
  if (code <= 77) return 'snow'
  if (code <= 82) return 'rain showers'
  if (code <= 86) return 'snow showers'
  return 'thunderstorm'
}

async function getJson(address, question) {
  const response = await fetch(`${address}?${new URLSearchParams(question)}`)
  if (!response.ok) throw new Error('weather failed')
  return response.json()
}

export default function Weather() {
  const [weather, setWeather] = useState(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function getWeather(event) {
    event.preventDefault()
    const city = new FormData(event.target).get('city').trim()

    setLoading(true)
    setMessage('')
    setWeather(null)
    try {
      // Step 1: find where the city is.
      const places = await getJson('https://geocoding-api.open-meteo.com/v1/search', {
        name: city,
        count: 1,
      })
      const place = places.results?.[0]

      if (place) {
        // Step 2: ask for the weather in that place.
        const forecast = await getJson('https://api.open-meteo.com/v1/forecast', {
          latitude: place.latitude,
          longitude: place.longitude,
          current: 'temperature_2m,weather_code,wind_speed_10m',
          temperature_unit: 'fahrenheit',
          wind_speed_unit: 'mph',
        })
        setWeather({ place, now: forecast.current })
      } else {
        setMessage('no city with this name.')
      }
    } catch {
      setMessage('the weather service is not answering. try again in a minute.')
    }
    setLoading(false)
  }

  return (
    <>
      <form onSubmit={getWeather}>
        <label>
          city
          <input name="city" required defaultValue="New York" />
        </label>
        <button disabled={loading}>{loading ? 'looking...' : 'show weather'}</button>
      </form>

      <div aria-live="polite">
        {message && <p className="message">{message}</p>}
        {weather && (
          <>
            <p className="big">
              {Math.round(weather.now.temperature_2m)} °F, {describeSky(weather.now.weather_code)}
            </p>
            <p>
              {weather.place.name}, {weather.place.country}. wind{' '}
              {Math.round(weather.now.wind_speed_10m)} mph.
            </p>
          </>
        )}
      </div>
      <p className="message">
        weather by <a href="https://open-meteo.com/">open-meteo.com</a>
      </p>
    </>
  )
}
