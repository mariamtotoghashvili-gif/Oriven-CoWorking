import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Sparkles, Wifi } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-emerald-deep text-white">
      {/* Subtle Decorative Radial Glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-emerald-muted/30 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:py-28 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-emerald-rich/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            <span>Curated Biophilic Workspaces</span>
          </div>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.1] tracking-tight text-white sm:text-6xl">
            Where Deep Focus Meets{" "}
            <span className="italic text-gold">Botanical Luxury.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Step into sun-drenched conservatories, acoustic private suites, and brass-accented
            boardrooms designed to elevate your clearest thinking.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/spaces"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-emerald-deep shadow-gold transition hover:bg-gold-light"
            >
              <span>Explore Workspaces</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/memberships"
              className="inline-flex items-center gap-2 rounded-full border border-gold/45 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-gold hover:bg-white/5 hover:text-gold-light"
            >
              <span>View Memberships</span>
            </Link>
          </div>

          {/* Key Highlights */}
          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
            <div>
              <p className="font-display text-3xl font-bold text-gold">1 Gbps</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-white/70">
                <Wifi className="h-3.5 w-3.5 text-gold" /> Dedicated Fiber
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-gold">24 / 7</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-white/70">
                <ShieldCheck className="h-3.5 w-3.5 text-gold" /> Biometric Access
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-gold">4.95 ★</p>
              <p className="mt-1 text-xs text-white/70">Member Satisfaction</p>
            </div>
          </div>
        </div>

        {/* Right Architectural Image Card */}
        <div className="lg:col-span-5">
          <div className="relative rounded-2xl border border-gold/40 bg-emerald-rich p-3 shadow-luxury">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80"
              alt="Oriven Executive Biophilic Suite"
              className="h-[420px] w-full rounded-xl object-cover"
            />
            <div className="mt-3 flex items-center justify-between rounded-xl bg-emerald-deep/90 px-4 py-3">
              <div>
                <p className="text-xs uppercase tracking-widest text-gold">Featured Suite</p>
                <p className="font-display text-lg font-semibold text-white">
                  The Aurelia Executive Suite
                </p>
              </div>
              <Link
                to="/spaces"
                className="rounded-lg border border-gold/40 px-3 py-1.5 text-xs font-semibold text-gold transition hover:bg-gold hover:text-emerald-deep"
              >
                From $145/day
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}