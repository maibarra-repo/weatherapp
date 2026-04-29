<script setup>
import { inject } from "vue";
import SavedLocations from "../components/SavedLocations.vue";
import { degrees } from "../utils/formatters";

const { weather, loading, error, saveCurrentLocation } = inject("weatherState");
</script>

<template>
  <section class="grid gap-5 lg:grid-cols-[1fr_320px]">
    <div class="border border-slate-200 bg-white/92 p-5 shadow-sm sm:p-6">
      <div v-if="loading" class="py-14 text-center text-lg font-semibold text-slate-600">
        Loading weather...
      </div>

      <div v-else-if="error" class="border border-rose-200 bg-rose-50 p-4 text-rose-800">
        {{ error }}
      </div>

      <div v-else-if="weather" class="space-y-6">
        <div class="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p class="text-sm font-bold uppercase tracking-normal text-sky-700">Current Conditions</p>
            <h1 class="mt-1 text-4xl font-bold tracking-normal text-slate-950 sm:text-5xl">
              {{ weather.location.name }}
            </h1>
            <p class="mt-2 text-lg capitalize text-slate-600">
              {{ weather.current.description }}
            </p>
          </div>

          <button
            class="border border-sky-700 bg-sky-700 px-4 py-3 font-semibold text-white transition hover:bg-sky-800"
            type="button"
            @click="saveCurrentLocation"
          >
            Save Location
          </button>
        </div>

        <div class="grid gap-4 sm:grid-cols-3">
          <div class="border border-slate-200 bg-slate-50 p-4">
            <p class="text-sm font-semibold text-slate-500">Now</p>
            <p class="mt-2 text-5xl font-bold tracking-normal text-slate-950">
              {{ degrees(weather.current.temp) }}
            </p>
          </div>
          <div class="border border-slate-200 bg-slate-50 p-4">
            <p class="text-sm font-semibold text-slate-500">Daily High</p>
            <p class="mt-2 text-4xl font-bold tracking-normal text-slate-950">
              {{ degrees(weather.current.high) }}
            </p>
          </div>
          <div class="border border-slate-200 bg-slate-50 p-4">
            <p class="text-sm font-semibold text-slate-500">Daily Low</p>
            <p class="mt-2 text-4xl font-bold tracking-normal text-slate-950">
              {{ degrees(weather.current.low) }}
            </p>
          </div>
        </div>

        <div class="border border-slate-200 bg-white p-4">
          <p class="text-sm font-semibold text-slate-500">Condition</p>
          <p class="mt-2 text-2xl font-bold text-slate-900">{{ weather.current.condition }}</p>
        </div>
      </div>
    </div>

    <SavedLocations />
  </section>
</template>
