import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import WeatherDetails from './components/WeatherDetails';
import { CloudLightning } from 'lucide-react';
import { getWeatherCondition } from './utils/weatherUtils';

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchWeather = async (city) => {
    setLoading(true);
    setError(null);
    try {
      // 1. Geocoding
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`);
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error(`Could not find "${city}"`);
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      // 2. Weather Data
      const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,surface_pressure,wind_speed_10m,visibility&timezone=auto`);
      const weatherData = await weatherRes.json();

      const current = weatherData.current;
      setWeather({
        city: `${name}, ${country}`,
        temp: current.temperature_2m,
        condition: getWeatherCondition(current.weather_code),
        feelsLike: current.apparent_temperature,
        humidity: current.relative_humidity_2m,
        windSpeed: current.wind_speed_10m,
        pressure: current.surface_pressure,
        visibility: current.visibility / 1000, // convert meters to km if needed, check API docs
      });
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather('Dhaka');
  }, []);

  return (
    <div className="min-h-screen py-12 px-4 md:px-8 max-w-6xl mx-auto">
      <header className="text-center mb-12 animate-fade-in">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 bg-blue-600/20 rounded-2xl border border-blue-500/30">
            <CloudLightning className="text-blue-400" size={32} />
          </div>
        </div>
        <h1 className="text-5xl font-black text-white text-outfit tracking-tight mb-2">
          Stellar<span className="text-blue-500">Weather</span>
        </h1>
        <p className="text-slate-400 font-medium text-lg">Live next-generation insights</p>
      </header>

      <SearchBar onSearch={fetchWeather} />

      {loading && (
        <div className="flex justify-center py-20">
          <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
        </div>
      )}

      {error && (
        <div className="glass p-6 text-center max-w-md mx-auto animate-fade-in">
          <p className="text-red-400 font-medium mb-4">{error}</p>
          <button
            onClick={() => fetchWeather('Dhaka')}
            className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
          >
            Go back to Dhaka
          </button>
        </div>
      )}

      {!loading && weather && (
        <main>
          <WeatherCard data={weather} />
          <WeatherDetails data={weather} />
        </main>
      )}

      <footer className="mt-20 text-center text-slate-500 text-sm animate-fade-in delay-300">
        <p>© 2026 StellarWeather Dashboard. Powered by Real-Time Data.</p>
      </footer>
    </div>
  );
}

export default App;
