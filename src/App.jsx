import React from "react";
import { Routes, Route } from "react-router-dom";
import WeatherPage from "./pages/WeatherPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<WeatherPage />} />
    </Routes>
  );
}

export default App;

