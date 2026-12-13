const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/**
 * Strips invisible control characters and trims surrounding whitespace.
 */
export function sanitizeText(value: string): string {
  return value.replace(CONTROL_CHARS_REGEX, '').trim();
}
