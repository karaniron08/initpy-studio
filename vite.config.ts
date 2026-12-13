import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import {
  MAX_BODY_BYTES,
  handleContactSubmission,
  validateRequestOrigin,
  type ContactServerEnv,
} from './functions/lib/handleContact';

function sendJson(
  res: ServerResponse,
  status: number,
  body: unknown,
  extraHeaders?: Record<string, string>
) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (extraHeaders) {
    for (const [k, v] of Object.entries(extraHeaders)) {
      res.setHeader(k, v);
    }
  }
  res.end(JSON.stringify(body));
}

function readJsonBody(
  req: IncomingMessage
): Promise<{ ok: true; data: unknown } | { ok: false; status: number; error: string }> {
  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    let settled = false;

    req.on('data', (chunk: Buffer) => {
      if (settled) return;
      totalBytes += chunk.length;
      if (totalBytes > MAX_BODY_BYTES) {
        settled = true;
        resolve({ ok: false, status: 413, error: 'Request payload exceeds 10 KB limit.' });
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (settled) return;
      settled = true;
      const raw = Buffer.concat(chunks).toString('utf8');
      try {
        resolve({ ok: true, data: JSON.parse(raw) });
      } catch {
        resolve({ ok: false, status: 400, error: 'Malformed JSON body.' });
      }
    });

    req.on('error', () => {
      if (settled) return;
      settled = true;
      resolve({ ok: false, status: 400, error: 'Unable to read request body.' });
    });
  });
}

function initpyApiDevPlugin(serverEnv: ContactServerEnv): Plugin {
  const middleware = async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const pathname = (req.url || '').split('?')[0];
    if (pathname !== '/api/contact') {
      next();
      return;
    }

    try {
      if (req.method !== 'POST') {
        sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
        return;
      }

      const validOrigin = validateRequestOrigin({
        origin: typeof req.headers.origin === 'string' ? req.headers.origin : null,
        referer: typeof req.headers.referer === 'string' ? req.headers.referer : null,
        host: typeof req.headers.host === 'string' ? req.headers.host : null,
      });
      if (!validOrigin) {
        sendJson(res, 403, { ok: false, error: 'Forbidden request origin.' });
        return;
      }

      const contentType = String(req.headers['content-type'] || '').toLowerCase();
      if (!contentType.includes('application/json')) {
        sendJson(res, 415, { ok: false, error: 'Content-Type must be application/json.' });
        return;
      }

      const contentLengthHeader = Number(req.headers['content-length'] || '0');
      if (Number.isFinite(contentLengthHeader) && contentLengthHeader > MAX_BODY_BYTES) {
        sendJson(res, 413, { ok: false, error: 'Request payload exceeds 10 KB limit.' });
        return;
      }

      const bodyResult = await readJsonBody(req);
      if (!bodyResult.ok) {
        sendJson(res, bodyResult.status, { ok: false, error: bodyResult.error });
        return;
      }

      const clientIp = req.socket.remoteAddress || '127.0.0.1';
      const result = await handleContactSubmission(bodyResult.data, serverEnv, { clientIp });
      sendJson(res, result.status, result.body, result.headers);
    } catch {
      sendJson(res, 500, {
        ok: false,
        error: 'Unable to process request right now. Please try again shortly.',
      });
    }
  };

  return {
    name: 'initpy-api-dev-middleware',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

export default defineConfig(({ mode }) => {
  // Load all env vars into Vite config server-side only; Vite still only
  // exposes VITE_* keys to client code.
  const loaded = loadEnv(mode, process.cwd(), '');
  const serverEnv: ContactServerEnv = {
    OWNER_EMAIL: loaded.OWNER_EMAIL || process.env.OWNER_EMAIL,
    RESEND_API_KEY: loaded.RESEND_API_KEY || process.env.RESEND_API_KEY,
    RESEND_FROM_EMAIL: loaded.RESEND_FROM_EMAIL || process.env.RESEND_FROM_EMAIL,
    SUPABASE_URL: loaded.SUPABASE_URL || process.env.SUPABASE_URL,
    SUPABASE_ANON_KEY: loaded.SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY,
    VITE_SUPABASE_URL: loaded.VITE_SUPABASE_URL || process.env.VITE_SUPABASE_URL,
    VITE_SUPABASE_ANON_KEY: loaded.VITE_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY,
  };

  return {
    plugins: [react(), tailwindcss(), initpyApiDevPlugin(serverEnv)],
    build: {
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-router-dom'],
            validation: ['zod'],
          },
        },
      },
    },
  };
});
