// Weather API service
// Replace 'YOUR_API_KEY' with your actual OpenWeatherMap API key
// Get your free API key at: https://openweathermap.org/api

const API_KEY = "983e7a5e49c6a4a21af4c0a696dc6e31"; // OpenWeatherMap API key
const BASE_URL = "https://api.openweathermap.org/data/2.5";

// Check if API key is set
if (API_KEY === "YOUR_API_KEY") {
  console.warn(
    "⚠️ API Key not configured! Please add your OpenWeatherMap API key in src/services/weatherApi.js"
  );
}

export const getCurrentWeather = async (city) => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      if (response.status === 401) {
        throw new Error(
          `Invalid API key: ${
            errorData.message ||
            "Please check your OpenWeatherMap API key in src/services/weatherApi.js"
          }`
        );
      }
      throw new Error(errorData.message || "City not found");
    }
    return await response.json();
  } catch (error) {
    throw error;
  }
};

export const getWeatherForecast = async (city) => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
    );
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      if (response.status === 401) {
        throw new Error(
          `Invalid API key: ${
            errorData.message ||
            "Please check your OpenWeatherMap API key in src/services/weatherApi.js"
          }`
        );
      }
      throw new Error(errorData.message || "City not found");
    }
    const data = await response.json();
    // Group forecast by day and get one entry per day
    return processForecastData(data);
  } catch (error) {
    throw error;
  }
};

export const getWeatherByCoordinates = async (lat, lon) => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      if (response.status === 401) {
        throw new Error(
          `Invalid API key: ${
            errorData.message ||
            "Please check your OpenWeatherMap API key in src/services/weatherApi.js"
          }`
        );
      }
      throw new Error(errorData.message || "Weather data not available");
    }
    return await response.json();
  } catch (error) {
    throw error;
  }
};

export const getForecastByCoordinates = async (lat, lon) => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      if (response.status === 401) {
        throw new Error(
          `Invalid API key: ${
            errorData.message ||
            "Please check your OpenWeatherMap API key in src/services/weatherApi.js"
          }`
        );
      }
      throw new Error(errorData.message || "Forecast data not available");
    }
    const data = await response.json();
    return processForecastData(data);
  } catch (error) {
    throw error;
  }
};

const processForecastData = (data) => {
  // Group forecasts by date and get one entry per day (around noon)
  const forecastsByDate = {};

  data.list.forEach((item) => {
    const date = new Date(item.dt * 1000);
    const dateKey = date.toDateString();

    // Get forecast closest to noon (12:00) for each day
    if (
      !forecastsByDate[dateKey] ||
      Math.abs(date.getHours() - 12) <
        Math.abs(new Date(forecastsByDate[dateKey].dt * 1000).getHours() - 12)
    ) {
      forecastsByDate[dateKey] = item;
    }
  });

  // Convert to array and limit to 7 days
  return Object.values(forecastsByDate).slice(0, 7);
};
