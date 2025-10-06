import React from 'react';
import { Thermometer, Droplets, Wind, Eye, Gauge, Sunrise, Sunset, MapPin } from 'lucide-react';

const CurrentWeather = ({ weather }) => {
  const getWeatherIcon = (condition) => {
    const iconMap = {
      Clear: '☀️',
      Clouds: '☁️',
      Rain: '🌧️',
      Drizzle: '🌦️',
      Thunderstorm: '⛈️',
      Snow: '❄️',
      Mist: '🌫️',
      Fog: '🌫️',
      Haze: '🌫️',
    };
    return iconMap[condition] || '🌤️';
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 p-6 md:p-8 border border-slate-700 shadow-2xl">
      {/* Animated background */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-slate-600/10 rounded-full blur-3xl"></div>
      
      <div className="relative z-10">
        {/* Location Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <MapPin className="w-6 h-6 text-yellow-400" />
            <div>
              <h2 className="text-3xl font-bold text-white">
                {weather.name}, {weather.sys.country}
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                {new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Main Weather Display */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
          <div className="flex items-center gap-6">
            <div className="text-8xl animate-bounce-slow drop-shadow-2xl">
              {getWeatherIcon(weather.weather[0].main)}
            </div>
            <div>
              <div className="text-6xl font-bold text-white mb-2">
                {Math.round(weather.main.temp)}°
              </div>
              <div className="text-2xl capitalize text-yellow-300 mb-1">
                {weather.weather[0].description}
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Thermometer className="w-4 h-4" />
                <span className="text-sm">Feels like {Math.round(weather.main.feels_like)}°</span>
              </div>
            </div>
          </div>

          {/* Sun Times */}
          <div className="flex gap-4">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700">
              <Sunrise className="w-8 h-8 text-yellow-400 mb-2" />
              <div className="text-xs text-slate-400 mb-1">Sunrise</div>
              <div className="text-lg font-bold text-white">{formatTime(weather.sys.sunrise)}</div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700">
              <Sunset className="w-8 h-8 text-orange-400 mb-2" />
              <div className="text-xs text-slate-400 mb-1">Sunset</div>
              <div className="text-lg font-bold text-white">{formatTime(weather.sys.sunset)}</div>
            </div>
          </div>
        </div>

        {/* Weather Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700 hover:border-yellow-400/50 transition-all">
            <div className="flex items-center gap-2 mb-2">
              <Droplets className="w-5 h-5 text-blue-400" />
              <span className="text-sm text-slate-400">Humidity</span>
            </div>
            <div className="text-2xl font-bold text-white">{weather.main.humidity}%</div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700 hover:border-yellow-400/50 transition-all">
            <div className="flex items-center gap-2 mb-2">
              <Wind className="w-5 h-5 text-slate-400" />
              <span className="text-sm text-slate-400">Wind</span>
            </div>
            <div className="text-2xl font-bold text-white">{weather.wind.speed} m/s</div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700 hover:border-yellow-400/50 transition-all">
            <div className="flex items-center gap-2 mb-2">
              <Gauge className="w-5 h-5 text-purple-400" />
              <span className="text-sm text-slate-400">Pressure</span>
            </div>
            <div className="text-2xl font-bold text-white">{weather.main.pressure} hPa</div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700 hover:border-yellow-400/50 transition-all">
            <div className="flex items-center gap-2 mb-2">
              <Eye className="w-5 h-5 text-green-400" />
              <span className="text-sm text-slate-400">Visibility</span>
            </div>
            <div className="text-2xl font-bold text-white">
              {(weather.visibility / 1000).toFixed(1)} km
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;