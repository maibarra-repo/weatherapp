const BACKGROUNDS = {
  clear: "url('/backgrounds/clear.png')",
  rain: "url('/backgrounds/rain.png')",
  cold: "url('/backgrounds/cold.png')",
  night: "url('/backgrounds/night.png')",
  warm: "url('/backgrounds/warm.png')"
};

export function backgroundForWeather(current) {
  if (!current) return BACKGROUNDS.clear;
  const condition = current.condition.toLowerCase();
  const temp = Number(current.temp);

  if (!current.isDay) return BACKGROUNDS.night;
  if (condition.includes("rain") || condition.includes("drizzle") || condition.includes("thunder")) {
    return BACKGROUNDS.rain;
  }
  if (condition.includes("snow") || temp <= 40) return BACKGROUNDS.cold;
  if (temp >= 82) return BACKGROUNDS.warm;
  return BACKGROUNDS.clear;
}
