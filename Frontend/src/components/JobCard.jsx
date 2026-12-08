
import {
  MapPin,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

function formatDate(date) {
  if (!date) return "Date unavailable";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return date;

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function JobCard({ job }) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg sm:p-6">

      {/* Job information */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Building2 size={23} />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-base font-bold text-slate-900 sm:text-lg">
              {job.title}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {job.company}
            </p>
          </div>
        </div>

        <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          Fresher
        </span>
      </div>

      {/* Job details */}
      <div className="mt-5 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600">
          <MapPin size={14} />
          {job.city}
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600">
          <BriefcaseBusiness size={14} />
          {job.experience}
        </span>
      </div>

      {/* Posting date and application link */}
      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="flex items-center gap-1.5 text-xs text-slate-400">
          <CalendarDays size={14} />
          {formatDate(job.posted_on)}
        </span>

        <a
          href={job.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Apply now
          <ArrowUpRight size={15} />
        </a>
      </div>
    </article>
  );
}