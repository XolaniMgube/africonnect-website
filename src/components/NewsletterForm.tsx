"use client";

import { useState } from "react";

export default function NewsletterForm({ source = "" }: { source?: string }) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setState("sending");
    setError("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source, company }),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? "Something went wrong. Try again.");
      }
      setState("done");
    } catch (err) {
      setError((err as Error).message);
      setState("idle");
    }
  };

  if (state === "done") {
    return (
      <p className="font-display text-[16px] font-semibold text-lime">
        You&apos;re in — look out for our next article. 🎉
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="w-full max-w-[460px]" noValidate>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          placeholder="you@business.co.za"
          aria-label="Email address"
          aria-invalid={Boolean(error)}
          aria-describedby="newsletter-note"
          className={`flex-1 rounded-lg border bg-white/5 px-4 py-3.5 text-[15px] text-white outline-none transition-colors placeholder:text-white/40 focus:border-lime ${
            error ? "border-red-400" : "border-white/15"
          }`}
        />
        {/* Trap for bots: hidden from people and screen readers. */}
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
        <button
          type="submit"
          disabled={state === "sending"}
          className="rounded-lg bg-lime px-6 py-3.5 font-display text-[15px] font-semibold text-ink transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-60"
        >
          {state === "sending" ? "Subscribing…" : "Subscribe"}
        </button>
      </div>
      <p id="newsletter-note" className={`mt-3 text-[12.5px] ${error ? "text-red-300" : "text-white/45"}`} role={error ? "alert" : undefined}>
        {error || "New articles from AfriConnect by email. Unsubscribe any time."}
      </p>
    </form>
  );
}
