/**
 * Apply ROT13 to a string.
 *
 * Rotates ASCII letters by 13 positions and leaves every other character
 * (digits, spaces, punctuation, non-ASCII) unchanged. ROT13 is its own
 * inverse, so the same function both encodes and decodes.
 */
export function rot13(text) {
  return String(text ?? "").replace(/[A-Za-z]/g, (char) => {
    const code = char.charCodeAt(0);
    const base = code >= 97 ? 97 : 65;
    return String.fromCharCode(((code - base + 13) % 26) + base);
  });
}
