interface Env {
  DB: D1Database;
}

interface GuestbookPayload {
  name?: unknown;
  message?: unknown;
  website?: unknown;
}

interface GuestbookRow {
  id: number;
  name: string;
  message: string;
  created_at: string;
}

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
};

const PROFANITY_LIST = [
  'anjing', 'anjir', 'anjay', 'babi', 'bangsat', 'bajingan', 'brengsek',
  'goblok', 'goblog', 'tolol', 'bodoh', 'kontol', 'memek', 'ngentot',
  'entot', 'jancok', 'jancuk', 'cok', 'cuk', 'asu', 'kampret', 'keparat',
  'tai', 'taek', 'pantek', 'perek', 'lonte', 'pelacur', 'pepek', 'kimak',
  'pukimak', 'setan', 'iblis', 'sialan', 'bangke', 'bacot', 'bencong',
  'fuck', 'fucking', 'fucker', 'shit', 'bullshit', 'bitch', 'asshole',
  'bastard', 'dick', 'pussy', 'cunt', 'whore', 'slut', 'motherfucker',
  'nigger', 'faggot', 'retard', 'damn', 'crap', 'porn',
];

function sanitizeText(input: string): string {
  return input
    .replace(/<[^>]*>/g, '')
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function containsProfanity(text: string): boolean {
  const normalized = text
    .toLowerCase()
    .replace(/[0@]/g, 'o')
    .replace(/[1!|]/g, 'i')
    .replace(/3/g, 'e')
    .replace(/4/g, 'a')
    .replace(/5/g, 's')
    .replace(/7/g, 't')
    .replace(/[^a-z\s]/g, ' ');

  const words = normalized.split(/\s+/).filter(Boolean);
  for (const word of words) {
    if (PROFANITY_LIST.includes(word)) {
      return true;
    }
  }
  return false;
}

async function hashIp(ip: string): Promise<string> {
  const data = new TextEncoder().encode(ip);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .slice(0, 12)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  try {
    const { results } = await env.DB.prepare(
      'SELECT id, name, message, created_at FROM guestbook ORDER BY id DESC LIMIT 50'
    ).all<GuestbookRow>();

    return new Response(JSON.stringify({ entries: results ?? [] }), {
      status: 200,
      headers: JSON_HEADERS,
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Database error' }), {
      status: 500,
      headers: JSON_HEADERS,
    });
  }
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  try {
    const body = (await request.json().catch(() => null)) as GuestbookPayload | null;
    if (!body || typeof body !== 'object') {
      return new Response(JSON.stringify({ error: 'Invalid JSON payload.' }), {
        status: 400,
        headers: JSON_HEADERS,
      });
    }

    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: JSON_HEADERS,
      });
    }

    if (typeof body.name !== 'string' || typeof body.message !== 'string') {
      return new Response(JSON.stringify({ error: 'Name and message are required.' }), {
        status: 400,
        headers: JSON_HEADERS,
      });
    }

    const name = sanitizeText(body.name);
    const message = sanitizeText(body.message);

    if (name.length < 1 || name.length > 40) {
      return new Response(
        JSON.stringify({ error: 'Name must be between 1 and 40 characters.' }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    if (message.length < 1 || message.length > 250) {
      return new Response(
        JSON.stringify({ error: 'Message must be between 1 and 250 characters.' }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    if (containsProfanity(name) || containsProfanity(message)) {
      return new Response(
        JSON.stringify({ error: 'Pesan mengandung kata yang tidak diperbolehkan / Message contains restricted language.' }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    const clientIp =
      request.headers.get('CF-Connecting-IP') ||
      request.headers.get('X-Forwarded-For') ||
      'unknown';
    const ipHash = await hashIp(clientIp);

    const recent = await env.DB.prepare(
      "SELECT id FROM guestbook WHERE ip_hash = ? AND created_at > strftime('%Y-%m-%dT%H:%M:%SZ', 'now', '-60 seconds') LIMIT 1"
    )
      .bind(ipHash)
      .first<{ id: number }>();

    if (recent) {
      return new Response(
        JSON.stringify({ error: 'Mohon tunggu 1 menit sebelum mengirim pesan lagi / Please wait 60 seconds before posting again.' }),
        { status: 429, headers: JSON_HEADERS }
      );
    }

    const inserted = await env.DB.prepare(
      'INSERT INTO guestbook (name, message, ip_hash) VALUES (?, ?, ?) RETURNING id, name, message, created_at'
    )
      .bind(name, message, ipHash)
      .first<GuestbookRow>();

    return new Response(JSON.stringify({ entry: inserted }), {
      status: 201,
      headers: JSON_HEADERS,
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Failed to save guestbook entry.' }), {
      status: 500,
      headers: JSON_HEADERS,
    });
  }
};
