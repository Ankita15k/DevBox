import { useEffect, useRef } from "react";
import { ChevronDown, Moon, Search, Sun } from "lucide-react";

export function Navbar({
  searchQuery,
  onSearchChange,
  isDark,
  onToggleTheme,
  apiConnected,
}) {
  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a href="#top" className="flex items-center gap-2.5 shrink-0">
          <span className="inline-flex h-10 w-14 items-center justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 shadow-sm ring-1 ring-slate-900/10 dark:bg-slate-900 dark:ring-white/15">
            <img
              src="/logo.png"
              alt="DevBox Logo"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            DevBox
          </span>
        </a>

        {/* Primary Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a
            href="#top"
            className="relative py-1 font-semibold text-indigo-600 dark:text-indigo-400 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-indigo-600 dark:after:bg-indigo-400"
          >
            Home
          </a>
          <a
            href="#tools"
            className="inline-flex items-center gap-1 transition-colors hover:text-slate-900 dark:hover:text-white"
          >
            Tools
            <ChevronDown className="h-3.5 w-3.5 opacity-70" />
          </a>
          <a
            href="#tools"
            className="transition-colors hover:text-slate-900 dark:hover:text-white"
          >
            Snippets
          </a>
          <a
            href="#why-devbox"
            className="transition-colors hover:text-slate-900 dark:hover:text-white"
          >
            Community
          </a>
          <a
            href="#cta"
            className="transition-colors hover:text-slate-900 dark:hover:text-white"
          >
            About
          </a>
        </nav>

        {/* Search + Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="relative hidden sm:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search tools... (Ctrl + K)"
              aria-label="Search tools"
              className="w-56 lg:w-64 rounded-full border border-slate-200 bg-slate-100/80 py-2 pl-9 pr-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:focus:bg-slate-900"
            />
          </div>

          <span
            title={apiConnected ? "Backend API connected" : "Using local tool registry"}
            className={`hidden xl:inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
              apiConnected
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                apiConnected ? "bg-emerald-500" : "bg-slate-400"
              }`}
            />
            {apiConnected ? "API Live" : "Offline"}
          </span>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#tools"
            className="hidden sm:inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Login
          </a>

          <a
            href="#tools"
            className="inline-flex items-center rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2 text-sm font-semibold text-white shadow-sm shadow-indigo-500/25 transition-all hover:from-indigo-500 hover:to-violet-500"
          >
            Get Started
          </a>
        </div>
      </div>
    </header>
  );
}
