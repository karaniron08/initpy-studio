/**
 * Security utilities: sanitization re-export, anti-bot timing/honeypot checks,
 * client-side rate limiting, and strict URL allowlisting.
 */
export { sanitizeText } from './sanitize';

export interface AntiSpamCheckInput {
  honeypot: string;
  formMountedAt: number;
  actionKey: 'brief' | 'booking';
}

export interface AntiSpamResult {
  ok: boolean;
  error?: string;
}

const MIN_HUMAN_FILL_MS = 2500;
const COOLDOWN_MS = 20_000;
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_HOUR = 6;

function getRateLimitKey(actionKey: string): string {
  return `initpy_rl_v1_${actionKey}`;
}

function readTimestamps(actionKey: string): number[] {
  try {
    const raw = window.localStorage.getItem(getRateLimitKey(actionKey));
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const cutoff = Date.now() - WINDOW_MS;
    return parsed.filter((t): t is number => typeof t === 'number' && t > cutoff);
  } catch {
    return [];
  }
}

export function recordSubmissionTimestamp(actionKey: 'brief' | 'booking'): void {
  try {
    const existing = readTimestamps(actionKey);
    existing.push(Date.now());
    window.localStorage.setItem(getRateLimitKey(actionKey), JSON.stringify(existing));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function checkBotAndRateLimit({
  honeypot,
  formMountedAt,
  actionKey,
}: AntiSpamCheckInput): AntiSpamResult {
  // 1. Hidden honeypot trap
  if (honeypot.trim().length > 0) {
    return {
      ok: false,
      error: 'Unable to process submission. Please refresh and try again.',
    };
  }

  // 2. Minimum human interaction timing check
  if (Date.now() - formMountedAt < MIN_HUMAN_FILL_MS) {
    return {
      ok: false,
      error: 'Please take a couple of seconds to review your details before submitting.',
    };
  }

  // 3. Sliding-window client-side rate limiting / cooldown
  const timestamps = readTimestamps(actionKey);
  const now = Date.now();
  const latest = timestamps[timestamps.length - 1];

  if (latest && now - latest < COOLDOWN_MS) {
    const remainingSec = Math.ceil((COOLDOWN_MS - (now - latest)) / 1000);
    return {
      ok: false,
      error: `Please wait ${remainingSec}s before sending another submission.`,
    };
  }

  if (timestamps.length >= MAX_PER_HOUR) {
    return {
      ok: false,
      error: 'Submission limit reached for this hour. Please email karan@initpy.studio directly.',
    };
  }

  return { ok: true };
}

/**
 * Validates and builds a safe Cal.com embed URL from VITE_CAL_LINK.
 * Returns null if unset or invalid.
 */
export function resolveSafeCalUrl(rawValue?: string): string | null {
  const trimmed = (rawValue || '').trim();
  if (!trimmed) return null;

  try {
    let url: URL;
    if (trimmed.startsWith('https://')) {
      url = new URL(trimmed);
    } else if (/^[a-zA-Z0-9_-]+(\/[a-zA-Z0-9_.-]+)?$/.test(trimmed)) {
      url = new URL(`https://cal.com/${trimmed}`);
    } else {
      return null;
    }

    if (url.protocol !== 'https:') return null;
    if (url.hostname !== 'cal.com' && url.hostname !== 'app.cal.com') return null;

    url.searchParams.set('embed', 'true');
    url.searchParams.set('theme', 'dark');
    return url.toString();
  } catch {
    return null;
  }
}
