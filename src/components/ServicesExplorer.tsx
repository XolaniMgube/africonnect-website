"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SERVICE_GROUPS } from "@/lib/content";
import { SERVICE_THEME, unbroken } from "@/lib/serviceTheme";
import Arrow from "./Arrow";
import EnquiryLink from "./EnquiryLink";
import ServiceIcon from "./ServiceIcon";
import ServiceItems from "./ServiceItems";

/**
 * Large screens: every service stacked, next to a menu that sticks under the
 * nav bar and highlights the one being read.
 * Phones and tablets: a short card per service that opens its own page.
 */
export default function ServicesExplorer() {
  const [current, setCurrent] = useState<string>(SERVICE_GROUPS[0].id);

  useEffect(() => {
    // The service crossing a line about a third of the way down is the current one.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -65% 0px" },
    );
    SERVICE_GROUPS.forEach((group) => {
      const section = document.getElementById(group.id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  const goTo = (event: React.MouseEvent, id: string) => {
    event.preventDefault();
    window.history.replaceState(null, "", `#${id}`);
    document.getElementById(id)?.scrollIntoView();
  };

  return (
    <div className="lg:grid lg:grid-cols-[340px_1fr] lg:gap-6">
      <nav
        aria-label="Our services"
        className="sticky top-20 hidden self-start rounded-[22px] border border-char/10 bg-white/65 p-2 shadow-[0_14px_38px_rgba(52,55,59,.07)] lg:block"
      >
        <p className="px-2.5 pb-2 pt-1.5 font-display text-[11px] font-bold uppercase tracking-[1px] text-char/65">
          Our services
        </p>
        <ul className="grid gap-2">
          {SERVICE_GROUPS.map((group) => {
            const theme = SERVICE_THEME[group.accent];
            const isCurrent = current === group.id;
            return (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  onClick={(event) => goTo(event, group.id)}
                  aria-current={isCurrent ? "true" : undefined}
                  className={`flex items-center gap-3 rounded-[15px] border p-3.5 outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 ${
                    isCurrent
                      ? "border-char bg-char text-white shadow-[0_12px_28px_rgba(26,28,31,.16)]"
                      : "border-char/10 bg-white text-ink hover:border-char/30 hover:bg-paper"
                  }`}
                >
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-[11px] ${theme.icon}`}>
                    <ServiceIcon id={group.id} size={19} />
                  </span>
                  <span className="min-w-0">
                    <span className={`block font-display text-[9px] font-bold ${isCurrent ? "text-white/40" : theme.number}`}>
                      {group.num}
                    </span>
                    <span className="mt-0.5 block font-display text-[14px] font-bold tracking-[-.2px]">
                      {group.name}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-8">
        {SERVICE_GROUPS.map((group) => {
          const theme = SERVICE_THEME[group.accent];
          return (
            <section key={group.id} id={group.id} aria-label={group.name} className="scroll-mt-20">
              {/* Phones and tablets */}
              <Link
                href={`/services/${group.id}`}
                className="flex h-full items-start gap-4 rounded-[20px] border border-char/10 bg-white p-5 shadow-[0_12px_32px_rgba(52,55,59,.06)] transition-transform duration-200 active:scale-[.985] lg:hidden"
              >
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${theme.icon}`}>
                  <ServiceIcon id={group.id} size={22} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-3 font-display text-[18px] font-bold tracking-[-.4px] text-ink">
                    {group.name}
                    <Arrow className="shrink-0" />
                  </span>
                  <span className="mt-1.5 block text-[14px] leading-relaxed text-muted">
                    {group.tagline}
                  </span>
                  <span className={`mt-3 block font-display text-[12px] font-semibold ${theme.number}`}>
                    See all {group.items.length} services
                  </span>
                </span>
              </Link>

              {/* Large screens */}
              <div className="hidden overflow-hidden rounded-[24px] border border-char/10 bg-white shadow-[0_20px_55px_rgba(52,55,59,.08)] lg:block">
                <div className={`relative p-10 ${theme.soft}`}>
                  <div className="dot-tex pointer-events-none absolute inset-0 opacity-25" />
                  <div className="relative z-[2] flex items-start justify-between gap-7">
                    <div className="max-w-[610px]">
                      <span className={`grid h-12 w-12 place-items-center rounded-xl ${theme.icon}`}>
                        <ServiceIcon id={group.id} size={23} />
                      </span>
                      <h3 className="mt-6 font-display text-[clamp(28px,3.2vw,40px)] font-extrabold leading-[1.04] tracking-[-1.25px] text-ink">
                        {unbroken(group.name)}
                      </h3>
                      <p className="mt-4 max-w-[520px] text-[16px] leading-relaxed text-char/70">
                        {group.tagline}
                      </p>
                    </div>
                    <EnquiryLink
                      service={group.id}
                      className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-char px-5 py-3 font-display text-[13px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-ink"
                    >
                      Discuss this service
                      <Arrow stroke="#fff" className="transition-transform group-hover:translate-x-1" />
                    </EnquiryLink>
                  </div>
                </div>
                <ServiceItems group={group} />
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
