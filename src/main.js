import { createApp } from "vue";
import { createRouter, createWebHashHistory } from "vue-router";
import App from "./App.vue";
import HomeView from "./views/HomeView.vue";
import HourlyView from "./views/HourlyView.vue";
import ForecastView from "./views/ForecastView.vue";
import "./style.css";

const routes = [
  { path: "/", name: "home", component: HomeView },
  { path: "/hourly", name: "hourly", component: HourlyView },
  { path: "/forecast", name: "forecast", component: ForecastView }
];

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes
});

createApp(App).use(router).mount("#app");
