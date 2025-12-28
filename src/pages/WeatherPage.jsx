import React, { useState, useEffect } from "react";
import CurrentWeather from "../components/CurrentWeather";
import WeatherCharts from "../components/WeatherCharts";
import CityImageSlideshow from "../components/CityImageSlideshow";
import {
  getCurrentWeather,
  getWeatherForecast,
  getWeatherByCoordinates,
  getForecastByCoordinates,
} from "../services/weatherApi";

const WeatherPage = () => {
  const [city, setCity] = useState("");
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch user's location on component mount
  useEffect(() => {
    fetchUserLocation();
  }, []);

  const fetchUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            setLoading(true);
            const [current, forecastData] = await Promise.all([
              getWeatherByCoordinates(latitude, longitude),
              getForecastByCoordinates(latitude, longitude),
            ]);
            setCurrentWeather(current);
            setForecast(forecastData);
            setCity(current.name);
            setError(null);
          } catch (err) {
            console.error("Error fetching weather:", err);
            // Default to Delhi if location fetch fails
            handleSearch("Delhi");
          } finally {
            setLoading(false);
          }
        },
        (error) => {
          console.error("Geolocation error:", error);
          // Default to Delhi if geolocation fails
          handleSearch("Delhi");
        }
      );
    } else {
      // Default to Delhi if geolocation is not supported
      handleSearch("Delhi");
    }
  };

  const handleSearch = async (searchCity = city) => {
    if (!searchCity.trim()) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const [current, forecastData] = await Promise.all([
        getCurrentWeather(searchCity),
        getWeatherForecast(searchCity),
      ]);
      setCurrentWeather(current);
      setForecast(forecastData);
      setCity(current.name);
    } catch (err) {
      setError(
        err.message ||
          "Failed to fetch weather data. Please check your API key and try again."
      );
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch();
  };

  return (
    <div className="min-h-screen relative py-8 px-4 overflow-hidden">
      {/* City Image Slideshow Background */}
      {currentWeather ? (
        <CityImageSlideshow
          cityName={currentWeather.name}
          weatherCondition={currentWeather.weather[0]?.description}
        />
      ) : (
        <div className="fixed inset-0 z-0 bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600"></div>
      )}

      {/* Content with backdrop blur */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-3 drop-shadow-2xl">
            Weather Forecast
          </h1>
          <p className="text-white/90 text-lg md:text-xl drop-shadow-lg">
            Get current weather and 7-day forecast
          </p>
        </div>

        {/* Search Input */}
        <div className="mb-8">
          <form
            onSubmit={handleSubmit}
            className="flex gap-3 max-w-lg mx-auto backdrop-blur-md bg-white/10 rounded-2xl p-2 shadow-2xl border border-white/20"
          >
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name..."
              className="flex-1 px-5 py-4 rounded-xl bg-white/20 backdrop-blur-sm text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/50 transition-all"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Loading...
                </span>
              ) : (
                "Search"
              )}
            </button>
          </form>
          {error && (
            <p className="text-red-200 text-center mt-3 text-lg font-semibold drop-shadow-lg bg-red-500/20 backdrop-blur-sm rounded-lg py-2 px-4 inline-block">
              {error}
            </p>
          )}
        </div>

        {/* Current Weather */}
        {currentWeather && (
          <div className="transform transition-all duration-500 hover:scale-[1.02] animate-fadeIn">
            <CurrentWeather weather={currentWeather} />
          </div>
        )}

        {/* Weather Charts */}
        {forecast.length > 0 && (
          <div
            className="transform transition-all duration-500 animate-fadeIn"
            style={{ animationDelay: "0.2s" }}
          >
            <WeatherCharts forecast={forecast} />
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherPage;
