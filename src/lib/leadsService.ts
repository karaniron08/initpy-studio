import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import {
  checkBotAndRateLimit,
  recordSubmissionTimestamp,
  type AntiSpamCheckInput,
} from './security';
import {
  CallBookingSchema,
  ProjectBriefSchema,
  type CallBookingInput,
  type ProjectBriefInput,
} from './validation';

export interface BriefSubmissionResult {
  ok: boolean;
  mode: 'live' | 'offline';
  savedToSupabase?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
}

export interface BookingSubmissionResult {
  ok: boolean;
  mode: 'supabase' | 'offline';
  error?: string;
}

const rawSupabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const rawSupabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

let supabaseClient: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return isValidHttpUrl(rawSupabaseUrl) && rawSupabaseAnonKey.length > 20;
}

function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!supabaseClient) {
    supabaseClient = createClient(rawSupabaseUrl, rawSupabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }
  return supabaseClient;
}

/**
 * Validates on client and submits Project Brief to /api/contact
 * (Cloudflare Pages Function in production, Vite middleware in dev).
 */
export async function submitProjectBrief(
  input: ProjectBriefInput,
  antiSpam: Omit<AntiSpamCheckInput, 'actionKey'>
): Promise<BriefSubmissionResult> {
  const spamCheck = checkBotAndRateLimit({ ...antiSpam, actionKey: 'brief' });
  if (!spamCheck.ok) {
    return {
      ok: false,
      mode: 'offline',
      error: spamCheck.error,
    };
  }

  const parsed = ProjectBriefSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || 'form');
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      ok: false,
      mode: 'offline',
      error: parsed.error.issues[0]?.message || 'Please check your form details.',
      fieldErrors,
    };
  }

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...parsed.data,
        websiteUrl: antiSpam.honeypot,
        formStartedAt: antiSpam.formMountedAt,
      }),
    });

    const data = (await response.json().catch(() => null)) as {
      ok?: boolean;
      mode?: 'live' | 'offline';
      savedToSupabase?: boolean;
      error?: string;
      fieldErrors?: Record<string, string>;
    } | null;

    if (!response.ok || !data?.ok) {
      return {
        ok: false,
        mode: data?.mode || 'offline',
        error:
          data?.error ||
          'Unable to submit project brief right now. Please email karan@initpy.studio.',
        fieldErrors: data?.fieldErrors,
      };
    }

    recordSubmissionTimestamp('brief');
    return {
      ok: true,
      mode: data.mode || 'offline',
      savedToSupabase: Boolean(data.savedToSupabase),
    };
  } catch {
    return {
      ok: false,
      mode: 'offline',
      error: 'Network error while sending brief. Please try again or email karan@initpy.studio.',
    };
  }
}

/**
 * Reserves a Google Meet discovery call slot when Cal.com is not configured.
 */
export async function submitCallBooking(
  input: CallBookingInput,
  antiSpam: Omit<AntiSpamCheckInput, 'actionKey'>
): Promise<BookingSubmissionResult> {
  const spamCheck = checkBotAndRateLimit({ ...antiSpam, actionKey: 'booking' });
  if (!spamCheck.ok) {
    return {
      ok: false,
      mode: isSupabaseConfigured() ? 'supabase' : 'offline',
      error: spamCheck.error,
    };
  }

  const parsed = CallBookingSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      mode: isSupabaseConfigured() ? 'supabase' : 'offline',
      error: parsed.error.issues[0]?.message || 'Please select a valid day and time slot.',
    };
  }

  const data = parsed.data;
  const client = getSupabaseClient();

  if (client) {
    const { error } = await client.from('leads').insert([
      {
        record_type: 'call_booking',
        name: data.name || 'Google Meet Slot Hold',
        email: data.email || 'pending@slot-reservation.local',
        pack: data.pack,
        seo_addon: false,
        booking_day: data.day,
        booking_slot: data.slot,
      },
    ]);

    if (error) {
      return {
        ok: false,
        mode: 'supabase',
        error: 'Unable to reserve slot right now. Please try again shortly.',
      };
    }

    recordSubmissionTimestamp('booking');
    return { ok: true, mode: 'supabase' };
  }

  recordSubmissionTimestamp('booking');
  return { ok: true, mode: 'offline' };
}
