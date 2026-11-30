import { ArrowUpRight } from "lucide-react";
import { CinematicGallery } from "./gallery";

// Replace this placeholder with your registration portal URL when ready
const REGISTRATION_URL = "#register-link-placeholder";

export function IfipConferencePage() {
  const handleRegisterClick = () => {
    window.open(REGISTRATION_URL, "_blank", "noopener,noreferrer");
  };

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
      <div className="border-b border-border bg-muted/40">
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
      <header className="border-b border-border">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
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
          <div className="mt-10 border border-border bg-card p-6 sm:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-3xl border-l-2 border-foreground pl-5">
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
                  className="inline-flex items-center gap-2 bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
                >
                  Open Registration Portal
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <CinematicGallery showHeading={false} singleSlide />
      </main>

      {/* Persistent Bouncing Floating "Register Now" Button (Bottom Right) */}
      <div className="fixed right-6 bottom-6 z-50">
        <button
          type="button"
          onClick={handleRegisterClick}
          aria-label="Register Now for IFIP Working Group 11.9 Conference"
          className="animate-register-bounce group flex items-center gap-2.5 border border-foreground bg-foreground px-5 py-3 text-sm font-medium tracking-wide text-background shadow-lg transition-colors hover:bg-background hover:text-foreground focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          <span>Register Now</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </div>
  );
}
