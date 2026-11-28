interface Env {
  DB: D1Database;
}

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
};

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  try {
    const row = await env.DB.prepare("SELECT value FROM stats WHERE key = 'views'")
      .first<{ value: number }>();

    return new Response(JSON.stringify({ views: row?.value ?? 0 }), {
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

export const onRequestPost: PagesFunction<Env> = async ({ env }) => {
  try {
    await env.DB.prepare(
      "INSERT INTO stats (key, value) VALUES ('views', 1) ON CONFLICT(key) DO UPDATE SET value = value + 1"
    ).run();

    const row = await env.DB.prepare("SELECT value FROM stats WHERE key = 'views'")
      .first<{ value: number }>();

    return new Response(JSON.stringify({ views: row?.value ?? 1 }), {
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
