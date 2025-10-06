const LAST_CITY_KEY = 'lastSearchedCity';

export const saveLastCity = (city) => {
  try {
    localStorage.setItem(LAST_CITY_KEY, city);
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const getLastCity = () => {
  try {
    return localStorage.getItem(LAST_CITY_KEY);
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return null;
  }
};