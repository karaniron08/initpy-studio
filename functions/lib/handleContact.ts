import { DEMOS_DATA } from '../../src/data/demos';
import { ProjectBriefSchema, type ValidatedProjectBrief } from '../../src/lib/briefSchema';

export const MAX_BODY_BYTES = 10_240; // 10 KB strict payload cap

const MIN_HUMAN_ELAPSED_MS = 2_000;
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1_000;
const IP_COOLDOWN_MS = 15_000;
const IP_WINDOW_MS = 15 * 60 * 1_000;
const IP_MAX_PER_WINDOW = 5;
const GLOBAL_MAX_PER_WINDOW = 60;
const MAX_TRACKED_IPS = 2_000;

export interface RateLimitKV {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}

export interface ContactServerEnv {
  OWNER_EMAIL?: string;
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  SUPABASE_URL?: string;
  SUPABASE_ANON_KEY?: string;
  VITE_SUPABASE_URL?: string;
  VITE_SUPABASE_ANON_KEY?: string;
  RATE_LIMIT_KV?: RateLimitKV;
}

export interface ContactHandlerContext {
  clientIp?: string;
}

export interface ContactHandlerResponse {
  status: number;
  headers?: Record<string, string>;
  body: {
    ok: boolean;
    mode?: 'live' | 'offline';
    savedToSupabase?: boolean;
    error?: string;
    fieldErrors?: Record<string, string>;
  };
}

export interface OriginCheckInput {
  origin?: string | null;
  referer?: string | null;
  host?: string | null;
}

const ipRateMap = new Map<string, number[]>();
let globalHits: number[] = [];

function pruneAndRecordMemory(ipKey: string, now: number): { allowed: boolean; retryAfterSec: number } {
  const cutoff = now - IP_WINDOW_MS;

  // Global Resend/Supabase quota circuit-breaker
  globalHits = globalHits.filter((t) => t > cutoff);
  if (globalHits.length >= GLOBAL_MAX_PER_WINDOW) {
    return { allowed: false, retryAfterSec: 60 };
  }

  // Bound in-memory Map size to avoid memory exhaustion under spoofed/distributed traffic
  if (ipRateMap.size >= MAX_TRACKED_IPS && !ipRateMap.has(ipKey)) {
    const oldestKey = ipRateMap.keys().next().value;
    if (oldestKey) ipRateMap.delete(oldestKey);
  }

  const prev = (ipRateMap.get(ipKey) || []).filter((t) => t > cutoff);
  const latest = prev[prev.length - 1];

  if (latest && now - latest < IP_COOLDOWN_MS) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((IP_COOLDOWN_MS - (now - latest)) / 1000)),
    };
  }

  if (prev.length >= IP_MAX_PER_WINDOW) {
    const oldestInWindow = prev[0] ?? now;
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((oldestInWindow + IP_WINDOW_MS - now) / 1000)),
    };
  }

  prev.push(now);
  ipRateMap.set(ipKey, prev);
  globalHits.push(now);
  return { allowed: true, retryAfterSec: 0 };
}

async function checkServerRateLimit(
  clientIp: string,
  kv?: RateLimitKV
): Promise<{ allowed: boolean; retryAfterSec: number }> {
  const now = Date.now();
  const normalizedIp = (clientIp || 'unknown').trim().slice(0, 64) || 'unknown';

  if (kv) {
    try {
      const kvKey = `rl:${normalizedIp}`;
      const raw = await kv.get(kvKey);
      const cutoff = now - IP_WINDOW_MS;
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      const hits = Array.isArray(parsed)
        ? parsed.filter((t): t is number => typeof t === 'number' && t > cutoff)
        : [];
      const latest = hits[hits.length - 1];

      if (latest && now - latest < IP_COOLDOWN_MS) {
        return {
          allowed: false,
          retryAfterSec: Math.max(1, Math.ceil((IP_COOLDOWN_MS - (now - latest)) / 1000)),
        };
      }
      if (hits.length >= IP_MAX_PER_WINDOW) {
        const oldest = hits[0] ?? now;
        return {
          allowed: false,
          retryAfterSec: Math.max(1, Math.ceil((oldest + IP_WINDOW_MS - now) / 1000)),
        };
      }

      hits.push(now);
      await kv.put(kvKey, JSON.stringify(hits), {
        expirationTtl: Math.ceil(IP_WINDOW_MS / 1000),
      });
      return { allowed: true, retryAfterSec: 0 };
    } catch {
      // Fall back safely to in-memory isolate limiter if KV errors
    }
  }

  return pruneAndRecordMemory(normalizedIp, now);
}

function isLocalHostname(host: string): boolean {
  const bare = host.split(':')[0]?.toLowerCase() || '';
  return bare === 'localhost' || bare === '127.0.0.1' || bare === '[::1]';
}

/**
 * Validates Origin / Referer headers against the request Host to block
 * cross-site spam abuse in production while preserving local dev ergonomics.
 */
