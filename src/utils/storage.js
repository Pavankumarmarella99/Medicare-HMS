/**
 * Read a JSON-serialised value from localStorage.
 * Returns `fallback` if the key is missing or parsing fails.
 */
export const lsGet = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

/**
 * Write a value to localStorage as a JSON string.
 */
export const lsSet = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

/**
 * Remove a key from localStorage.
 */
export const lsRemove = (key) => {
  localStorage.removeItem(key);
};
