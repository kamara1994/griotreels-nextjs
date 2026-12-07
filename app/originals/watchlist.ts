export const watchlistKey = 'griot-saved-series';

export function readWatchlist(): string[] {
  try {
    const list: unknown = JSON.parse(localStorage.getItem(watchlistKey) ?? '[]');
    return Array.isArray(list) ? list.filter((item): item is string => typeof item === 'string') : [];
  } catch {
    return [];
  }
}
