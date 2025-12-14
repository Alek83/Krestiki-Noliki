/**
 * Promo Code Generator
 * Generates cryptographically secure 5-digit codes
 */

/**
 * Generate a random 5-digit promotional code
 * Uses crypto.getRandomValues() for better randomness
 * @returns {string} - 5-digit numeric code (10000-99999)
 */
export function generatePromoCode() {
  // Use crypto API for cryptographically secure random
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  
  // Generate 5-digit code (10000-99999)
  // 90000 possible codes (10000 to 99999)
  const code = (array[0] % 90000) + 10000;
  
  return code.toString();
}
