import React, { useState } from 'react';
import { Search, MapPin, Star } from 'lucide-react';

const SearchBar = ({ onSearch, loading }) => {
  const [input, setInput] = useState('');
  const popularCities = ['London', 'New York', 'Tokyo', 'Paris', 'Dubai', 'Sydney'];

  const handleSubmit = () => {
    if (input.trim()) onSearch(input);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 mb-10">
      {/* Outer Wrapper */}
      <div className="relative group">
        {/* Glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-400 rounded-2xl blur-lg opacity-20 group-hover:opacity-30 transition duration-500"></div>

        {/* Search Container */}
        <div className="relative bg-slate-900/90 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 p-4 sm:p-6">
            {/* Icon */}
            <div className="flex justify-center sm:justify-start items-center text-yellow-400">
              <MapPin className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>

            {/* Input */}
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Search weather by city name..."
              disabled={loading}
              className="flex-1 text-base sm:text-lg md:text-xl py-3 sm:py-4 px-4 bg-transparent text-white placeholder-slate-400 focus:outline-none rounded-xl border border-transparent focus:border-yellow-500 transition duration-300 text-center sm:text-left"
            />

            {/* Search Button */}
            <button
              onClick={handleSubmit}
              disabled={loading || !input.trim()}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-yellow-500 text-slate-900 font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Search className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="hidden sm:inline">Search</span>
            </button>
          </div>
        </div>
      </div>

      {/* Popular Cities */}
      <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3 text-center">
        <div className="flex items-center gap-1.5 text-slate-400 text-sm sm:text-base">
          <Star className="w-4 h-4 text-yellow-400" />
          <span>Popular:</span>
        </div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {popularCities.map((city) => (
            <button
              key={city}
              onClick={() => onSearch(city)}
              disabled={loading}
              className="px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base font-medium text-slate-300 border border-slate-700 rounded-full bg-slate-800/50 hover:bg-yellow-400 hover:text-slate-900 hover:border-yellow-400 transition-all duration-300 shadow-sm hover:shadow-md disabled:opacity-50"
            >
              {city}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
