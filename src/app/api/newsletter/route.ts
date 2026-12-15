/**
 * Newsletter sign-up. Saves to the Connect Admin subscriber list through a
 * database function; visitors can never read the list.
 *   POST /api/newsletter  { email, source?, company? }
 * `company` is a hidden trap field: people leave it empty, bots fill it in.
 */

const SITE = "africonnect";

export async function POST(request: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Send JSON." }, { status: 400 });
  }
  const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

  // Looks like success to a bot, but nothing is saved.
  if (text(body.company, 200)) return Response.json({ ok: true });

  const url = process.env.CONTENT_SUPABASE_URL;
  const key = process.env.CONTENT_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return Response.json({ error: "Sign-ups are unavailable." }, { status: 503 });

  let response: Response;
  try {
    response = await fetch(`${url}/rest/v1/rpc/newsletter_subscribe`, {
      method: "POST",
      headers: { apikey: key, "Content-Type": "application/json" },
      body: JSON.stringify({
        p_site: SITE,
        p_email: text(body.email, 300),
        p_name: "",
        p_source: text(body.source, 200),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    return Response.json({ error: "Sign-ups are unavailable. Try again later." }, { status: 503 });
  }
  if (response.ok) return Response.json({ ok: true });

  const error = (await response.json().catch(() => ({}))) as { code?: string; message?: string };
  // The database raises 22023 for a bad email and 53400 when there are too many sign-ups.
  if (error.code === "22023") return Response.json({ error: error.message ?? "Check your email address." }, { status: 400 });
  if (error.code === "53400") return Response.json({ error: "Too many sign-ups right now. Try again in a minute." }, { status: 429 });
  console.error("newsletter_subscribe failed", response.status, error);
  return Response.json({ error: "Sign-ups are unavailable. Try again later." }, { status: 503 });
}
