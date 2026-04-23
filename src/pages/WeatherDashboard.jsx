import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, MapPin, Wind, Droplets, Thermometer, Loader2, CloudRain } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import './WeatherDashboard.css';

// Custom hook for debouncing
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default function WeatherDashboard() {
  const { selectedCity, setSelectedCity, weatherData, setWeatherData } = useAppContext();
  const [searchQuery, setSearchQuery] = useState(selectedCity?.name || '');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoadingWeather, setIsLoadingWeather] = useState(false);
  const [error, setError] = useState('');

  const debouncedSearch = useDebounce(searchQuery, 500);

  // Search for cities
  useEffect(() => {
    const fetchCities = async () => {
      if (!debouncedSearch || debouncedSearch.length < 2) {
        setSearchResults([]);
        return;
      }

      setIsSearching(true);
      setError('');
      try {
        const res = await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${debouncedSearch}&count=5&language=en&format=json`);
        if (res.data.results) {
          setSearchResults(res.data.results);
        } else {
          setSearchResults([]);
        }
      } catch (err) {
        setError('Failed to fetch location data.');
      } finally {
        setIsSearching(false);
      }
    };

    // Only search if user typed something new and it doesn't match exactly the selected city
    if (debouncedSearch !== selectedCity?.name) {
      fetchCities();
    }
  }, [debouncedSearch, selectedCity]);

  // Fetch weather for selected city
  const handleSelectCity = async (city) => {
    setSelectedCity(city);
    setSearchQuery(city.name);
    setSearchResults([]);
    setIsLoadingWeather(true);
    setError('');

    try {
      const res = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m&timezone=auto`);
      setWeatherData(res.data.current);
    } catch (err) {
      setError('Failed to fetch weather data for this location.');
      setWeatherData(null);
    } finally {
      setIsLoadingWeather(false);
    }
  };

  return (
    <div className="weather-dashboard">
      <div className="container">
        <div className="dashboard-header text-center mb-4">
          <h2>AgriTech Weather Intelligence</h2>
          <p>Search for a region to get real-time agronomic weather metrics.</p>
        </div>

        <div className="search-section">
          <div className="search-container">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder="Search by city or region..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {isSearching && <Loader2 className="spinner-icon spin" size={20} />}
          </div>

          {searchResults.length > 0 && (
            <ul className="search-results">
              {searchResults.map((city) => (
                <li key={city.id} onClick={() => handleSelectCity(city)}>
                  <MapPin size={16} />
                  <span>{city.name}, {city.admin1 && `${city.admin1}, `}{city.country}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {error && <div className="error-message"><p>{error}</p></div>}

        {isLoadingWeather && (
          <div className="loading-state">
            <Loader2 className="spin" size={40} />
            <p>Analyzing local meteorological data...</p>
          </div>
        )}

        {weatherData && !isLoadingWeather && selectedCity && (
          <div className="weather-display">
            <div className="weather-header">
              <h3><MapPin size={24} className="mr-2" /> {selectedCity.name}, {selectedCity.country}</h3>
              <p className="coords">Lat: {selectedCity.latitude.toFixed(2)} | Lon: {selectedCity.longitude.toFixed(2)}</p>
            </div>

            <div className="weather-grid">
              <div className="weather-card primary">
                <Thermometer size={40} className="w-icon" />
                <div className="w-info">
                  <span className="w-label">Current Temperature</span>
                  <span className="w-value">{weatherData.temperature_2m}°C</span>
                  <span className="w-sub">Feels like: {weatherData.apparent_temperature}°C</span>
                </div>
              </div>

              <div className="weather-card">
                <Droplets size={32} className="w-icon" />
                <div className="w-info">
                  <span className="w-label">Relative Humidity</span>
                  <span className="w-value">{weatherData.relative_humidity_2m}%</span>
                </div>
              </div>

              <div className="weather-card">
                <Wind size={32} className="w-icon" />
                <div className="w-info">
                  <span className="w-label">Wind Speed</span>
                  <span className="w-value">{weatherData.wind_speed_10m} km/h</span>
                </div>
              </div>

              <div className="weather-card">
                <CloudRain size={32} className="w-icon" />
                <div className="w-info">
                  <span className="w-label">Precipitation</span>
                  <span className="w-value">{weatherData.precipitation} mm</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {!weatherData && !isLoadingWeather && !error && (
          <div className="empty-state">
            <div className="empty-icon-wrapper">
              <MapPin size={40} />
            </div>
            <p>Select a location to view critical farming weather data.</p>
          </div>
        )}
      </div>
    </div>
  );
}
