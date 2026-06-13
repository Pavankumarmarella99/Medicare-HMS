/**
 * Format a date string into "DD Mon YYYY" (Indian locale)
 */
export const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

/**
 * Format a number as Indian Rupees: ₹1,00,000
 */
export const formatRupees = (amount) =>
  `₹${Number(amount).toLocaleString("en-IN")}`;

/**
 * Generate a short unique ID with a given prefix, e.g. "P84321"
 */
export const generateId = (prefix) =>
  `${prefix}${Date.now().toString().slice(-5)}`;
