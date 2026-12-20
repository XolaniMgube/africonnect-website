"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_URL } from "@/lib/content";

const NETWORKS = [
  {
    name: "WhatsApp",
    color: "bg-[#25D366]",
    href: (title: string, url: string) =>
      `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
    path: "M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.519 5.26l-.999 3.648 3.97-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z",
  },
  {
    name: "Facebook",
    color: "bg-[#1877F2]",
    href: (_title: string, url: string) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    path: "M14 8.5V7c0-.8.5-1 1-1h2.5V2.2A22 22 0 0 0 14.3 2C11 2 8.8 4 8.8 7.6v.9H5.5V13h3.3v9H14v-9h3.5l.7-4.5H14Z",
  },
  {
    name: "LinkedIn",
    color: "bg-[#0A66C2]",
    href: (_title: string, url: string) =>
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    path: "M3 8.8h4V21H3V8.8ZM5 3a2.2 2.2 0 1 1 0 4.4A2.2 2.2 0 0 1 5 3Zm4.5 5.8h3.8v1.7c.6-1 1.9-2 3.8-2 3.9 0 4.7 2.5 4.7 5.8V21h-4v-5.9c0-1.5 0-3.3-2-3.3s-2.3 1.6-2.3 3.2v6h-4V8.8Z",
  },
  {
    name: "X",
    color: "bg-black",
    href: (title: string, url: string) =>
      `https://x.com/intent/post?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    path: "M17.7 3h3.1l-6.8 7.7L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.2-8.3L2 3h6.4l4.4 5.9L17.7 3Zm-1.1 16.2h1.7L7.5 4.7H5.7l10.9 14.5Z",
  },
];

/** Opens a share panel for one article. `className` styles the button itself. */
export default function ShareButton({
  slug,
  title,
  label,
  className,
}: {
  slug: string;
  title: string;
  /** Text next to the icon. Without it the button is icon only. */
  label?: string;
  className: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Always the live address, so links shared from localhost work too.
  const url = `${SITE_URL}/resources/${slug}`;
  const [canShare, setCanShare] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  const open = () => {
    setCanShare(typeof navigator.share === "function");
    setCopied(false);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Clipboard access is blocked: let the visitor copy it by hand.
      window.prompt("Copy this link:", url);
    }
  };

  // Rejects when the visitor closes the phone's share menu, which is fine.
  const more = () => navigator.share({ title, url }).then(close, () => {});

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-label={label ? undefined : `Share “${title}”`}
        title={label ? undefined : "Share"}
        className={className}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-[17px] w-[17px] shrink-0 fill-none stroke-current"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
        </svg>
        {label}
      </button>

      {/* Bottom sheet on phones, centred panel on larger screens. */}
      <dialog
        ref={dialogRef}
        aria-label="Share this article"
        onClick={(e) => {
          // Only a click on the backdrop lands on the dialog element itself.
          if (e.target === e.currentTarget) close();
        }}
        className="mx-auto mb-0 mt-auto w-full max-w-none rounded-t-[24px] bg-white p-0 text-left text-ink backdrop:bg-black/60 sm:my-auto sm:max-w-[420px] sm:rounded-[24px]"
      >
        <div className="p-6 sm:p-7">
          <div className="flex items-start justify-between gap-5">
            <div className="min-w-0">
              <p className="font-display text-[18px] font-bold tracking-[-.4px]">Share this article</p>
              <p className="mt-1 truncate text-[14px] text-muted">{title}</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="-mr-2 -mt-2 grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-paper-2 hover:text-ink"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div className="mt-6 grid grid-cols-4 gap-2">
            {NETWORKS.map((network) => (
              <a
                key={network.name}
                href={network.href(title, url)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="group/net flex flex-col items-center gap-2 text-[12.5px] text-char"
              >
                <span className={`grid h-[52px] w-[52px] place-items-center rounded-full text-white transition-transform duration-200 group-hover/net:-translate-y-0.5 ${network.color}`}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 fill-current">
                    <path d={network.path} />
                  </svg>
                </span>
                {network.name}
              </a>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-2 rounded-xl border border-char/15 bg-paper-2 p-1.5 pl-4">
            <span className="min-w-0 flex-1 truncate text-[13px] text-muted">{url}</span>
            <button
              type="button"
              onClick={copy}
              className="h-10 shrink-0 rounded-lg bg-lime px-4 font-display text-[13px] font-semibold text-ink"
            >
              <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
            </button>
          </div>

          {canShare && (
            <button
              type="button"
              onClick={more}
              className="mt-3 h-11 w-full rounded-xl border border-char/15 font-display text-[13.5px] font-semibold text-char transition-colors hover:bg-paper-2"
            >
              More options
            </button>
          )}
        </div>
      </dialog>
    </>
  );
}
