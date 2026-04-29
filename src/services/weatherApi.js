const API_KEY = import.meta.env.VITE_WEATHERAPI_KEY;
const FORECAST_URL = "https://api.weatherapi.com/v1/forecast.json";

export async function getWeatherBundle(locationName) {
  if (!API_KEY || API_KEY === "insert_your_api_key_here") {
    return getDemoWeather(locationName);
  }

  const weatherResponse = await fetch(
    `${FORECAST_URL}?key=${API_KEY}&q=${encodeURIComponent(locationName)}&days=3&aqi=no&alerts=no`
  );

  if (!weatherResponse.ok) {
    const errorData = await weatherResponse.json().catch(() => null);
    throw new Error(errorData?.error?.message || "Weather data is unavailable for that location.");
  }

  const weatherData = await weatherResponse.json();
  return normalizeWeatherApi(weatherData);
}

function normalizeWeatherApi(data) {
  const forecastDays = data.forecast?.forecastday || [];
  const daily = forecastDays.slice(0, 3).map((day) => ({
    date: new Date(`${day.date}T12:00:00`).toISOString(),
    high: Math.round(day.day.maxtemp_f),
    low: Math.round(day.day.mintemp_f),
    condition: day.day.condition?.text || "Unknown",
    description: day.day.condition?.text || "No description"
  }));

  const currentDay = forecastDays[0];

  return {
    location: {
      name: [data.location.name, data.location.region, data.location.country].filter(Boolean).join(", "),
      lat: data.location.lat,
      lon: data.location.lon
    },
    current: {
      temp: Math.round(data.current.temp_f),
      high: daily[0]?.high,
      low: daily[0]?.low,
      condition: data.current.condition?.text || "Unknown",
      description: data.current.condition?.text || "No description",
      isDay: data.current.is_day === 1
    },
    hourly: (currentDay?.hour || []).slice(0, 24).map((hour) => ({
      time: new Date(hour.time.replace(" ", "T")).toLocaleTimeString([], { hour: "numeric" }),
      temperature: Math.round(hour.temp_f),
      rain: Number((hour.precip_in || 0).toFixed(2))
    })),
    daily
  };
}

function getDemoWeather(locationName) {
  const normalized = locationName.toLowerCase();
  const profile = normalized.includes("seattle")
    ? "rain"
    : normalized.includes("miami")
      ? "warm"
      : normalized.includes("denver")
        ? "cold"
        : "clear";

  const profiles = {
    clear: {
      condition: "Clear",
      description: "clear sky",
      current: 72,
      high: 78,
      low: 61,
      rainPattern: [0, 0, 0, 0, 0, 0, 0.02, 0, 0, 0, 0, 0]
    },
    rain: {
      condition: "Rain",
      description: "light rain",
      current: 56,
      high: 62,
      low: 50,
      rainPattern: [0.04, 0.08, 0.12, 0.05, 0.01, 0, 0.03, 0.09, 0.11, 0.06, 0.02, 0]
    },
    warm: {
      condition: "Clouds",
      description: "humid and partly cloudy",
      current: 84,
      high: 89,
      low: 76,
      rainPattern: [0, 0, 0, 0, 0, 0.01, 0.04, 0.08, 0.03, 0, 0, 0]
    },
    cold: {
      condition: "Snow",
      description: "cold with snow showers",
      current: 31,
      high: 38,
      low: 24,
      rainPattern: [0.01, 0.02, 0.05, 0.08, 0.04, 0.01, 0, 0, 0.02, 0.03, 0.01, 0]
    }
  };

  const selected = profiles[profile];
  const now = new Date();
  const hourly = Array.from({ length: 24 }, (_, index) => {
    const hour = new Date(now);
    hour.setHours(index, 0, 0, 0);
    const temperatureWave = Math.sin((index - 6) / 24 * Math.PI * 2) * 8;
    return {
      time: hour.toLocaleTimeString([], { hour: "numeric" }),
      temperature: Math.round(selected.current + temperatureWave),
      rain: selected.rainPattern[index % selected.rainPattern.length]
    };
  });

  const daily = Array.from({ length: 3 }, (_, index) => {
    const date = new Date(now);
    date.setDate(now.getDate() + index);
    return {
      date: date.toISOString(),
      condition: index === 1 && profile === "clear" ? "Clouds" : selected.condition,
      description: index === 2 && profile === "rain" ? "scattered showers" : selected.description,
      high: selected.high - index + (profile === "warm" ? index : 0),
      low: selected.low - index
    };
  });

  return Promise.resolve({
    location: {
      name: titleCase(locationName || "New York"),
      lat: null,
      lon: null
    },
    current: {
      temp: selected.current,
      high: selected.high,
      low: selected.low,
      condition: selected.condition,
      description: selected.description,
      isDay: new Date().getHours() >= 6 && new Date().getHours() < 20
    },
    hourly,
    daily
  });
}

function titleCase(value) {
  return value
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}
