export function debounce<Args extends unknown[]>(callback: (...args: Args) => void, delay = 250) {
  let timeoutId: number | undefined;

  return (...args: Args) => {
    if (timeoutId !== undefined) {
      window.clearTimeout(timeoutId);
    }

    timeoutId = window.setTimeout(() => {
      callback(...args);
    }, delay);
  };
}