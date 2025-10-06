import React, { useState } from 'react';
import { Map, Radar, Layers, Cloud, Droplets } from 'lucide-react';

const WeatherMap = ({ weather }) => {
  const [activeLayer, setActiveLayer] = useState('temp');

  if (!weather || !weather.coord) return null;

  const { lat, lon } = weather.coord;
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
  
  // Weather map layers from OpenWeatherMap
  const layers = {
    temp: { name: 'Temperature', icon: '🌡️', layer: 'temp_new' },
    precipitation: { name: 'Precipitation', icon: '🌧️', layer: 'precipitation_new' },
    clouds: { name: 'Clouds', icon: '☁️', layer: 'clouds_new' },
    wind: { name: 'Wind', icon: '💨', layer: 'wind_new' },
  };

  // Create map URL with proper zoom and tile coordinates
  const zoom = 5;
  const getTileCoords = (lat, lon, zoom) => {
    const x = Math.floor((lon + 180) / 360 * Math.pow(2, zoom));
    const y = Math.floor((1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * Math.pow(2, zoom));
    return { x, y };
  };

  const { x, y } = getTileCoords(lat, lon, zoom);
  const mapUrl = `https://tile.openweathermap.org/map/${layers[activeLayer].layer}/${zoom}/${x}/${y}.png?appid=${API_KEY}`;

  return (
    <div className="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-4 sm:p-6 border border-slate-700 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 sm:mb-6">
        <div className="flex items-center gap-3">
          <Radar className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400" />
          <h3 className="text-xl sm:text-2xl font-bold text-white">Weather Radar</h3>
        </div>
        <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-400">
          <Map className="w-4 h-4" />
          <span>{weather.name}, {weather.sys.country}</span>
        </div>
      </div>

      {/* Interactive Map Display */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 mb-4">
        <div className="aspect-video relative">
          {/* Base Map with Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800">
            <div className="absolute inset-0 flex items-center justify-center">
              <img 
                src={mapUrl} 
                alt="Weather Map"
                className="w-full h-full object-cover opacity-80"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextElementSibling.style.display = 'flex';
                }}
              />
              {/* Fallback display */}
              <div className="absolute inset-0 hidden items-center justify-center flex-col p-4 sm:p-8">
                <Layers className="w-12 h-12 sm:w-16 sm:h-16 text-slate-600 mb-4" />
                <p className="text-slate-400 text-base sm:text-lg mb-2 text-center">Weather Radar View</p>
                <p className="text-slate-500 text-xs sm:text-sm text-center max-w-md">
                  {weather.name}, {weather.sys.country}
                </p>
              </div>
            </div>
            
            {/* Location Marker */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="relative">
                <div className="absolute inset-0 bg-yellow-400 rounded-full animate-ping opacity-75"></div>
                <div className="relative w-4 h-4 bg-yellow-400 rounded-full border-2 border-white shadow-lg"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Coordinates Overlay */}
        <div className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-auto bg-slate-900/80 backdrop-blur-sm rounded-lg p-2 sm:p-3 border border-slate-700">
          <div className="grid grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm">
            <div>
              <div className="text-slate-400 mb-0.5">Latitude</div>
              <div className="text-white font-bold">{lat.toFixed(4)}°</div>
            </div>
            <div>
              <div className="text-slate-400 mb-0.5">Longitude</div>
              <div className="text-white font-bold">{lon.toFixed(4)}°</div>
            </div>
          </div>
        </div>
      </div>

      {/* Layer Selection Buttons */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
        {Object.entries(layers).map(([key, layer]) => (
          <button
            key={key}
            onClick={() => setActiveLayer(key)}
            className={`flex items-center justify-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              activeLayer === key
                ? 'bg-yellow-400 text-slate-900 shadow-lg'
                : 'bg-slate-700 hover:bg-slate-600 text-white border border-slate-600'
            }`}
          >
            <span className="text-base sm:text-lg">{layer.icon}</span>
            <span className="hidden sm:inline">{layer.name}</span>
            <span className="sm:hidden">{layer.name.split(' ')[0]}</span>
          </button>
        ))}
      </div>

      {/* Weather Stats Summary */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
        <div className="bg-slate-900/50 rounded-lg p-2 sm:p-3 border border-slate-700">
          <div className="flex items-center gap-1.5 sm:gap-2 mb-1">
            <Cloud className="w-3 h-3 sm:w-4 sm:h-4 text-slate-400" />
            <span className="text-xs text-slate-400">Clouds</span>
          </div>
          <div className="text-base sm:text-lg font-bold text-white">{weather.clouds?.all || 0}%</div>
        </div>

        <div className="bg-slate-900/50 rounded-lg p-2 sm:p-3 border border-slate-700">
          <div className="flex items-center gap-1.5 sm:gap-2 mb-1">
            <Droplets className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400" />
            <span className="text-xs text-slate-400">Rain</span>
          </div>
          <div className="text-base sm:text-lg font-bold text-white">
            {weather.rain?.['1h'] ? `${weather.rain['1h']}mm` : '0mm'}
          </div>
        </div>

        <div className="bg-slate-900/50 rounded-lg p-2 sm:p-3 border border-slate-700">
          <div className="flex items-center gap-1.5 sm:gap-2 mb-1">
            <span className="text-xs sm:text-sm">💨</span>
            <span className="text-xs text-slate-400">Wind</span>
          </div>
          <div className="text-base sm:text-lg font-bold text-white">{weather.wind?.speed || 0}m/s</div>
        </div>

        <div className="bg-slate-900/50 rounded-lg p-2 sm:p-3 border border-slate-700">
          <div className="flex items-center gap-1.5 sm:gap-2 mb-1">
            <span className="text-xs sm:text-sm">🌡️</span>
            <span className="text-xs text-slate-400">Temp</span>
          </div>
          <div className="text-base sm:text-lg font-bold text-white">{Math.round(weather.main?.temp || 0)}°</div>
        </div>
      </div>
    </div>
  );
};

export default WeatherMap;