# Vue Tailwind Weather App

A Vue 3 weather app built with Vite, Tailwind CSS, Vue Router, and Chart.js.

## Features

- Search for a location.
- Show current conditions plus daily high and low temperatures.
- Change the page background for clear, rainy, warm, cold, and night conditions.
- Save, load, and remove favorite locations with local storage.
- Navigate between Current, Hourly, and 3 Day Forecast views.
- Display hourly temperature and rain amount data with Chart.js.
- Show a 3 day forecast table with conditions, high temperature, and low temperature.

## Add Your Weather API Key

This project is wired for [WeatherAPI.com](https://www.weatherapi.com/).


```bash
VITE_WEATHERAPI_KEY=
```


If no key is set, it runs with built-in demo weather data so the UI remains usable.

## Run Locally

```bash
npm install
npm run dev
```

Then open:

```bash
http://127.0.0.1:5173
```

## Build

```bash
npm run build
```
