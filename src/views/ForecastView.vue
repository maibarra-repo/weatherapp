<script setup>
import { inject } from "vue";
import SavedLocations from "../components/SavedLocations.vue";
import { degrees, formatDate } from "../utils/formatters";

const { weather, loading, error } = inject("weatherState");
</script>

<template>
  <section class="grid gap-5 lg:grid-cols-[1fr_320px]">
    <div class="border border-slate-200 bg-white/92 p-5 shadow-sm sm:p-6">
      <div v-if="loading" class="py-14 text-center text-lg font-semibold text-slate-600">
        Loading forecast...
      </div>

      <div v-else-if="error" class="border border-rose-200 bg-rose-50 p-4 text-rose-800">
        {{ error }}
      </div>

      <div v-else-if="weather" class="space-y-5">
        <div>
          <p class="text-sm font-bold uppercase tracking-normal text-sky-700">Three Days</p>
          <h1 class="mt-1 text-3xl font-bold tracking-normal text-slate-950">
            Forecast for {{ weather.location.name }}
          </h1>
        </div>

        <div class="overflow-x-auto border border-slate-200 bg-white">
          <table class="w-full min-w-[620px] border-collapse text-left">
            <thead class="bg-slate-950 text-white">
              <tr>
                <th class="px-4 py-3 text-sm font-semibold">Day</th>
                <th class="px-4 py-3 text-sm font-semibold">Conditions</th>
                <th class="px-4 py-3 text-sm font-semibold">High</th>
                <th class="px-4 py-3 text-sm font-semibold">Low</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="day in weather.daily"
                :key="day.date"
                class="border-t border-slate-200 odd:bg-slate-50"
              >
                <td class="px-4 py-4 font-semibold text-slate-900">{{ formatDate(day.date) }}</td>
                <td class="px-4 py-4">
                  <span class="font-semibold text-slate-900">{{ day.condition }}</span>
                  <span class="block text-sm capitalize text-slate-600">{{ day.description }}</span>
                </td>
                <td class="px-4 py-4 text-lg font-bold text-slate-950">{{ degrees(day.high) }}</td>
                <td class="px-4 py-4 text-lg font-bold text-slate-950">{{ degrees(day.low) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <SavedLocations />
  </section>
</template>
