import { useEffect, useState } from "react";
import { SearchForm } from "./components/SearchForm";
import { FilterBar } from "./components/FilterBar";
import { JobList } from "./components/JobList";
import { SavedJobsView } from "./components/SavedJobsView";
import { JobDetails } from "./components/JobDetails";
import { RecentSearches } from "./components/RecentSearches";
import { useJobSearch } from "./hooks/useJobSearch";
import { getSavedJobs, getSearchHistory, saveJob, unsaveJob } from "./api/client";
import type {
  DatePosted,
  EmploymentType,
  Job,
  SavedJob,
  SearchFilters,
  SearchHistoryEntry,
} from "./types/job";

type Tab = "search" | "saved";

export default function App() {
  const { jobs, loading, loadingMore, error, hasSearched, hasMore, runSearch, loadMore } =
    useJobSearch();

  const [tab, setTab] = useState<Tab>("search");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [datePosted, setDatePosted] = useState<DatePosted>("all");
  const [employmentType, setEmploymentType] = useState<EmploymentType | "">("");
  const [baseQuery, setBaseQuery] = useState<Omit<
    SearchFilters,
    "datePosted" | "employmentType"
  > | null>(null);

  const [savedJobs, setSavedJobs] = useState<SavedJob[]>([]);
  const [savedLoading, setSavedLoading] = useState(true);
  const [history, setHistory] = useState<SearchHistoryEntry[]>([]);

  const savedIds = new Set(savedJobs.map((j) => j.jobId));

  async function refreshSaved() {
    setSavedLoading(true);
    try {
      const { jobs } = await getSavedJobs();
      setSavedJobs(jobs);
    } catch {
      // Non-fatal - saved jobs panel just stays empty/stale.
    } finally {
      setSavedLoading(false);
    }
  }

  async function refreshHistory() {
    try {
      const { history } = await getSearchHistory();
      setHistory(history);
    } catch {
      // Non-fatal.
    }
  }

  useEffect(() => {
    refreshSaved();
    refreshHistory();
  }, []);

  function handleSearch(query: Omit<SearchFilters, "datePosted" | "employmentType">) {
    setBaseQuery(query);
    runSearch({ ...query, datePosted, employmentType }).then(() => refreshHistory());
  }

  function handleDatePostedChange(value: DatePosted) {
    setDatePosted(value);
    if (baseQuery) runSearch({ ...baseQuery, datePosted: value, employmentType });
  }

  function handleEmploymentTypeChange(value: EmploymentType | "") {
    setEmploymentType(value);
    if (baseQuery) runSearch({ ...baseQuery, datePosted, employmentType: value });
  }

  function handleRecentSelect(entry: SearchHistoryEntry) {
    const query = {
      title: entry.title,
      location: entry.location ?? "",
      countryCode: entry.countryCode,
    };
    setBaseQuery(query);
    setDatePosted((entry.datePosted as DatePosted) ?? "all");
    setEmploymentType((entry.employmentType as EmploymentType) ?? "");
    runSearch({
      ...query,
      datePosted: (entry.datePosted as DatePosted) ?? "all",
      employmentType: (entry.employmentType as EmploymentType) ?? "",
    });
  }

  async function handleToggleSave(job: Job) {
    const isSaved = savedIds.has(job.jobId);
    // optimistic update
    setSavedJobs((prev) =>
      isSaved
        ? prev.filter((j) => j.jobId !== job.jobId)
        : [{ ...job, savedAt: new Date().toISOString() }, ...prev]
    );
    try {
      if (isSaved) {
        await unsaveJob(job.jobId);
      } else {
        await saveJob(job);
      }
    } catch {
      refreshSaved(); // resync on failure
    }
  }

  return (
    <div className="grain min-h-screen">
      <div className="mx-auto max-w-3xl px-4 py-10 md:py-14">
        <header className="mb-8 flex flex-col gap-1">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">Job Search</p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-paper md:text-4xl">
            Find your next role.
          </h1>
          <p className="text-sm text-muted">Powered by JSearch, saved to your own board.</p>
        </header>

        {!selectedJob && (
          <nav className="mb-6 flex gap-1 font-mono text-xs uppercase tracking-widest">
            <button
              type="button"
              onClick={() => setTab("search")}
              className={`rounded-full px-4 py-2 transition ${
                tab === "search" ? "bg-paper text-ink" : "text-muted hover:text-paper"
              }`}
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setTab("saved")}
              className={`rounded-full px-4 py-2 transition ${
                tab === "saved" ? "bg-paper text-ink" : "text-muted hover:text-paper"
              }`}
            >
              Saved {savedJobs.length > 0 && `(${savedJobs.length})`}
            </button>
          </nav>
        )}

        {selectedJob ? (
          <JobDetails
            job={selectedJob}
            isSaved={savedIds.has(selectedJob.jobId)}
            onToggleSave={handleToggleSave}
            onBack={() => setSelectedJob(null)}
          />
        ) : tab === "search" ? (
          <div className="flex flex-col gap-4">
            <SearchForm onSearch={handleSearch} loading={loading} />
            {history.length > 0 && (
              <RecentSearches history={history} onSelect={handleRecentSelect} />
            )}
            <FilterBar
              datePosted={datePosted}
              employmentType={employmentType}
              onDatePostedChange={handleDatePostedChange}
              onEmploymentTypeChange={handleEmploymentTypeChange}
            />
            <JobList
              jobs={jobs}
              loading={loading}
              loadingMore={loadingMore}
              error={error}
              hasSearched={hasSearched}
              hasMore={hasMore}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
              onViewDetails={setSelectedJob}
              onLoadMore={loadMore}
            />
          </div>
        ) : (
          <SavedJobsView
            jobs={savedJobs}
            loading={savedLoading}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onViewDetails={setSelectedJob}
          />
        )}
      </div>
    </div>
  );
}