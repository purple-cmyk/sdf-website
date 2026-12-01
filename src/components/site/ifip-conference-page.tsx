import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, CalendarDays, FileText, MapPin } from "lucide-react";
import { CinematicGallery } from "./gallery";
import { partners, sponsors } from "./data";

const REGISTRATION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfA45dn9tMS1wuuB5uPdUz4sximoKE14CH5SmbZU8k7PCRxeQ/viewform";

export function IfipConferencePage() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <style>{`
        @keyframes subtleFloatBounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        .animate-register-bounce {
          animation: subtleFloatBounce 2.4s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
        }
        .animate-register-bounce:hover,
        .animate-register-bounce:focus-visible {
          animation-play-state: paused;
        }
      `}</style>

      {/* Top Institutional Reference Bar */}
      <div className="border-b border-border/60 bg-muted/40">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3 text-xs tracking-wider text-muted-foreground uppercase">
          <div className="flex items-center gap-2.5 font-mono">
            <span className="h-1.5 w-1.5 bg-foreground" />
            <span>IFIP Working Group 11.9 • Digital Forensics</span>
          </div>
          <a
            href="https://www.ifip.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 hover:underline"
          >
            ifip.org
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <header className="border-b border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm text-foreground transition-colors hover:border-primary/60 hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back home
          </Link>

          <p className="mt-8 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Conference Registration &amp; Delegate Information
          </p>

          <h1 className="mt-4 max-w-4xl text-3xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            IFIP Working Group 11.9 Conference on Digital Forensics
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            IFIP Working Group 11.9 on Digital Forensics is an active international community of
            scientists, engineers, and practitioners dedicated to advancing the state of the art of
            research and practice in the emerging field of digital forensics.
          </p>

          {/* Mission Block */}
          <div className="mt-10 rounded-2xl border border-border/70 bg-card/70 p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-3xl border-l-2 border-primary/30 pl-5">
                <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                  Mission Statement
                </span>
                <p className="mt-2 text-base leading-relaxed font-medium text-foreground sm:text-lg">
                  Digital forensics is the scientific study of the processes involved in acquiring,
                  preserving, examining, analyzing and presenting all forms of electronic evidence.
                </p>
              </div>
              <div className="shrink-0">
                <a
                  href={REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
                >
                  Open Registration Portal
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section
        aria-label="Conference details"
        className="mx-auto grid max-w-6xl gap-3 px-6 py-6 sm:grid-cols-3 sm:gap-4 sm:py-8"
      >
        <div className="rounded-2xl border border-border/70 bg-card/60 p-6 shadow-sm transition-colors hover:border-border sm:p-8">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            <CalendarDays className="h-4 w-4" />
            Date
          </div>
          <p className="mt-3 text-lg font-medium text-foreground">7–8 Jan 2027</p>
        </div>
        <div className="rounded-2xl border border-border/70 bg-card/60 p-6 shadow-sm transition-colors hover:border-border sm:p-8">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            <MapPin className="h-4 w-4" />
            Venue
          </div>
          <p className="mt-3 text-lg font-medium text-foreground">Eros Hotel, Nehru Place</p>
        </div>
        <div className="rounded-2xl border border-border/70 bg-card/60 p-6 shadow-sm transition-colors hover:border-border sm:p-8">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            <FileText className="h-4 w-4" />
            Call for Papers
          </div>
          <p className="mt-3 text-lg font-medium text-foreground">Closed</p>
        </div>
      </section>

      {/* Main Content */}
      <main>
        <CinematicGallery showHeading={false} singleSlide />
      </main>

      <section
        id="partners"
        aria-labelledby="conference-partners"
        className="mx-auto max-w-6xl border-t border-border/60 px-6 py-16 md:py-20"
      >
        <h2
          id="conference-partners"
          className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          Conference Partners
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {partners.map((partner) => (
            <div
              key={partner}
              className="flex min-h-20 items-center justify-center rounded-2xl border border-border/70 bg-card/60 px-4 py-5 text-center text-sm font-medium tracking-wide text-foreground shadow-sm transition-colors hover:border-border hover:bg-muted/30 sm:text-base"
            >
              {partner}
            </div>
          ))}
        </div>
        <h3 className="mt-10 text-lg font-semibold tracking-tight text-foreground">
          Media Partners
        </h3>
        <div className="mt-5 flex flex-wrap gap-3">
          {["4N6 Magazine", "4N6 News"].map((mediaPartner) => (
            <div
              key={mediaPartner}
              className="inline-flex w-fit items-center justify-center whitespace-nowrap rounded-2xl border border-border/70 bg-card/60 px-4 py-3 text-center text-sm font-medium tracking-wide text-foreground shadow-sm transition-colors hover:border-border hover:bg-muted/30 sm:text-base"
            >
              {mediaPartner}
            </div>
          ))}
        </div>
      </section>

      <section
        id="sponsors"
        aria-labelledby="conference-sponsors"
        className="mx-auto max-w-6xl border-t border-border/60 px-6 py-16 md:py-20"
      >
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Conference Partners
        </p>
        <h2
          id="conference-sponsors"
          className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          Sponsors
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {sponsors.map((sponsor) => (
            <div
              key={sponsor}
              className="flex min-h-20 items-center justify-center rounded-2xl border border-border/70 bg-card/60 px-4 py-5 text-center text-sm font-medium tracking-wide text-foreground shadow-sm transition-colors hover:border-border hover:bg-muted/30 sm:text-base"
            >
              {sponsor}
            </div>
          ))}
        </div>
      </section>

      {/* Persistent Bouncing Floating "Register Now" Button (Bottom Right) */}
      <div className="fixed right-6 bottom-6 z-50">
        <a
          href={REGISTRATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Register Now for IFIP Working Group 11.9 Conference"
          className="animate-register-bounce group flex items-center gap-2.5 rounded-full border border-foreground bg-foreground px-5 py-3 text-sm font-medium tracking-wide text-background shadow-lg transition-colors hover:bg-background hover:text-foreground focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          <span>Register Now</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </div>
  );
}
