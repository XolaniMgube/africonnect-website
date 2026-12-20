import nodemailer from "nodemailer";
import { ENQUIRY_SERVICES } from "@/lib/content";
import { enquiryHtml, enquirySubject, enquiryText, type Enquiry } from "@/lib/enquiryEmail";

/**
 * The enquiry form. Emails the enquiry from the website's own mailbox;
 * replying to that email answers the visitor.
 *   POST /api/enquiry  { name, email, message, phone?, service?, businessName?, page?, company? }
 * `company` is a hidden trap field: people leave it empty, bots fill it in.
 */

const FAILED = "We couldn't send your message. Try again, or send it on WhatsApp.";

// A rough brake on floods from one address. Each server instance keeps its own count.
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function tooMany(ip: string): boolean {
  const now = Date.now();
  for (const [key, times] of recent) {
    if (times.every((time) => now - time > WINDOW_MS)) recent.delete(key);
  }
  const times = (recent.get(ip) ?? []).filter((time) => now - time <= WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...times, now]);
  return false;
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ error: "Send JSON." }, { status: 400 });
  const fields = body as Record<string, unknown>;
  const text = (key: string, max: number) => {
    const value = fields[key];
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  };
  // For values that must stay on one line, such as the subject.
  const line = (key: string, max: number) => text(key, max).replace(/\s+/g, " ");

  // Looks like success to a bot, but nothing is sent.
  if (text("company", 200)) return Response.json({ ok: true });

  const name = line("name", 100);
  const email = line("email", 254);
  const message = text("message", 5000);
  if (!name || !message || !/^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(email)) {
    return Response.json({ error: "Please fill in your name, a valid email address and your message." }, { status: 400 });
  }
  const service = ENQUIRY_SERVICES.find((option) => option === fields.service);

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, ENQUIRY_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD || !ENQUIRY_TO) {
    console.error("Enquiry not sent: set SMTP_HOST, SMTP_USER, SMTP_PASSWORD and ENQUIRY_TO.");
    return Response.json({ error: FAILED }, { status: 503 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) {
    return Response.json({ error: "Too many messages. Try again in a few minutes, or use WhatsApp." }, { status: 429 });
  }

  const enquiry: Enquiry = {
    name,
    email,
    phone: line("phone", 40),
    businessName: line("businessName", 120),
    service: service ?? "",
    page: line("page", 200),
    message,
  };

  const port = Number(SMTP_PORT) || 465;
  try {
    await nodemailer
      .createTransport({
        host: SMTP_HOST,
        port,
        secure: port === 465,
        requireTLS: port !== 465,
        auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 15_000,
      })
      .sendMail({
        from: { name: "AfriConnect Website", address: SMTP_USER },
        to: ENQUIRY_TO,
        replyTo: { name, address: email },
        subject: enquirySubject(enquiry),
        text: enquiryText(enquiry),
        html: enquiryHtml(enquiry),
      });
  } catch (error) {
    // The mail server's reason only: never the visitor's details.
    const { code, responseCode } = error as { code?: string; responseCode?: number };
    console.error("Enquiry not sent:", code, responseCode);
    return Response.json({ error: FAILED }, { status: 502 });
  }
  return Response.json({ ok: true });
}
