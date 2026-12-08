
import {
  Search,
  MapPin,
  SlidersHorizontal,
  X,
} from "lucide-react";

export default function SearchFilters({
  query,
  setQuery,
  city,
  setCity,
  cities,
  onReset,
}) {
  return (
    <section className="-mt-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:-mt-10 sm:p-6">
      <div className="grid gap-4 md:grid-cols-[1fr_260px_auto]">

        {/* Search input */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Search jobs
          </label>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 transition focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
            <Search size={19} className="shrink-0 text-slate-400" />

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search job title, e.g. developer..."
              className="h-12 w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />

            {query && (
              <button
                onClick={() => setQuery("")}
                aria-label="Clear search"
              >
                <X size={17} className="text-slate-400" />
              </button>
            )}
          </div>
        </div>

        {/* City filter */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Filter by city
          </label>

          <div className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 px-4 focus-within:border-indigo-500">
            <MapPin size={18} className="shrink-0 text-slate-400" />

            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full bg-transparent text-sm text-slate-700 outline-none"
            >
              <option value="">All cities</option>

              {cities.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Reset button */}
        <div className="flex items-end">
          <button
            onClick={onReset}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 md:w-auto"
          >
            <SlidersHorizontal size={16} />
            Reset
          </button>
        </div>

      </div>
    </section>
  );
}
