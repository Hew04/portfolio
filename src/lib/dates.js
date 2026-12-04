const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/**
 * "2025-03" → "Mar 2025". Anything else (e.g. "2025" or a TODO) is returned as is.
 * Done by hand rather than with toLocaleDateString, so the build and every
 * browser show exactly the same text.
 *
 * @param {string} value  "YYYY-MM"
 */
export function formatMonth(value) {
  const match = /^(\d{4})-(\d{2})$/.exec(value ?? "");
  if (!match) return value;
  const month = months[Number(match[2]) - 1];
  return month ? `${month} ${match[1]}` : value;
}

/**
 * The machine-readable value for <time dateTime>, or undefined if it isn't a date.
 * @param {string | number} value  "YYYY-MM", "YYYY" or a year number
 */
export function dateTimeAttr(value) {
  const text = String(value ?? "");
  return /^\d{4}(-\d{2})?$/.test(text) ? text : undefined;
}
