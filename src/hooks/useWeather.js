import { useState, useEffect } from 'react';
import { getCurrentWeather, getForecast } from '../services/weatherService';
import { saveLastCity, getLastCity } from '../utils/localStorage';

export const useWeather = () => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [city, setCity] = useState('');

  useEffect(() => {
    const lastCity = getLastCity();
    if (lastCity) {
      searchWeather(lastCity);
    }
  }, []);

  const searchWeather = async (searchCity) => {
    if (!searchCity.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(searchCity),
        getForecast(searchCity),
      ]);

      setCurrentWeather(weatherData);
      setForecast(forecastData);
      setCity(searchCity);
      saveLastCity(searchCity);
    } catch (err) {
      setError(err.message);
      setCurrentWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  return {
    currentWeather,
    forecast,
    loading,
    error,
    city,
    searchWeather,
  };
};