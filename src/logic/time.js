// Pure helpers: no react-native imports, so Jest can test them directly.

// Minutes since midnight -> "HH:MM", e.g. 840 -> "14:00".
export function formatHM(minutes) {
  if (!Number.isInteger(minutes) || minutes < 0) {
    throw new Error(`formatHM: expected a non-negative integer, got ${minutes}`);
  }
  const m = minutes % (24 * 60);
  const hh = String(Math.floor(m / 60)).padStart(2, '0');
  const mm = String(m % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}
