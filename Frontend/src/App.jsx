
import { useEffect, useState } from "react";
import { LoaderCircle, Search } from "lucide-react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import JobCard from "./components/JobCard";
import SearchFilters from "./components/SearchFilters";

import { fetchCities, fetchJobs } from "./services/jobService";

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [cities, setCities] = useState([]);

  const [city, setCity] = useState("");
  const [query, setQuery] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load available cities when the application starts.
  useEffect(() => {
    async function loadCities() {
      try {
        const availableCities = await fetchCities();
        setCities(availableCities);
      } catch (err) {
        console.error("City loading error:", err);
      }
    }

    loadCities();
  }, []);

  // Fetch jobs whenever city or search query changes.
  useEffect(() => {
    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");

      try {
        const results = await fetchJobs({
          city,
          query,
          signal: controller.signal,
        });

        setJobs(results);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
          setJobs([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 300);

    // Cancel previous request and debounce timer.
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [city, query]);

  // Reset all active filters.
  function clearFilters() {
    setCity("");
    setQuery("");
  }

  return (
    <div className="min-h-screen bg-slate-50">

      <Header />

      <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">

        {/* Search and city filters */}
        <SearchFilters
          query={query}
          setQuery={setQuery}
          city={city}
          setCity={setCity}
          cities={cities}
          onReset={clearFilters}
        />

        {/* Job listing section */}
        <section className="mt-10">

          <div className="flex flex-wrap items-end justify-between gap-3">

            <div>
              <p className="text-sm font-semibold text-indigo-600">
                EXPLORE OPPORTUNITIES
              </p>

              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Latest fresher jobs
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Find the right opportunity to start your career.
              </p>
            </div>

            <span className="rounded-xl bg-indigo-50 px-4 py-2 text-sm font-bold text-indigo-700">
              {loading ? "Loading..." : `${jobs.length} jobs found`}
            </span>

          </div>

          {/* Loading state */}
          <div className="mt-7">

            {loading ? (
              <div className="flex min-h-60 flex-col items-center justify-center gap-3 text-slate-500">
                <LoaderCircle
                  size={32}
                  className="animate-spin text-indigo-600"
                />
                <p className="text-sm">
                  Finding opportunities for you...
                </p>
              </div>

            ) : error ? (

              /* Error state */
              <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
                <p className="font-semibold text-red-700">
                  {error}
                </p>

                <p className="mt-2 text-sm text-red-600">
                  Make sure the backend server is running.
                </p>
              </div>

            ) : jobs.length === 0 ? (

              /* Empty state */
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">

                <Search size={35} className="mx-auto text-slate-300" />

                <h3 className="mt-4 text-lg font-bold text-slate-800">
                  No jobs found
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Try another search term or select a different city.
                </p>

                <button
                  onClick={clearFilters}
                  className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  Clear filters
                </button>

              </div>

            ) : (

              /* Job cards */
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {jobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>

            )}

          </div>
        </section>
      </main>

      <Footer />

    </div>
  );
}
