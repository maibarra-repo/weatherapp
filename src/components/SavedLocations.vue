<script setup>
import { inject } from "vue";

const { savedLocations, loadWeather, removeLocation } = inject("weatherState");
</script>

<template>
  <aside class="border border-slate-200 bg-white/90 p-4 shadow-sm">
    <div class="mb-3 flex items-center justify-between gap-3">
      <h2 class="text-sm font-bold uppercase tracking-normal text-slate-600">Saved Locations</h2>
      <span class="text-sm font-semibold text-slate-500">{{ savedLocations.length }}</span>
    </div>

    <div v-if="savedLocations.length" class="space-y-2">
      <div
        v-for="location in savedLocations"
        :key="location"
        class="flex items-center gap-2 border border-slate-200 bg-slate-50 p-2"
      >
        <button
          class="min-w-0 flex-1 truncate text-left font-semibold text-slate-800 hover:text-sky-700"
          type="button"
          @click="loadWeather(location)"
        >
          {{ location }}
        </button>
        <button
          class="grid h-8 w-8 place-items-center border border-slate-300 bg-white text-lg leading-none text-slate-600 transition hover:border-rose-400 hover:text-rose-700"
          type="button"
          :aria-label="`Remove ${location}`"
          title="Remove location"
          @click="removeLocation(location)"
        >
          ×
        </button>
      </div>
    </div>

    <p v-else class="text-sm text-slate-600">Saved locations will appear here.</p>
  </aside>
</template>
