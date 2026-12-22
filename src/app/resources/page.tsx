import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import CTA from "@/components/CTA";
import NewsletterForm from "@/components/NewsletterForm";
import ResourceList from "@/components/ResourceList";
import Reveal from "@/components/Reveal";
import ShareButton from "@/components/ShareButton";
import { fmtDate } from "@/lib/format";
import { byDate, getArticles } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Blog — AfriConnect",
  description:
    "Insights and practical advice for South African businesses, from the AfriConnect community.",
};

export default async function ResourcesPage() {
  const articles = await getArticles();
  // The first article in Connect Admin order is featured; it also stays in the list below.
  const featured = articles[0];
  // The list below is newest first, numbered by publish date.
  const newestFirst = byDate(articles);

  return (
    <main>
      <section className="relative overflow-hidden bg-char-2 pb-0 pt-24 text-white">
        <div className="dot-tex-light pointer-events-none absolute inset-0 opacity-40" />
        <div className="pointer-events-none absolute -right-24 -top-32 h-[620px] w-[620px] rounded-full bg-brand/15 blur-[135px]" />
        <div className="pointer-events-none absolute -bottom-44 -left-28 h-[520px] w-[520px] rounded-full bg-lime/10 blur-[125px]" />

        <div className="relative z-[2] mx-auto grid min-h-[700px] max-w-site items-center gap-16 px-[30px] py-[86px] lg:grid-cols-[.9fr_1.1fr] lg:py-[105px]">
          <Reveal>
            <span className="mb-6 inline-flex items-center gap-2.5 font-display text-[12.5px] font-semibold uppercase tracking-[1.5px] text-lime">
              <span className="flex gap-[3px]" aria-hidden>
                <i className="h-[5px] w-[5px] rounded-full bg-lime" />
                <i className="h-[5px] w-[5px] rounded-full bg-lime" />
                <i className="h-[5px] w-[5px] rounded-full bg-lime" />
              </span>
              Ideas · Guides · Perspective
            </span>
            <h1 className="max-w-[650px] font-display text-[clamp(44px,6vw,70px)] font-extrabold leading-[.98] tracking-[-2.5px] text-white">
              The AfriConnect <span className="text-lime">blog.</span>
            </h1>
            <p className="mt-7 max-w-[580px] text-[clamp(17px,1.8vw,19px)] leading-relaxed text-white/65">
              Insights and practical advice for South African businesses, from
              the AfriConnect community.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="#articles"
                className="group inline-flex items-center gap-2.5 rounded-lg bg-lime px-[28px] py-[15px] font-display text-[15px] font-semibold text-ink transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(163,217,85,.28)]"
              >
                Browse articles
                <Arrow stroke="#1A1C1F" className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          {featured && (
            <Reveal className="lg:pl-4">
              <div className="relative">
                <Link
                  href={`/resources/${featured.slug}`}
                  className="group block overflow-hidden rounded-[24px] border border-white/15 bg-[#181b1e]/90 shadow-[0_35px_90px_rgba(0,0,0,.38)]"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    {featured.image && featured.imageAlt && (
                      <Image
                        src={featured.image}
                        alt={featured.imageAlt}
                        fill
                        priority
                        sizes="(min-width: 1024px) 48vw, 100vw"
                        className="object-cover object-[center_38%] transition-transform duration-700 group-hover:scale-[1.025]"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/5" />
                    <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-char/70 px-3.5 py-2 font-display text-[10px] font-semibold uppercase tracking-[.9px] text-lime backdrop-blur-md">
                      Featured article
                    </span>
                  </div>
                  <div className="p-7 md:p-8">
                    <div className="flex flex-wrap items-center gap-2 text-[11.5px] text-white/40">
                      <span>{featured.category}</span>
                      <span>·</span>
                      <span>{fmtDate(featured.date)}</span>
                      <span>·</span>
                      <span>{featured.readTime}</span>
                    </div>
                    <h2 className="mt-4 max-w-[580px] font-display text-[clamp(22px,2.6vw,31px)] font-bold leading-[1.12] tracking-[-.8px] text-white">
                      {featured.title}
                    </h2>
                    <p className="mt-3 line-clamp-2 text-[14px] leading-relaxed text-white/55">
                      {featured.excerpt}
                    </p>
                    <div className="mt-6 flex items-center justify-between gap-5 border-t border-white/10 pt-5">
                      <div>
                        <p className="font-display text-[11px] font-semibold text-lime">
                          {featured.author}
                        </p>
                        <p className="mt-0.5 text-[10.5px] text-white/35">
                          {featured.authorTitle}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-2 font-display text-[12.5px] font-semibold text-white">
                        Read article
                        <Arrow stroke="#fff" className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
                <ShareButton
                  slug={featured.slug}
                  title={featured.title}
                  className="absolute right-4 top-4 z-[2] grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-char/70 text-white backdrop-blur-md transition-colors duration-200 hover:bg-lime hover:text-ink"
                />
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section id="articles" className="relative scroll-mt-12 overflow-hidden bg-paper-2 pb-[90px] pt-16 md:pb-[110px] md:pt-20">
        <div className="dot-tex pointer-events-none absolute inset-0 opacity-25" />
        <div className="relative z-[2] mx-auto max-w-site px-[30px]">
          <h2 className="mb-7 font-display text-[24px] font-bold tracking-[-.6px] text-ink md:mb-9 md:text-[28px]">
            All articles
          </h2>
          {articles.length > 0 ? (
            <ResourceList articles={newestFirst} />
          ) : (
            <p className="text-[16px] text-muted">Articles are on the way.</p>
          )}
        </div>
      </section>

      <section className="relative overflow-hidden bg-char-2 py-[105px] text-white md:py-[120px]">
        <div className="dot-tex-light pointer-events-none absolute inset-0 opacity-35" />
        <div className="relative z-[2] mx-auto max-w-site px-[30px]">
          <Reveal className="mb-12 grid gap-7 lg:grid-cols-[1fr_.72fr] lg:items-end">
            <div>
              <span className="mb-[18px] inline-flex items-center gap-2.5 font-display text-[12.5px] font-semibold uppercase tracking-[1.5px] text-lime">
                <i className="h-1.5 w-1.5 rounded-full bg-lime" />
                Our writers
              </span>
              <h2 className="font-display text-[clamp(34px,4.5vw,52px)] font-extrabold leading-[1.02] tracking-[-1.7px] text-white">
                Written by business leaders.
              </h2>
            </div>
            <p className="max-w-[480px] text-[16px] leading-relaxed text-white/50 lg:justify-self-end">
              Articles from the AfriConnect team and other business leaders, on
              what they have learned building and running a business.
            </p>
          </Reveal>

          <Reveal>
            <div className="grid gap-7 rounded-[22px] border border-white/10 bg-char p-7 md:p-9 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <h3 className="font-display text-[25px] font-bold tracking-[-.7px] text-white">
                  One useful idea in your inbox, now and then.
                </h3>
                <p className="mt-2 max-w-[600px] text-[14px] text-white/45">
                  No daily noise—just the occasional guide worth opening.
                </p>
              </div>
              <NewsletterForm />
            </div>
          </Reveal>
        </div>
      </section>

      <CTA />
    </main>
  );
}
