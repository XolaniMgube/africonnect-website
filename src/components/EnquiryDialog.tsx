"use client";

import { useEffect, useRef, useState } from "react";
import type { ServiceId } from "@/lib/content";
import ContactForm, { type EnquiryRequest } from "./ContactForm";
import { ENQUIRY_EVENT } from "./EnquiryLink";

/** The enquiry pop-up. Rendered once, in the layout; opened by EnquiryLink. */
export default function EnquiryDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [request, setRequest] = useState<EnquiryRequest>({ id: 0 });

  useEffect(() => {
    const open = (event: Event) => {
      const service = (event as CustomEvent<ServiceId | undefined>).detail;
      setRequest((current) => ({ id: current.id + 1, service }));
      dialogRef.current?.showModal();
      // Keep the page behind still while the pop-up is open.
      document.documentElement.style.overflow = "hidden";
    };
    window.addEventListener(ENQUIRY_EVENT, open);
    return () => {
      window.removeEventListener(ENQUIRY_EVENT, open);
      document.documentElement.style.overflow = "";
    };
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="enquiry-title"
      onClose={() => {
        document.documentElement.style.overflow = "";
      }}
      onClick={(event) => {
        // Only a click on the backdrop lands on the dialog element itself.
        if (event.target === event.currentTarget) close();
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-paper p-0 text-ink backdrop:bg-black/60 sm:m-auto sm:h-fit sm:max-w-[660px] sm:rounded-[22px]"
    >
      <div className="flex h-full flex-col sm:max-h-[92dvh]">
        <div className="h-1 shrink-0 bg-gradient-to-r from-lime via-lime-2 to-brand" />
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[var(--line)] bg-paper-2/70 px-5 py-4 sm:px-8 sm:py-5">
          <div>
            <h2 id="enquiry-title" className="font-display text-[18px] font-bold tracking-[-.3px]">
              Tell us what you need
            </h2>
            <p className="mt-0.5 text-[13px] text-muted">A few details are enough to get started.</p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="-mr-2 grid h-11 w-11 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-char/5 hover:text-ink"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8 sm:py-7">
          <ContactForm request={request} />
        </div>
      </div>
    </dialog>
  );
}
