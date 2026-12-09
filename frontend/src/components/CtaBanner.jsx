import { ArrowRight, Rocket } from "lucide-react";

export function CtaBanner({ onGetStarted }) {
  return (
    <section id="cta" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-900 px-6 py-9 text-white shadow-xl sm:px-10 sm:py-11">
        {/* Glow accent */}
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-indigo-500/25 blur-3xl" />

        <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Ready to supercharge your development?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-indigo-100/80">
              Join DevBox today and be part of our growing developer community.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={onGetStarted}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition-colors hover:bg-indigo-50"
            >
              Get Started Free
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href="https://github.com/Ankita15k/DevBox/blob/main/docs/SRS.md"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Learn More
            </a>

            <div className="hidden sm:flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-indigo-500/30">
              <Rocket className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
