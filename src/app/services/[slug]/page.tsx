import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Arrow from "@/components/Arrow";
import CTA from "@/components/CTA";
import EnquiryLink from "@/components/EnquiryLink";
import Reveal from "@/components/Reveal";
import ServiceIcon from "@/components/ServiceIcon";
import ServiceItems from "@/components/ServiceItems";
import { getProjects } from "@/lib/cms";
import { SERVICE_GROUPS } from "@/lib/content";
import { SERVICE_THEME, unbroken } from "@/lib/serviceTheme";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICE_GROUPS.map((group) => ({ slug: group.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const group = SERVICE_GROUPS.find((item) => item.id === slug);
  if (!group) return { title: "Services — AfriConnect" };
  return { title: `${group.name} — AfriConnect`, description: group.tagline };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const group = SERVICE_GROUPS.find((item) => item.id === slug);
  if (!group) notFound();

  const theme = SERVICE_THEME[group.accent];
  const work = (await getProjects())
    .filter((project) => project.service === group.id && project.image)
    .slice(0, 3);

  return (
    <main>
      <section className="relative overflow-hidden bg-char-2 pt-24 text-white">
        <div className="dot-tex-light pointer-events-none absolute inset-0 opacity-40" />
        <div className="pointer-events-none absolute -right-28 -top-36 h-[600px] w-[600px] rounded-full bg-lime/10 blur-[140px]" />

        <div className="relative z-[3] border-y border-white/10 bg-black/10">
          <nav aria-label="Breadcrumb" className="mx-auto flex h-14 max-w-site items-center gap-2.5 overflow-hidden px-[30px] font-display text-[11px] font-semibold">
            <Link href="/" className="shrink-0 text-white/35 transition-colors hover:text-lime">Home</Link>
            <span className="text-white/18">/</span>
            <Link href="/services" className="shrink-0 text-white/55 transition-colors hover:text-lime">Services</Link>
            <span className="text-white/18">/</span>
            <span className="truncate text-lime">{group.name}</span>
          </nav>
        </div>

        <div className="relative z-[2] mx-auto max-w-site px-[30px] py-12 md:py-20">
          <Reveal>
            <span className={`grid h-12 w-12 place-items-center rounded-xl ${theme.icon}`}>
              <ServiceIcon id={group.id} size={23} />
            </span>
            <h1 className="mt-6 max-w-[760px] font-display text-[clamp(36px,5.6vw,64px)] font-extrabold leading-[1] tracking-[-1.6px] md:tracking-[-2.2px]">
              {unbroken(group.name)}
            </h1>
            <p className="mt-5 max-w-[600px] text-[16px] leading-relaxed text-white/65 md:text-[18px]">
              {group.tagline}
            </p>
            <EnquiryLink
              service={group.id}
              className="group mt-8 inline-flex items-center gap-2.5 rounded-lg bg-lime px-[26px] py-[14px] font-display text-[15px] font-semibold text-ink transition-all hover:-translate-y-0.5"
            >
              Discuss this service
              <Arrow stroke="#1A1C1F" className="transition-transform group-hover:translate-x-1" />
            </EnquiryLink>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-paper-2 py-14 md:py-24">
        <div className="dot-tex pointer-events-none absolute inset-0 opacity-25" />
        <div className="relative z-[2] mx-auto max-w-site px-[30px]">
          <h2 className="mb-7 font-display text-[24px] font-bold tracking-[-.6px] text-ink md:mb-9 md:text-[28px]">
            What we offer
          </h2>
          <div className="overflow-hidden rounded-[22px] border border-char/10 bg-white shadow-[0_18px_48px_rgba(52,55,59,.06)]">
            <ServiceItems group={group} />
          </div>

          {work.length > 0 && (
            <div className="mt-14 md:mt-20">
              <div className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 md:mb-9">
                <h2 className="font-display text-[24px] font-bold tracking-[-.6px] text-ink md:text-[28px]">
                  Related work
                </h2>
                <Link
                  href={`/portfolio?service=${group.id}#selected-work`}
                  className="group inline-flex items-center gap-2 font-display text-[14px] font-semibold text-olive"
                >
                  See all
                  <Arrow className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {work.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/portfolio/${project.slug}`}
                    className="group overflow-hidden rounded-[20px] border border-char/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(52,55,59,.1)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-paper">
                      <Image
                        src={project.image!}
                        alt={project.imageAlt ?? project.name}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-[18px] font-bold tracking-[-.4px] text-ink">{project.name}</h3>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{project.blurb}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <nav aria-label="Other services" className="mt-14 border-t border-char/10 pt-8 md:mt-20">
            <p className="font-display text-[14px] font-semibold text-ink">Other services</p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {SERVICE_GROUPS.filter((item) => item.id !== group.id).map((item) => (
                <Link
                  key={item.id}
                  href={`/services/${item.id}`}
                  className="inline-flex items-center gap-2.5 rounded-full border border-char/10 bg-white py-2 pl-2 pr-4 font-display text-[13px] font-semibold text-char transition-colors hover:border-char/30"
                >
                  <span className={`grid h-8 w-8 place-items-center rounded-full ${SERVICE_THEME[item.accent].icon}`}>
                    <ServiceIcon id={item.id} size={15} />
                  </span>
                  {item.name}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </section>

      <CTA
        service={group.id}
        title="Tell us what you need."
        text="One clear quote across every division — no surprises."
        buttonLabel="Request a quote"
      />
    </main>
  );
}
