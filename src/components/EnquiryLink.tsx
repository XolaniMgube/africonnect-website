"use client";

import Link from "next/link";
import type { ServiceId } from "@/lib/content";

export const ENQUIRY_EVENT = "enquiry:open";

/**
 * A call-to-action that opens the enquiry pop-up, with `service` already chosen
 * when given. It is still a link to the contact page, so it also works when
 * opened in a new tab or before the page has finished loading.
 */
export default function EnquiryLink({
  service,
  className,
  onOpen,
  children,
}: {
  service?: ServiceId;
  className?: string;
  onOpen?: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href="/contact#project-brief"
      aria-haspopup="dialog"
      className={className}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        onOpen?.();
        window.dispatchEvent(new CustomEvent(ENQUIRY_EVENT, { detail: service }));
      }}
    >
      {children}
    </Link>
  );
}
