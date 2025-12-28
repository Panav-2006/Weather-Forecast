import React from "react";

const CurrentWeather = ({ weather }) => {
  const getWeatherIcon = (condition) => {
    const iconMap = {
      "clear sky": "☀️",
      "few clouds": "🌤️",
      "scattered clouds": "⛅",
      "broken clouds": "☁️",
      "shower rain": "🌦️",
      rain: "🌧️",
      thunderstorm: "⛈️",
      snow: "❄️",
      mist: "🌫️",
    };

    const conditionLower = condition.toLowerCase();
    for (const [key, icon] of Object.entries(iconMap)) {
      if (conditionLower.includes(key)) {
        return icon;
      }
    }
    return "🌤️";
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl p-6 md:p-8 mb-8 border border-white/20 transform transition-all duration-300 hover:shadow-3xl">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div className="mb-4 md:mb-0">
          <div className="flex items-center gap-2 mb-2">
            <svg
              className="w-6 h-6 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
              {weather.name}, {weather.sys.country}
            </h2>
          </div>
          <p className="text-gray-600 text-sm md:text-base flex items-center gap-2">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            {formatDate(weather.dt)}
          </p>
        </div>
        <div className="text-center md:text-right">
          <div className="text-6xl md:text-7xl mb-2 transform transition-transform duration-300 hover:scale-110">
            {getWeatherIcon(weather.weather[0].description)}
          </div>
          <p className="text-gray-600 capitalize text-lg font-semibold">
            {weather.weather[0].description}
          </p>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200/50">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100/50 transform transition-all duration-300 hover:scale-110 hover:shadow-lg">
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-1">
              {Math.round(weather.main.temp)}°C
            </div>
            <p className="text-gray-600 text-sm font-medium">Temperature</p>
          </div>
          <div className="text-center p-4 rounded-xl bg-gradient-to-br from-green-50 to-green-100/50 transform transition-all duration-300 hover:scale-110 hover:shadow-lg">
            <div className="text-3xl md:text-4xl font-bold text-green-600 mb-1">
              {weather.main.humidity}%
            </div>
            <p className="text-gray-600 text-sm font-medium">Humidity</p>
          </div>
          <div className="text-center p-4 rounded-xl bg-gradient-to-br from-purple-50 to-purple-100/50 transform transition-all duration-300 hover:scale-110 hover:shadow-lg">
            <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-1">
              {weather.wind.speed} m/s
            </div>
            <p className="text-gray-600 text-sm font-medium">Wind Speed</p>
          </div>
          <div className="text-center p-4 rounded-xl bg-gradient-to-br from-orange-50 to-orange-100/50 transform transition-all duration-300 hover:scale-110 hover:shadow-lg">
            <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-1">
              {Math.round(weather.main.feels_like)}°C
            </div>
            <p className="text-gray-600 text-sm font-medium">Feels Like</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
