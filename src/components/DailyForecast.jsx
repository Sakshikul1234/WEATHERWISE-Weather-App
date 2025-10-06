import React from 'react';
import { Calendar, TrendingUp, TrendingDown } from 'lucide-react';

const DailyForecast = ({ forecast }) => {
  const getDailyForecast = (forecastData) => {
    const daily = {};
    
    forecastData.list.forEach((item) => {
      const date = new Date(item.dt * 1000).toLocaleDateString();
      
      if (!daily[date]) {
        daily[date] = {
          date: item.dt,
          description: item.weather[0].description,
          icon: item.weather[0].main,
          temps: [item.main.temp],
          humidity: item.main.humidity,
          wind: item.wind.speed,
        };
      } else {
        daily[date].temps.push(item.main.temp);
      }
    });

    return Object.values(daily).slice(0, 5).map((day) => ({
      ...day,
      maxTemp: Math.round(Math.max(...day.temps)),
      minTemp: Math.round(Math.min(...day.temps)),
    }));
  };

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

  const dailyForecasts = getDailyForecast(forecast);

  return (
    <div className="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-slate-700 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <Calendar className="w-6 h-6 text-yellow-400" />
        <h3 className="text-2xl font-bold text-white">5-Day Forecast</h3>
      </div>

      <div className="space-y-3">
        {dailyForecasts.map((day, index) => (
          <div
            key={index}
            className="bg-slate-900/50 rounded-xl p-4 border border-slate-700 hover:border-yellow-400/50 hover:bg-slate-800/50 transition-all group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <div className="text-5xl group-hover:scale-110 transition-transform">
                  {getWeatherIcon(day.icon)}
                </div>
                
                <div className="flex-1">
                  <div className="text-lg font-bold text-white mb-1">
                    {new Date(day.date * 1000).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </div>
                  <div className="text-sm text-slate-400 capitalize">
                    {day.description}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-center">
                  <div className="flex items-center gap-1 text-red-400 mb-1">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-xs">High</span>
                  </div>
                  <div className="text-2xl font-bold text-white">{day.maxTemp}°</div>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center gap-1 text-blue-400 mb-1">
                    <TrendingDown className="w-4 h-4" />
                    <span className="text-xs">Low</span>
                  </div>
                  <div className="text-2xl font-bold text-white">{day.minTemp}°</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyForecast;