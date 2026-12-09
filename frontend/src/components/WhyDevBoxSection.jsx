import { ArrowRight, BarChart3, CheckCircle2, Lightbulb, Wrench } from "lucide-react";

const BENEFITS = [
  "Modular Architecture",
  "Personal Dashboard",
  "Secure Authentication",
  "Snippet Sharing",
  "Community Contributions",
  "Regular Updates",
];

export function WhyDevBoxSection() {
  return (
    <section
      id="why-devbox"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left Stylized Developer Illustration Card */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto max-w-md rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-violet-50 p-6 shadow-lg dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30">
            {/* Floating exact logo */}
            <div className="absolute -left-3 top-6 flex h-11 w-16 items-center justify-center overflow-hidden rounded-2xl bg-slate-950 p-2 shadow-lg ring-2 ring-white dark:bg-slate-900 dark:ring-slate-800">
              <img
                src="/logo.png"
                alt="DevBox Logo"
                className="h-full w-full object-contain"
              />
            </div>

            {/* Floating lightbulb */}
            <div className="absolute -right-3 top-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/25">
              <Lightbulb className="h-5 w-5" />
            </div>

            {/* Inner Workspace Card */}
            <div className="mt-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    DB
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      Modular Contributor
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      packages/tool-contracts
                    </p>
                  </div>
                </div>
                <BarChart3 className="h-5 w-5 text-indigo-500" />
              </div>

              <div className="mt-5 space-y-2.5 rounded-xl bg-slate-900 p-4 font-mono text-xs text-slate-300">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>tool-registry.js</span>
                  <span className="text-emerald-400">● Active</span>
                </div>
                <p>
                  <span className="text-violet-400">export const</span> tools = [
                  <span className="text-sky-400">"json"</span>,{" "}
                  <span className="text-sky-400">"regex"</span>,{" "}
                  <span className="text-sky-400">"jwt"</span>];
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Text & Checklist */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50/70 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/50 dark:text-indigo-300">
            <Wrench className="h-3.5 w-3.5" />
            Why Choose DevBox?
          </div>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Built for Developers,
            <br />
            by Developers
          </h2>

          <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
            A modular, extensible platform designed to grow with your needs and
            your community.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {BENEFITS.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-2.5 text-sm sm:text-base font-medium text-slate-700 dark:text-slate-200"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          <div className="mt-7">
            <a
              href="https://github.com/Ankita15k/DevBox"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:from-indigo-500 hover:to-violet-500"
            >
              Join the Community
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
