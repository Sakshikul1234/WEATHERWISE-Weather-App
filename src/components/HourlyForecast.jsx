import React from 'react';
import { Clock } from 'lucide-react';

const HourlyForecast = ({ forecast }) => {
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

  const hourlyData = forecast.list.slice(0, 8);

  return (
    <div className="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-slate-700 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <Clock className="w-6 h-6 text-yellow-400" />
        <h3 className="text-2xl font-bold text-white">Hourly Forecast</h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3">
        {hourlyData.map((hour, index) => (
          <div
            key={index}
            className="bg-slate-900/50 rounded-xl p-4 text-center border border-slate-700 hover:border-yellow-400/50 hover:bg-slate-800/50 transition-all group"
          >
            <div className="text-sm text-slate-400 mb-2">
              {new Date(hour.dt * 1000).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </div>
            <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">
              {getWeatherIcon(hour.weather[0].main)}
            </div>
            <div className="text-xl font-bold text-white">
              {Math.round(hour.main.temp)}°
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {hour.weather[0].main}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HourlyForecast;