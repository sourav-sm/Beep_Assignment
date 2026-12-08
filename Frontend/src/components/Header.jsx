
import { Code2, BriefcaseBusiness } from "lucide-react";

export default function Header() {
  return (
    <>
      {/* Navigation */}
      <nav className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

          <a href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Code2 size={23} />
            </div>

            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              Job<span className="text-indigo-600">Finder</span>
            </span>
          </a>

          <span className="hidden text-sm font-medium text-slate-500 sm:block">
            Your next opportunity starts here.
          </span>

          <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
            Fresher jobs
          </span>
        </div>
      </nav>

      {/* Hero section */}
      <header className="bg-slate-950 px-4 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-4xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-2 text-xs font-semibold text-indigo-200">
            <BriefcaseBusiness size={14} />
            Opportunities for fresh graduates
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            Find your first
            <span className="block text-indigo-400">
              dream job.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            Discover fresher-friendly opportunities from companies
            looking for the next generation of talent.
          </p>

        </div>
      </header>
    </>
  );
}
