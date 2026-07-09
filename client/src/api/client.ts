import type { Job, SavedJob, SearchFilters, SearchHistoryEntry } from "../types/job";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed with status ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export async function searchJobs(
  filters: SearchFilters,
  cursor?: string | null
): Promise<{ jobs: Job[]; cursor: string | null }> {
  const params = new URLSearchParams({ title: filters.title });
  if (filters.location) params.set("location", filters.location);
  if (filters.countryCode) params.set("country", filters.countryCode);
  if (filters.datePosted && filters.datePosted !== "all") {
    params.set("datePosted", filters.datePosted);
  }
  if (filters.employmentType) params.set("employmentType", filters.employmentType);
  if (cursor) params.set("cursor", cursor);

  const res = await fetch(`${API_BASE}/api/jobs/search?${params.toString()}`);
  return handle(res);
}

export async function getSavedJobs(): Promise<{ jobs: SavedJob[] }> {
  const res = await fetch(`${API_BASE}/api/saved-jobs`);
  return handle(res);
}

export async function saveJob(job: Job): Promise<{ job: SavedJob }> {
  const res = await fetch(`${API_BASE}/api/saved-jobs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(job),
  });
  return handle(res);
}

export async function unsaveJob(jobId: string): Promise<void> {
  const res = await fetch(`${API_BASE}/api/saved-jobs/${encodeURIComponent(jobId)}`, {
    method: "DELETE",
  });
  return handle(res);
}

export async function getSearchHistory(): Promise<{ history: SearchHistoryEntry[] }> {
  const res = await fetch(`${API_BASE}/api/search-history`);
  return handle(res);
}
