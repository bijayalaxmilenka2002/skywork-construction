/**
 * Validate a 10-digit Indian mobile number with optional +91 or 91 prefix.
 * @param {string} raw
 * @returns {boolean}
 */
export function validateIndianPhone(raw) {
  const cleaned = String(raw || "").replace(/[\s\-()]/g, "");
  return /^(\+91|91)?[6-9]\d{9}$/.test(cleaned);
}
