import { lazy, Suspense, useEffect, useState } from "react";
import {
  Linkedin,
  Mail,
  Globe,
  Youtube,
  X,
  Zap,
} from "lucide-react";
import {
  MagneticLink,
  DeferredImage,
  Reveal,
  Section,
  SectionHeading,
  Tilt,
} from "./primitives";
import {
  gallery,
  speakers,
  workshops,
} from "./data";

const GalleryModal = lazy(() => import("./gallery-modal"));

/* --------------------- SECTION 04 — HIGHLIGHTS ------------------------ */
export function Highlights() {
  const [active, setActive] = useState<number | null>(null);
  const [modalRequested, setModalRequested] = useState(false);

  useEffect(() => {
    if (active === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [active]);

  const spans = [
    "md:col-span-2 md:row-span-2",
    "md:col-span-1",
    "md:col-span-1",
    "md:col-span-1 md:row-span-2",
    "md:col-span-1",
    "md:col-span-1",
  ];

  return (
    <Section id="highlights" className="border-t border-border/60">
      <SectionHeading
        index=""
        eyebrow=""
        title="Moments from the gathering."
        description="A look at the last edition, featuring keynotes, conversations, and the research moments that defined the room."
      />

      <div className="mt-16 grid auto-rows-[220px] grid-cols-1 gap-3 md:grid-cols-3 lg:auto-rows-[260px] lg:grid-cols-4">
        {gallery.map((g, i) => (
          <Reveal
            key={g.title}
            delay={(i % 4) * 0.07}
            className={spans[i] ?? ""}
          >
            <button
              type="button"
              onClick={() => {
                setActive(i);
                setModalRequested(true);
              }}
              aria-label={`Open ${g.title} fullscreen`}
              className="group relative h-full w-full overflow-hidden rounded-sm border border-border text-left"
            >
              <DeferredImage
                src={g.src}
                alt={`${g.title}, ${g.location} ${g.year}`}
                width={1400}
                height={1000}
                className="h-full w-full object-cover brightness-[0.75] drop-shadow-none transition-[transform,filter] duration-[1300ms] ease-[var(--ease-luxe)] group-hover:scale-[1.09] group-hover:brightness-100"
              />

              <span className="absolute inset-0 border border-primary/0 transition-colors duration-700 group-hover:border-primary/40" />
            </button>
          </Reveal>
        ))}
      </div>

      {modalRequested ? (
        <Suspense fallback={null}>
          <GalleryModal active={active} onClose={() => setActive(null)} />
        </Suspense>
      ) : null}
    </Section>
  );
}

/* ---------------------- SECTION 05 — SPEAKERS ------------------------- */
const accentRing = {
  primary:
    "group-hover:border-primary/60 group-hover:shadow-[var(--glow-primary)]",
  accent:
    "group-hover:border-accent/60 group-hover:shadow-[var(--glow-accent)]",
  violet:
    "group-hover:border-violet/60 group-hover:shadow-[var(--glow-violet)]",
};

export function Speakers() {
  return (
    <Section id="speakers">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <Reveal delay={0.2}>
          <SectionHeading
            index=""
            eyebrow=""
            title="Featured Speakers"
            description="Leading voices in digital forensics and cyber investigations."
          />
        </Reveal>
      </div>

      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {speakers.map((s, i) => (
          <Reveal key={s.name} delay={i * 0.08}>
            <Tilt className="group h-full">
              <article
                className={`relative h-full overflow-hidden rounded-sm border border-border bg-surface/30 transition-[box-shadow,border-color] duration-700 ${accentRing[s.accent]}`}
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <img
                    src={s.img}
                    alt={`${s.name}, ${s.role}`}
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                    width={900}
                    height={1200}
                    className={`h-full w-full object-cover brightness-95 transition-[transform,filter] duration-[1400ms] ease-[var(--ease-luxe)] group-hover:scale-105 ${s.name === "Dr. Sakshi Sharma" ? "scale-[1.3] group-hover:scale-[1.35]" : s.name === "Lt. Col Santosh Khadsare" ? "object-[center_100%] scale-[1.56] group-hover:scale-[1.56]" : ""}`}
                  />

                  <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--background),transparent_55%)]" />

                  <div className="absolute inset-0 flex items-end bg-black/65 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100">
                    <div className="flex flex-wrap gap-2">
                      {s.socialLinks.map((link) => {
                        const Icon =
                          link.label === "LinkedIn"
                            ? Linkedin
                            : link.label === "X"
                              ? X
                              : link.label === "YouTube"
                                ? Youtube
                                : link.label === "Email"
                                  ? Mail
                                  : Globe;

                        return (
                          <a
                            key={link.label}
                            href={link.href}
                            target={
                              link.href.startsWith("mailto:")
                                ? undefined
                                : "_blank"
                            }
                            rel="noopener noreferrer"
                            aria-label={`${s.name} on ${link.label}`}
                            title={link.label}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white transition-colors hover:border-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                          >
                            <Icon aria-hidden="true" className="h-5 w-5" />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-display text-lg leading-tight font-medium tracking-tight">
                    {s.name}
                  </h3>

                  <p className="mt-1.5 text-[13px] text-muted-foreground">
                    {s.role}
                  </p>

                  <p className="mt-4 font-mono text-[10px] tracking-[0.18em] text-primary">
                    {s.topic.toUpperCase()}
                  </p>
                </div>
              </article>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------------------- SECTION 06 — WORKSHOPS ------------------------ */
export function Workshops() {
  return (
    <Section
      id="workshops"
      className="border-y border-border/60 bg-surface/20"
    >
      <div className="w-full overflow-visible">
        <SectionHeading
          index=""
          eyebrow=""
          title="Society Aims & Objectives"
          description="To promote digital forensics, cyber investigation, research, and practical capacity building across academia, industry, and public institutions."
        />
      </div>

      <div className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {workshops.map((w, i) => (
          <Reveal key={w.title} delay={(i % 3) * 0.08}>
            <article
              className="glass group relative flex h-full min-h-[270px] flex-col overflow-hidden rounded-sm p-6 transition-transform duration-700 ease-[var(--ease-luxe)] hover:-translate-y-2"
              style={{ lineHeight: 1.05 }}
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] tracking-[0.22em] text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="relative font-display text-[1.55rem] font-medium leading-[1.2] tracking-[-0.03em] text-foreground">
                {w.title}
              </h3>

              <p className="relative mt-3 text-[15px] leading-[1.7] text-foreground/75">
                {w.desc}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
