"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CONTACT, ENQUIRY_SERVICES, SERVICE_GROUPS, type ServiceId } from "@/lib/content";

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  service: "",
  businessName: "",
  message: "",
};

/** One opening of the pop-up. `id` changes every time it opens. */
export type EnquiryRequest = { id: number; service?: ServiceId };

const FIELD =
  "w-full rounded-lg border border-[var(--line)] bg-paper px-4 py-3.5 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-char";
const LABEL =
  "mb-2 block font-display text-[13.5px] font-semibold text-char";

/**
 * The enquiry form. Emails the message through /api/enquiry, or opens WhatsApp
 * with the message ready for the visitor to send.
 * With `request` it is the pop-up version, without its own card and heading.
 */
export default function ContactForm({ request }: { request?: EnquiryRequest }) {
  const id = useId();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [sent, setSent] = useState<"whatsapp" | "email" | null>(null);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState("");
  // Trap for bots: hidden from people and screen readers.
  const [company, setCompany] = useState("");

  // The service the pop-up chose by itself last time.
  const prefilled = useRef("");

  // The pop-up opened: choose the service it was opened from, keep anything
  // typed before, and start fresh after a finished enquiry.
  useEffect(() => {
    if (!request?.id) return;
    const service = SERVICE_GROUPS.find((group) => group.id === request.service)?.name ?? "";
    const previous = prefilled.current;
    prefilled.current = service;
    setForm((current) => {
      const base = sent ? EMPTY : current;
      // A general button clears a pre-filled service, but not one the visitor picked.
      return service || base.service === previous ? { ...base, service } : base;
    });
    setSent(null);
    setErrors({});
    setFailed("");
    // Only when it opens, not when `sent` changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request]);

  const set = (k: keyof typeof form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: false }));
  };

  const text = [
    "Hi AfriConnect, I'd like to chat about a project.",
    "",
    `Name: ${form.name.trim()}`,
    form.businessName.trim() ? `Business: ${form.businessName.trim()}` : null,
    form.service ? `Service: ${form.service}` : null,
    `Email: ${form.email.trim()}`,
    form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
    "",
    form.message.trim(),
  ]
    .filter((line) => line !== null)
    .join("\n");
  const whatsappHref = `https://wa.me/${CONTACT.phone.replace(/[^\d]/g, "")}?text=${encodeURIComponent(text)}`;

  const valid = () => {
    const next: Record<string, boolean> = {};
    if (!form.name.trim()) next.name = true;
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = true;
    if (!form.message.trim()) next.message = true;
    setErrors(next);
    setFailed("");
    return Object.keys(next).length === 0;
  };

  const sendEmail = async () => {
    if (sending || !valid()) return;
    setSending(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, company, page: window.location.pathname }),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error);
      }
      setSent("email");
    } catch (error) {
      // A lost connection gives the browser's own wording, so use ours.
      const message = error instanceof TypeError ? "" : (error as Error).message;
      setFailed(message || "We couldn't send your message. Try again, or send it on WhatsApp.");
    } finally {
      setSending(false);
    }
  };

  const sendWhatsApp = () => {
    if (!valid()) return;
    window.open(whatsappHref, "_blank", "noopener");
    setSent("whatsapp");
  };

  if (sent) {
    return (
      <div
        role="status"
        className={`flex flex-col items-center justify-center text-center ${
          request ? "py-8" : "h-full rounded-2xl border border-[var(--line)] bg-paper-2 p-10"
        }`}
      >
        <div className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-lime">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1A1C1F"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h3 className="font-display text-[24px] font-bold tracking-[-0.6px] text-ink">
          {sent === "email" ? "Thanks" : "One last step"}, {form.name.trim().split(" ")[0]}
        </h3>
        {sent === "email" ? (
          <p className="mt-3 max-w-[360px] text-[15.5px] leading-relaxed text-muted">
            We&apos;ve got your message and we&apos;ll come back to you within one working day.
          </p>
        ) : (
          <>
            <p className="mt-3 max-w-[360px] text-[15.5px] leading-relaxed text-muted">
              Your message is ready in WhatsApp. Press send there and we&apos;ll come back to
              you within one working day.
            </p>
            <p className="mt-5 text-[14px] text-muted">
              Didn&apos;t open?{" "}
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-olive underline underline-offset-4">
                Open WhatsApp
              </a>
            </p>
          </>
        )}
        <button
          onClick={() => {
            setForm(EMPTY);
            setSent(null);
          }}
          className="mt-7 font-display text-[14.5px] font-semibold text-char underline-offset-4 hover:underline"
        >
          Start a new message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        sendEmail();
      }}
      noValidate
      className={
        request
          ? undefined
          : "relative overflow-hidden rounded-2xl border border-[var(--line)] bg-paper p-5 shadow-[0_16px_42px_rgba(52,55,59,.05)] sm:p-7 md:p-9"
      }
    >
      {!request && (
        <>
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-lime via-lime-2 to-brand" />
          <div className="-mx-5 -mt-5 mb-6 flex items-center border-b border-[var(--line)] bg-paper-2/70 px-5 py-5 sm:-mx-7 sm:-mt-7 sm:mb-7 sm:justify-between sm:px-7 sm:py-6 md:-mx-9 md:-mt-9 md:mb-8 md:px-9">
            <div className="flex items-center gap-3.5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-lime text-ink shadow-[0_8px_20px_rgba(163,217,85,.22)]">
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-5 w-5 fill-none stroke-current"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16v12H7l-3 3V4Z" />
                  <path d="M8 8h8M8 12h5" />
                </svg>
              </span>
              <div>
                <p className="font-display text-[17px] font-bold text-ink">
                  Your project details
                </p>
                <p className="mt-0.5 text-[12.5px] text-muted">
                  A few details are enough to get started.
                </p>
              </div>
            </div>
            <span className="hidden w-fit rounded-full border border-lime-2/20 bg-lime/15 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.8px] text-olive sm:inline-flex">
              * Required fields
            </span>
          </div>
        </>
      )}

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        <div className="sm:col-span-2">
          <label className={LABEL} htmlFor={`${id}-name`}>
            Your name *
          </label>
          <input
            id={`${id}-name`}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            className={`${FIELD} ${errors.name ? "border-red-400" : ""}`}
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="e.g. Lerato Dube"
          />
        </div>

        <div>
          <label className={LABEL} htmlFor={`${id}-email`}>
            Email *
          </label>
          <input
            id={`${id}-email`}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            type="email"
            className={`${FIELD} ${errors.email ? "border-red-400" : ""}`}
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label className={LABEL} htmlFor={`${id}-phone`}>
            Phone / WhatsApp
          </label>
          <input
            id={`${id}-phone`}
            autoComplete="tel"
            className={FIELD}
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            placeholder="082 000 0000"
          />
        </div>

        <div>
          <label className={LABEL} htmlFor={`${id}-service`}>
            What do you need?
          </label>
          <select
            id={`${id}-service`}
            className={FIELD}
            value={form.service}
            onChange={(e) => set("service", e.target.value)}
          >
            <option value="">Select a service…</option>
            {ENQUIRY_SERVICES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label className={LABEL} htmlFor={`${id}-businessName`}>
            Business name (if applicable)
          </label>
          <input
            id={`${id}-businessName`}
            autoComplete="organization"
            className={FIELD}
            value={form.businessName}
            onChange={(e) => set("businessName", e.target.value)}
            placeholder="e.g. Dube Trading"
          />
        </div>

        <div className="sm:col-span-2">
          <label className={LABEL} htmlFor={`${id}-message`}>
            Tell us about your project *
          </label>
          <textarea
            id={`${id}-message`}
            aria-invalid={Boolean(errors.message)}
            rows={5}
            className={`${FIELD} resize-none ${
              errors.message ? "border-red-400" : ""
            }`}
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
            placeholder="What do you need, and when do you need it?"
          />
        </div>
      </div>

      <input
        type="text"
        name="company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {Object.keys(errors).length > 0 && (
        <p role="alert" className="mt-4 text-[14px] text-red-600">
          Please fill in the highlighted fields.
        </p>
      )}

      {failed && (
        <p role="alert" className="mt-4 text-[14px] text-red-600">
          {failed}
        </p>
      )}

      <div className="mt-7 border-t border-[var(--line)] pt-6">
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center justify-center rounded-lg bg-char px-[26px] py-[15px] font-display text-[15px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(52,55,59,.25)] disabled:opacity-60"
          >
            {sending ? "Sending…" : "Send message"}
          </button>
          <button
            type="button"
            onClick={sendWhatsApp}
            className="inline-flex items-center justify-center rounded-lg border border-char/20 px-[26px] py-[15px] font-display text-[15px] font-semibold text-char transition-colors duration-200 hover:border-char"
          >
            Send on WhatsApp
          </button>
        </div>
        <p className="mt-4 text-[12.5px] leading-relaxed text-muted">
          Your details are only used to respond to your enquiry.
        </p>
      </div>
    </form>
  );
}
