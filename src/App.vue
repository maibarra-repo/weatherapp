<script setup>
import { computed, onMounted, provide, ref, watch } from "vue";
import { RouterLink, RouterView } from "vue-router";
import { getWeatherBundle } from "./services/weatherApi";
import { backgroundForWeather } from "./utils/weatherBackgrounds";

const DEFAULT_LOCATION = "New York";
const STORAGE_KEY = "vue-weather-saved-locations";

const searchTerm = ref("");
const selectedLocation = ref(DEFAULT_LOCATION);
const weather = ref(null);
const loading = ref(false);
const error = ref("");
const savedLocations = ref([]);

const backgroundImage = computed(() => {
  return backgroundForWeather(weather.value?.current);
});

async function loadWeather(location) {
  const trimmed = location.trim();
  if (!trimmed) return;

  loading.value = true;
  error.value = "";
  try {
    weather.value = await getWeatherBundle(trimmed);
    selectedLocation.value = weather.value.location.name;
    searchTerm.value = "";
  } catch (err) {
    error.value = err.message || "Unable to load weather for that location.";
  } finally {
    loading.value = false;
  }
}

function saveCurrentLocation() {
  if (!weather.value) return;
  const name = weather.value.location.name;
  if (!savedLocations.value.some((location) => location.toLowerCase() === name.toLowerCase())) {
    savedLocations.value = [...savedLocations.value, name].sort((a, b) => a.localeCompare(b));
  }
}

function removeLocation(location) {
  savedLocations.value = savedLocations.value.filter((item) => item !== location);
}

function submitSearch() {
  loadWeather(searchTerm.value);
}

onMounted(() => {
  const storedLocations = window.localStorage.getItem(STORAGE_KEY);
  savedLocations.value = storedLocations ? JSON.parse(storedLocations) : ["New York", "Seattle"];
  loadWeather(selectedLocation.value);
});

watch(
  savedLocations,
  (locations) => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(locations));
  },
  { deep: true }
);

provide("weatherState", {
  weather,
  loading,
  error,
  selectedLocation,
  savedLocations,
  loadWeather,
  saveCurrentLocation,
  removeLocation
});
</script>

<template>
  <main
    class="min-h-screen bg-cover bg-center text-slate-950 transition-[background-image] duration-500"
    :style="{ backgroundImage }"
  >
    <div class="min-h-screen bg-white/72 backdrop-blur-[2px]">
      <div class="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header class="flex flex-col gap-4 border-b border-slate-900/10 pb-4 md:flex-row md:items-center md:justify-between">
          <RouterLink to="/" class="text-2xl font-bold tracking-normal text-slate-950">
            Weather Board
          </RouterLink>

          <form class="flex w-full max-w-xl gap-2" @submit.prevent="submitSearch">
            <label class="sr-only" for="location-search">Search location</label>
            <input
              id="location-search"
              v-model="searchTerm"
              class="min-w-0 flex-1 border border-slate-300 bg-white/95 px-4 py-3 text-base outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
              placeholder="Search city, state, or country"
              type="search"
            />
            <button
              class="border border-slate-950 bg-slate-950 px-4 py-3 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
              :disabled="loading"
              type="submit"
            >
              Search
            </button>
          </form>
        </header>

        <nav class="flex flex-wrap gap-2 py-4" aria-label="Weather views">
          <RouterLink
            class="border border-slate-300 bg-white/85 px-4 py-2 font-semibold text-slate-800 transition hover:border-sky-500 hover:text-sky-700"
            active-class="border-sky-600 bg-sky-50 text-sky-800"
            to="/"
          >
            Current
          </RouterLink>
          <RouterLink
            class="border border-slate-300 bg-white/85 px-4 py-2 font-semibold text-slate-800 transition hover:border-sky-500 hover:text-sky-700"
            active-class="border-sky-600 bg-sky-50 text-sky-800"
            to="/hourly"
          >
            Hourly
          </RouterLink>
          <RouterLink
            class="border border-slate-300 bg-white/85 px-4 py-2 font-semibold text-slate-800 transition hover:border-sky-500 hover:text-sky-700"
            active-class="border-sky-600 bg-sky-50 text-sky-800"
            to="/forecast"
          >
            3 Day Forecast
          </RouterLink>
        </nav>

        <RouterView class="flex-1" />
      </div>
    </div>
  </main>
</template>
