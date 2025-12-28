# Weather Forecast App

A beautiful web application to view current weather and 7-day weather forecast for any city.

## Features

- 🌍 **City Search**: Search for weather by city name
- 📍 **Auto Location**: Automatically detects your location (defaults to Delhi if unavailable)
- 🌡️ **Current Weather**: Displays current temperature, humidity, wind speed, and weather conditions
- 📊 **7-Day Forecast**: Visual charts showing temperature and humidity trends
- 📈 **Interactive Charts**: Line chart for temperature and bar chart for humidity
- 🎨 **Modern UI**: Beautiful, responsive design with Tailwind CSS

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Get API Key**
   - Sign up for a free API key at [OpenWeatherMap](https://openweathermap.org/api)
   - The free tier allows 60 calls per minute

3. **Configure API Key**
   - Open `src/services/weatherApi.js`
   - Replace `YOUR_API_KEY` with your actual API key from OpenWeatherMap
   - The API endpoint format: `https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}`

4. **Run the App**
   ```bash
   npm run dev
   ```

5. **Build for Production**
   ```bash
   npm run build
   ```

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- Recharts (for data visualization)
- OpenWeatherMap API

## Project Structure

```
weather-forecast-app/
├── src/
│   ├── components/
│   │   ├── CurrentWeather.jsx
│   │   └── WeatherCharts.jsx
│   ├── pages/
│   │   └── WeatherPage.jsx
│   ├── services/
│   │   └── weatherApi.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Usage

1. The app will automatically try to detect your location when you first open it
2. If location detection fails, it defaults to Delhi
3. Enter any city name in the search box to get weather information
4. View current weather details and 7-day forecast with interactive charts

## API Documentation

This app uses the OpenWeatherMap API:
- Current Weather API: `https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}`
- 5 Day / 3 Hour Forecast API: `https://api.openweathermap.org/data/2.5/forecast?q={city name}&appid={API key}`

