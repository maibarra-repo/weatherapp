export function formatDate(value) {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric"
  }).format(new Date(value));
}

export function degrees(value) {
  return `${Math.round(value)}°F`;
}
