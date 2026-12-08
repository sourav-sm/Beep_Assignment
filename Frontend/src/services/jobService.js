
const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

// Fetch all fresher jobs to populate the city dropdown.
export async function fetchCities() {
  const response = await fetch(`${API_URL}/jobs`);

  if (!response.ok) {
    throw new Error("Unable to load cities.");
  }

  const data = await response.json();

  return [
    ...new Set(data.jobs.map((job) => job.city).filter(Boolean)),
  ].sort((a, b) => a.localeCompare(b));
}

// Fetch jobs using optional city and search filters.
export async function fetchJobs({ city, query, signal }) {
  const params = new URLSearchParams({
    fresher_only: "true",
  });

  if (city) {
    params.set("city", city);
  }

  if (query?.trim()) {
    params.set("q", query.trim());
  }

  const response = await fetch(
    `${API_URL}/jobs?${params.toString()}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error("Could not fetch jobs. Please try again.");
  }

  const data = await response.json();

  return data.jobs || [];
}
