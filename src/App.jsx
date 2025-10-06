import React from 'react';
import { Sparkles } from 'lucide-react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import AirQuality from './components/AirQuality';
import WeatherMap from './components/WeatherMap';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { useWeather } from './hooks/useWeather';

function App() {
  const { currentWeather, forecast, airQuality, loading, error, searchWeather } = useWeather();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-60 h-60 sm:w-80 sm:h-80 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute top-40 right-10 w-60 h-60 sm:w-80 sm:h-80 bg-slate-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-60 h-60 sm:w-80 sm:h-80 bg-slate-700 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-3 sm:px-4 py-6 sm:py-8 md:py-12">
        {/* Header with Logo */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <div className="relative animate-float">
              <svg width="50" height="40" viewBox="0 0 120 80" className="sm:w-[80px] sm:h-[60px] md:w-[100px] md:h-[75px] lg:w-[120px] lg:h-[80px] drop-shadow-2xl">
                <circle cx="85" cy="25" r="18" fill="#F59E0B" className="animate-pulse-slow" />
                <path
                  d="M 20 40 Q 20 30 30 30 Q 35 20 45 20 Q 55 20 60 30 Q 70 30 70 40 Q 70 50 60 50 L 30 50 Q 20 50 20 40 Z"
                  fill="white"
                  stroke="white"
                  strokeWidth="3"
                  className="drop-shadow-lg"
                />
              </svg>
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-yellow-300 absolute -top-1 -right-1 sm:-top-2 sm:-right-2 animate-pulse" />
            </div>
          </div>

          {/* Responsive Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2 text-white tracking-tight leading-tight">
            <span className="inline-block sm:inline">Weather</span>
            <span className="text-yellow-400 inline-block sm:inline">Wise</span>
            <sup className="text-xs sm:text-sm md:text-base text-slate-400">®</sup>
          </h1>

          {/* Subtitle */}
          <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-md sm:max-w-xl md:max-w-2xl mx-auto font-light px-3 sm:px-4">
            Advanced weather radar and real-time forecasts at your fingertips
          </p>
        </div>

        {/* Search Bar */}
        <SearchBar onSearch={searchWeather} loading={loading} />

        {/* Loading */}
        {loading && <LoadingSpinner />}

        {/* Error */}
        {error && !loading && (
          <div className="max-w-3xl mx-auto animate-shake px-3 sm:px-4">
            <ErrorMessage message={error} />
          </div>
        )}

        {/* Weather Display */}
        {!loading && !error && currentWeather && (
          <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6 animate-fade-in">
            <CurrentWeather weather={currentWeather} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
              <div className="lg:col-span-2">
                {forecast && <HourlyForecast forecast={forecast} />}
              </div>
              <div>
                <AirQuality airQuality={airQuality} />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <div>{forecast && <DailyForecast forecast={forecast} />}</div>
              <div><WeatherMap weather={currentWeather} /></div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && !currentWeather && (
          <div className="text-center py-12 sm:py-20 animate-fade-in px-4">
            <div className="text-5xl sm:text-6xl md:text-7xl mb-4 animate-bounce-slow">🌍</div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2 sm:mb-3">
              Explore Weather Worldwide
            </h2>
            <p className="text-slate-400 text-sm sm:text-base md:text-lg max-w-md mx-auto">
              Search any city to view radar maps, forecasts, and air quality data
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 sm:py-8 mt-8 sm:mt-12">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-full px-4 sm:px-6 py-2 sm:py-3 inline-block shadow-lg border border-slate-700">
          <p className="text-slate-300 text-xs sm:text-sm font-medium">
            Powered by <span className="font-bold text-yellow-400">OpenWeatherMap</span> • Built with ❤️
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
