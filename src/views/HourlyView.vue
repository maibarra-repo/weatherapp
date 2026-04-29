<script setup>
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip
} from "chart.js";
import { computed, inject } from "vue";
import { Line } from "vue-chartjs";
import SavedLocations from "../components/SavedLocations.vue";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

const { weather, loading, error } = inject("weatherState");

const chartData = computed(() => ({
  labels: weather.value?.hourly.map((hour) => hour.time) || [],
  datasets: [
    {
      type: "line",
      label: "Temperature (°F)",
      data: weather.value?.hourly.map((hour) => hour.temperature) || [],
      borderColor: "#0369a1",
      backgroundColor: "rgba(3, 105, 161, 0.12)",
      pointBackgroundColor: "#0369a1",
      tension: 0.35,
      yAxisID: "temperature"
    },
    {
      type: "bar",
      label: "Rain (in)",
      data: weather.value?.hourly.map((hour) => hour.rain) || [],
      borderColor: "#0f766e",
      backgroundColor: "rgba(15, 118, 110, 0.35)",
      yAxisID: "rain"
    }
  ]
}));

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    mode: "index",
    intersect: false
  },
  plugins: {
    legend: {
      labels: {
        boxWidth: 12,
        color: "#0f172a"
      }
    }
  },
  scales: {
    temperature: {
      position: "left",
      title: {
        display: true,
        text: "Temperature"
      },
      grid: {
        color: "rgba(15, 23, 42, 0.08)"
      }
    },
    rain: {
      position: "right",
      title: {
        display: true,
        text: "Rain"
      },
      beginAtZero: true,
      grid: {
        drawOnChartArea: false
      }
    }
  }
};
</script>

<template>
  <section class="grid gap-5 lg:grid-cols-[1fr_320px]">
    <div class="border border-slate-200 bg-white/92 p-5 shadow-sm sm:p-6">
      <div v-if="loading" class="py-14 text-center text-lg font-semibold text-slate-600">
        Loading hourly weather...
      </div>

      <div v-else-if="error" class="border border-rose-200 bg-rose-50 p-4 text-rose-800">
        {{ error }}
      </div>

      <div v-else-if="weather" class="space-y-5">
        <div>
          <p class="text-sm font-bold uppercase tracking-normal text-sky-700">Current Day</p>
          <h1 class="mt-1 text-3xl font-bold tracking-normal text-slate-950">
            Hourly Weather for {{ weather.location.name }}
          </h1>
        </div>

        <div class="h-[420px] border border-slate-200 bg-white p-4">
          <Line :data="chartData" :options="chartOptions" />
        </div>
      </div>
    </div>

    <SavedLocations />
  </section>
</template>
