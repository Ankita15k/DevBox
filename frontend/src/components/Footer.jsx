import { Link } from "react-router-dom";
import { Github, Globe, MessageSquare, Share2, Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/70 py-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-14 items-center justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 shadow-xs ring-1 ring-slate-900/10 dark:bg-slate-900 dark:ring-white/15">
            <img
              src="/logo.png"
              alt="DevBox Logo"
              className="h-full w-full object-contain"
            />
          </span>
          <div>
            <p className="text-lg font-bold text-slate-900 dark:text-white">
              DevBox
            </p>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Build. Share. Grow.
            </p>
          </div>
        </div>

        {/* Links */}
        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
          <Link to="/" className="hover:text-slate-900 dark:hover:text-white">
            Home
          </Link>
          <Link to="/tools" className="hover:text-slate-900 dark:hover:text-white">
            Tools
          </Link>
          <Link to="/snippets" className="hover:text-slate-900 dark:hover:text-white">
            Snippets
          </Link>
          <Link to="/dashboard" className="hover:text-slate-900 dark:hover:text-white">
            Dashboard
          </Link>
          <Link to="/docs/contributing" className="hover:text-slate-900 dark:hover:text-white">
            Contributors
          </Link>
          <Link to="/admin" className="hover:text-slate-900 dark:hover:text-white">
            Admin
          </Link>
          <a
            href="https://github.com/Ankita15k/DevBox/blob/main/LICENSE"
            target="_blank"
            rel="noreferrer"
            className="hover:text-slate-900 dark:hover:text-white"
          >
            License
          </a>
        </nav>

        {/* Social & Copyright */}
        <div className="flex flex-col items-center gap-2 md:items-end">
          <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
            <a
              href="https://github.com/Ankita15k/DevBox"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hover:text-slate-900 dark:hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="#tools"
              aria-label="Tools"
              className="hover:text-slate-900 dark:hover:text-white"
            >
              <Terminal className="h-4 w-4" />
            </a>
            <a
              href="#why-devbox"
              aria-label="Community"
              className="hover:text-slate-900 dark:hover:text-white"
            >
              <MessageSquare className="h-4 w-4" />
            </a>
            <a
              href="#top"
              aria-label="Website"
              className="hover:text-slate-900 dark:hover:text-white"
            >
              <Globe className="h-4 w-4" />
            </a>
            <a
              href="#cta"
              aria-label="Share"
              className="hover:text-slate-900 dark:hover:text-white"
            >
              <Share2 className="h-4 w-4" />
            </a>
          </div>
          <p className="text-xs text-slate-400">
            © 2026 DevBox. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
