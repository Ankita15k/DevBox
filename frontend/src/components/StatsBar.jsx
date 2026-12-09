import { Rocket, ShieldCheck, Star, Users, Zap } from "lucide-react";

const STATS = [
  {
    icon: Rocket,
    iconBg: "text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 dark:text-indigo-400",
    title: "50+",
    subtitle: "Developer Tools",
  },
  {
    icon: Users,
    iconBg: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400",
    title: "100K+",
    subtitle: "Active Developers",
  },
  {
    icon: Star,
    iconBg: "text-amber-500 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-400",
    title: "4.8/5",
    subtitle: "Community Rating",
  },
  {
    icon: Zap,
    iconBg: "text-sky-600 bg-sky-50 dark:bg-sky-950/60 dark:text-sky-400",
    title: "Open Source",
    subtitle: "Community Driven",
  },
  {
    icon: ShieldCheck,
    iconBg: "text-violet-600 bg-violet-50 dark:bg-violet-950/60 dark:text-violet-400",
    title: "Secure & Reliable",
    subtitle: "Your Data, Our Priority",
  },
];

export function StatsBar() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-4 rounded-2xl border border-indigo-100/80 bg-indigo-50/50 p-5 shadow-xs sm:grid-cols-3 lg:grid-cols-5 dark:border-slate-800 dark:bg-slate-900/70">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="flex flex-col items-center justify-center rounded-xl px-3 py-2 text-center"
            >
              <span
                className={`mb-2 inline-flex h-10 w-10 items-center justify-center rounded-xl ${stat.iconBg}`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-lg font-bold text-slate-900 dark:text-white">
                {stat.title}
              </span>
              <span className="mt-0.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                {stat.subtitle}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
