import React from 'react';
import { Wind, AlertTriangle } from 'lucide-react';

const AirQuality = ({ airQuality }) => {
  if (!airQuality) return null;

  const getAQIInfo = (aqi) => {
    const levels = {
      1: { label: 'Good', color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30' },
      2: { label: 'Fair', color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30' },
      3: { label: 'Moderate', color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30' },
      4: { label: 'Poor', color: 'text-orange-400', bg: 'bg-orange-500/20', border: 'border-orange-500/30' },
      5: { label: 'Very Poor', color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30' },
    };
    return levels[aqi] || levels[1];
  };

  const aqi = airQuality.list[0].main.aqi;
  const aqiInfo = getAQIInfo(aqi);
  const components = airQuality.list[0].components;

  return (
    <div className="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-slate-700 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <Wind className="w-6 h-6 text-yellow-400" />
        <h3 className="text-2xl font-bold text-white">Air Quality</h3>
      </div>

      <div className={`${aqiInfo.bg} ${aqiInfo.border} border-2 rounded-2xl p-6 mb-6`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-sm text-slate-400 mb-2">Air Quality Index</div>
            <div className={`text-4xl font-bold ${aqiInfo.color}`}>{aqiInfo.label}</div>
          </div>
          <div className={`text-6xl font-bold ${aqiInfo.color}`}>{aqi}</div>
        </div>
        
        <div className="flex items-center gap-2 text-slate-300 text-sm">
          <AlertTriangle className="w-4 h-4" />
          <span>Air quality is {aqiInfo.label.toLowerCase()} today</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700">
          <div className="text-xs text-slate-400 mb-1">PM2.5</div>
          <div className="text-xl font-bold text-white">{components.pm2_5.toFixed(1)}</div>
          <div className="text-xs text-slate-500">μg/m³</div>
        </div>
        
        <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700">
          <div className="text-xs text-slate-400 mb-1">PM10</div>
          <div className="text-xl font-bold text-white">{components.pm10.toFixed(1)}</div>
          <div className="text-xs text-slate-500">μg/m³</div>
        </div>
        
        <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700">
          <div className="text-xs text-slate-400 mb-1">O₃</div>
          <div className="text-xl font-bold text-white">{components.o3.toFixed(1)}</div>
          <div className="text-xs text-slate-500">μg/m³</div>
        </div>
        
        <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700">
          <div className="text-xs text-slate-400 mb-1">NO₂</div>
          <div className="text-xl font-bold text-white">{components.no2.toFixed(1)}</div>
          <div className="text-xs text-slate-500">μg/m³</div>
        </div>
        
        <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700">
          <div className="text-xs text-slate-400 mb-1">SO₂</div>
          <div className="text-xl font-bold text-white">{components.so2.toFixed(1)}</div>
          <div className="text-xs text-slate-500">μg/m³</div>
        </div>
        
        <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700">
          <div className="text-xs text-slate-400 mb-1">CO</div>
          <div className="text-xl font-bold text-white">{components.co.toFixed(1)}</div>
          <div className="text-xs text-slate-500">μg/m³</div>
        </div>
      </div>
    </div>
  );
};

export default AirQuality;