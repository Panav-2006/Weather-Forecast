import React, { useState, useEffect } from "react";

const CityImageSlideshow = ({ cityName, weatherCondition }) => {
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [imageErrors, setImageErrors] = useState(new Set());
  const [loadedImages, setLoadedImages] = useState([]);

  // Generate gradient backgrounds based on weather/time
  const getWeatherGradients = (condition) => {
    const conditionLower = condition?.toLowerCase() || "";
    const hour = new Date().getHours();
    const isDay = hour >= 6 && hour < 20;

    if (conditionLower.includes("clear") || conditionLower.includes("sun")) {
      return isDay
        ? [
            "from-yellow-400 via-orange-300 to-blue-400",
            "from-orange-400 via-pink-300 to-purple-400",
            "from-blue-400 via-cyan-300 to-teal-400",
          ]
        : [
            "from-indigo-900 via-purple-800 to-pink-900",
            "from-blue-900 via-indigo-800 to-purple-900",
            "from-slate-900 via-blue-900 to-indigo-900",
          ];
    } else if (
      conditionLower.includes("rain") ||
      conditionLower.includes("storm")
    ) {
      return [
        "from-gray-600 via-slate-500 to-gray-700",
        "from-slate-700 via-gray-600 to-blue-800",
        "from-indigo-800 via-gray-700 to-slate-800",
      ];
    } else if (conditionLower.includes("cloud")) {
      return [
        "from-gray-400 via-slate-300 to-blue-300",
        "from-slate-400 via-gray-300 to-blue-400",
        "from-blue-400 via-slate-400 to-gray-500",
      ];
    } else if (conditionLower.includes("snow")) {
      return [
        "from-blue-100 via-cyan-100 to-white",
        "from-slate-200 via-blue-100 to-cyan-100",
        "from-cyan-100 via-white to-blue-100",
      ];
    } else {
      // Default gradients
      return isDay
        ? [
            "from-blue-400 via-cyan-300 to-teal-400",
            "from-purple-400 via-pink-300 to-orange-400",
            "from-indigo-400 via-blue-300 to-cyan-400",
          ]
        : [
            "from-indigo-900 via-purple-800 to-pink-900",
            "from-blue-900 via-indigo-800 to-purple-900",
            "from-slate-900 via-blue-900 to-indigo-900",
          ];
    }
  };

  useEffect(() => {
    if (!cityName) return;

    setLoading(true);
    setCurrentIndex(0);
    setImageErrors(new Set());

    // Skip unreliable image APIs and use beautiful weather-based gradients
    // This avoids 503 errors and provides a consistent, beautiful experience
    const generateImageUrls = (city) => {
      // For now, we'll use gradients only to avoid API errors
      // If you want to add city images later, you can integrate a paid API like:
      // - Pexels API (requires free API key)
      // - Unsplash API (requires free API key)
      // For now, we'll use beautiful weather-based gradients
      return [];
    };

    const gradients = getWeatherGradients(weatherCondition);

    // Use only gradients for now (reliable and beautiful)
    // This avoids 503 errors from unreliable image APIs
    const slides = gradients.map((gradient, index) => ({
      type: "gradient",
      gradient: gradient,
      index: index,
    }));

    setImages(slides);
    setLoadedImages([]);
    setImageErrors(new Set());
    setLoading(false);
  }, [cityName, weatherCondition]);

  // Auto-advance slideshow (only show slides with loaded images or gradients)
  useEffect(() => {
    if (images.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        // Skip to next available slide
        const nextIndex = (prevIndex + 1) % images.length;
        return nextIndex;
      });
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  if (!cityName || loading) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {images.map((slide, index) => {
        const isCurrent = index === currentIndex;

        return (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isCurrent ? "opacity-100 z-10" : "opacity-0 z-0"
            } bg-gradient-to-br ${slide.gradient}`}
          >
            {/* Animated gradient overlay for depth and visual interest */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
            {/* Optional: Add subtle animated particles or patterns for more visual interest */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
              <div
                className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300 rounded-full blur-3xl animate-pulse"
                style={{ animationDelay: "1s" }}
              ></div>
            </div>
          </div>
        );
      })}
      {/* Slide indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "w-8 bg-white"
                : "w-2 bg-white/50 hover:bg-white/75"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default CityImageSlideshow;
