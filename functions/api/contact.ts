import {
  MAX_BODY_BYTES,
  handleContactSubmission,
  validateRequestOrigin,
  type ContactServerEnv,
} from '../lib/handleContact';

interface PagesEventContext<Env> {
  request: Request;
  env: Env;
}

function jsonResponse(
  body: unknown,
  status: number,
  extraHeaders?: Record<string, string>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

export async function onRequestPost(context: PagesEventContext<ContactServerEnv>): Promise<Response> {
  try {
    const { request, env } = context;

    // 1. Validate Origin / Referer against request Host to block cross-site abuse
    const requestHost = request.headers.get('host') || new URL(request.url).host;
    const validOrigin = validateRequestOrigin({
      origin: request.headers.get('origin'),
      referer: request.headers.get('referer'),
      host: requestHost,
    });
    if (!validOrigin) {
      return jsonResponse({ ok: false, error: 'Forbidden request origin.' }, 403);
    }

    // 2. Enforce JSON Content-Type
    const contentType = request.headers.get('content-type') || '';
    if (!contentType.toLowerCase().includes('application/json')) {
      return jsonResponse({ ok: false, error: 'Content-Type must be application/json.' }, 415);
    }

    // 3. Enforce strict 10 KB payload limit before & after reading body
    const contentLengthHeader = Number(request.headers.get('content-length') || '0');
    if (Number.isFinite(contentLengthHeader) && contentLengthHeader > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, error: 'Request payload exceeds 10 KB limit.' }, 413);
    }

    let rawText: string;
    try {
      rawText = await request.text();
    } catch {
      return jsonResponse({ ok: false, error: 'Unable to read request body.' }, 400);
    }

    if (new TextEncoder().encode(rawText).byteLength > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, error: 'Request payload exceeds 10 KB limit.' }, 413);
    }

    let parsedBody: unknown;
    try {
      parsedBody = JSON.parse(rawText);
    } catch {
      return jsonResponse({ ok: false, error: 'Malformed JSON body.' }, 400);
    }

    // Trust only Cloudflare's CF-Connecting-IP header on the edge
    const clientIp = request.headers.get('cf-connecting-ip') || 'unknown';
    const result = await handleContactSubmission(parsedBody, env, { clientIp });
    return jsonResponse(result.body, result.status, result.headers);
  } catch {
    return jsonResponse(
      { ok: false, error: 'Unable to process request right now. Please try again shortly.' },
      500
    );
  }
}