export function validateRequestOrigin({ origin, referer, host }: OriginCheckInput): boolean {
  const normalizedHost = (host || '').trim().toLowerCase();
  if (!normalizedHost) return false;

  const local = isLocalHostname(normalizedHost);
  const candidate = (origin || '').trim() || (referer || '').trim();

  if (!candidate) {
    return local;
  }

  try {
    const parsed = new URL(candidate);
    if (!local && parsed.protocol !== 'https:') {
      return false;
    }
    if (local && parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false;
    }
    return parsed.host.toLowerCase() === normalizedHost;
  } catch {
    return false;
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/`/g, '&#96;');
}

function stripLineBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function formatDemoLabel(slug: string): string {
  if (!slug) return 'None / Custom Direction';
  const found = DEMOS_DATA.find((d) => d.slug === slug);
  return found ? `${found.title} (${found.pack} ${found.packPrice}) [${found.slug}]` : slug;
}

function buildNotificationEmail(data: ValidatedProjectBrief, ownerEmail: string) {
  const safeNameHeader = stripLineBreaks(data.name);
  const safeEmailHeader = stripLineBreaks(data.email);
  const demoLabel = formatDemoLabel(data.referenceDemo);
  const seoLabel = data.seoAddon ? 'Yes — Included (+$199/mo)' : 'No';
  const notesText = data.notes || 'No additional notes provided.';
  const subject = `New Project Brief: ${safeNameHeader} (${stripLineBreaks(data.pack)})`;

  const text = [
    'initpy.studio — New Project Brief',
    '====================================',
    `Name:            ${safeNameHeader}`,
    `Business Email:  ${safeEmailHeader}`,
    `Package:         ${data.pack}`,
    `Monthly SEO:     ${seoLabel}`,
    `Favorite Demo:   ${demoLabel}`,
    '',
    'Project Notes:',
    notesText,
    '',
    `Reply directly to this email to reach ${safeNameHeader} (${safeEmailHeader}).`,
  ].join('\n');

  const html = `
<!doctype html>
<html>
  <body style="margin:0;padding:24px;background-color:#0d1018;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#fafafa;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#12151e;border:1px solid rgba(255,255,255,0.12);border-radius:16px;overflow:hidden;">
      <tr>
        <td style="padding:24px 28px;background:linear-gradient(135deg,#133487 0%,#12151e 85%);border-bottom:1px solid rgba(255,255,255,0.1);">
          <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#FFD000;font-weight:700;">initpy.studio • New Lead</div>
          <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;color:#ffffff;">Project Brief from ${escapeHtml(data.name)}</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#94a3b8;font-size:13px;width:155px;">Name</td>
              <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#ffffff;font-size:14px;font-weight:600;">${escapeHtml(data.name)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#94a3b8;font-size:13px;">Business Email</td>
              <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#FFD000;font-size:14px;font-weight:600;">${escapeHtml(data.email)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#94a3b8;font-size:13px;">Selected Package</td>
              <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#ffffff;font-size:14px;font-weight:600;">${escapeHtml(data.pack)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#94a3b8;font-size:13px;">Monthly SEO ($199/mo)</td>
              <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:${data.seoAddon ? '#34d399' : '#cbd5e1'};font-size:14px;font-weight:600;">${escapeHtml(seoLabel)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#94a3b8;font-size:13px;">Favorite Demo</td>
              <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#ffffff;font-size:14px;">${escapeHtml(demoLabel)}</td>
            </tr>
          </table>

          <div style="margin-top:20px;padding:16px;border-radius:12px;background-color:#161a26;border:1px solid rgba(255,255,255,0.1);">
            <div style="font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#FFD000;margin-bottom:8px;">Project Notes</div>
            <div style="font-size:14px;line-height:1.6;color:#e2e8f0;white-space:pre-wrap;">${escapeHtml(notesText)}</div>
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;background-color:#0d1018;border-top:1px solid rgba(255,255,255,0.08);font-size:12px;color:#64748b;">
          Sent to ${escapeHtml(ownerEmail)} • Hit Reply to respond directly to ${escapeHtml(data.email)}.
        </td>
      </tr>
    </table>
  </body>
</html>`.trim();

  return { subject, html, text, replyTo: safeEmailHeader };
}

async function saveLeadToSupabase(
  data: ValidatedProjectBrief,
  env: ContactServerEnv
): Promise<{ attempted: boolean; ok: boolean }> {
  const supabaseUrl = (env.SUPABASE_URL || env.VITE_SUPABASE_URL || '').trim();
  const supabaseAnonKey = (env.SUPABASE_ANON_KEY || env.VITE_SUPABASE_ANON_KEY || '').trim();

  if (!isValidHttpUrl(supabaseUrl) || supabaseAnonKey.length <= 20) {
    return { attempted: false, ok: false };
  }

  const endpoint = `${supabaseUrl.replace(/\/+$/, '')}/rest/v1/leads`;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${supabaseAnonKey}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      record_type: 'brief',
      name: data.name,
      email: data.email,
      pack: data.pack,
      seo_addon: data.seoAddon,
      reference_demo: data.referenceDemo || null,
      notes: data.notes || null,
    }),
  });

  if (!response.ok) {
    console.error('[initpy/api/contact] Supabase insert failed with status:', response.status);
    return { attempted: true, ok: false };
  }

  return { attempted: true, ok: true };
}

/**
 * Shared Web-Standard handler used by both Cloudflare Pages Functions
 * (functions/api/contact.ts) and Vite's local dev middleware.
 */
export async function handleContactSubmission(
  rawBody: unknown,
  env: ContactServerEnv,
  context: ContactHandlerContext = {}
): Promise<ContactHandlerResponse> {
  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return {
      status: 400,
      body: { ok: false, error: 'Invalid request payload.' },
    };
  }

  const payload = rawBody as Record<string, unknown>;

  // 1. Server-side IP / KV rate limiting & global quota protection
  const rl = await checkServerRateLimit(context.clientIp || 'unknown', env.RATE_LIMIT_KV);
  if (!rl.allowed) {
    return {
      status: 429,
      headers: { 'Retry-After': String(rl.retryAfterSec) },
      body: {
        ok: false,
        error: `Too many requests. Please wait ${rl.retryAfterSec}s before trying again.`,
      },
    };
  }

  // 2. Verify hidden anti-spam honeypot field is empty
  const honeypotValue =
    typeof payload.websiteUrl === 'string'
      ? payload.websiteUrl
      : typeof payload.honeypot === 'string'
        ? payload.honeypot
        : '';

  if (honeypotValue.trim().length > 0) {
    return {
      status: 400,
      body: { ok: false, error: 'Unable to process submission.' },
    };
  }

  // 3. Server-side minimum human form-fill timing check
  if (typeof payload.formStartedAt === 'number' && Number.isFinite(payload.formStartedAt)) {
    const elapsed = Date.now() - payload.formStartedAt;
    if (elapsed < MIN_HUMAN_ELAPSED_MS || elapsed > MAX_FORM_AGE_MS) {
      return {
        status: 400,
        body: {
          ok: false,
          error: 'Please take a couple of seconds to review your details before submitting.',
        },
      };
    }
  }

  // 4. Strict Zod validation & sanitization
  const parsed = ProjectBriefSchema.safeParse(payload);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || 'form');
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      status: 400,
      body: {
        ok: false,
        error: parsed.error.issues[0]?.message || 'Please check your form details.',
        fieldErrors,
      },
    };
  }

  const data = parsed.data;

  // 5. Persist to Supabase leads table if configured
  let savedToSupabase = false;
  try {
    const dbResult = await saveLeadToSupabase(data, env);
    if (dbResult.attempted && !dbResult.ok) {
      return {
        status: 502,
        body: {
          ok: false,
          error: 'Unable to save your brief right now. Please try again shortly.',
        },
      };
    }
    savedToSupabase = dbResult.ok;
  } catch {
    console.error('[initpy/api/contact] Database request failed.');
    return {
      status: 502,
      body: {
        ok: false,
        error: 'Unable to reach database. Please try again or email karan@initpy.studio.',
      },
    };
  }

  // 6. Send instant email via Resend API, or log cleanly in offline mode
  const ownerEmail = stripLineBreaks(env.OWNER_EMAIL || '') || 'karan@initpy.studio';
  const resendApiKey = (env.RESEND_API_KEY || '').trim();
  const fromEmail =
    stripLineBreaks(env.RESEND_FROM_EMAIL || '') || 'initpy.studio <onboarding@resend.dev>';
  const emailContent = buildNotificationEmail(data, ownerEmail);

  if (!resendApiKey) {
    console.info('\n[initpy.studio][OFFLINE EMAIL NOTIFICATION]');
    console.info(
      JSON.stringify(
        {
          to: ownerEmail,
          reply_to: emailContent.replyTo,
          subject: emailContent.subject,
          savedToSupabase,
          payload: data,
          textPreview: emailContent.text,
        },
        null,
        2
      )
    );

    return {
      status: 200,
      body: {
        ok: true,
        mode: 'offline',
        savedToSupabase,
      },
    };
  }

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [ownerEmail],
        reply_to: emailContent.replyTo,
        subject: emailContent.subject,
        html: emailContent.html,
        text: emailContent.text,
      }),
    });

    if (!resendResponse.ok) {
      console.error('[initpy/api/contact] Resend API failed with status:', resendResponse.status);
      return {
        status: 502,
        body: {
          ok: false,
          error: 'Could not deliver notification email. Please email karan@initpy.studio directly.',
        },
      };
    }

    return {
      status: 200,
      body: {
        ok: true,
        mode: 'live',
        savedToSupabase,
      },
    };
  } catch {
    console.error('[initpy/api/contact] Resend network request failed.');
    return {
      status: 502,
      body: {
        ok: false,
        error: 'Network error while sending notification. Please email karan@initpy.studio directly.',
      },
    };
  }
}
