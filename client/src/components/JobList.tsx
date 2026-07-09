import type { Job } from "../types/job";
import { JobCard } from "./JobCard";

interface Props {
  jobs: Job[];
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  hasSearched: boolean;
  hasMore: boolean;
  savedIds: Set<string>;
  onToggleSave: (job: Job) => void;
  onViewDetails: (job: Job) => void;
  onLoadMore: () => void;
}

export function JobList({
  jobs,
  loading,
  loadingMore,
  error,
  hasSearched,
  hasMore,
  savedIds,
  onToggleSave,
  onViewDetails,
  onLoadMore,
}: Props) {
  if (loading) {
    return (
      <div className="flex flex-col gap-3 py-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-32 animate-pulse rounded-2xl border border-line bg-panel" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-900/40 bg-red-950/20 p-6 text-center text-sm text-red-300">
        {error}
      </div>
    );
  }

  if (hasSearched && jobs.length === 0) {
    return (
      <div className="rounded-2xl border border-line bg-panel p-10 text-center">
        <p className="font-display text-lg text-paper">No jobs matched that search.</p>
        <p className="mt-1 text-sm text-muted">Try a broader title or clearing a filter.</p>
      </div>
    );
  }

  if (!hasSearched) {
    return (
      <div className="rounded-2xl border border-dashed border-line p-10 text-center">
        <p className="font-display text-lg text-paper">Search for a role to get started.</p>
        <p className="mt-1 text-sm text-muted">
          Try something like “QA Automation Engineer” in “Colombo”.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {jobs.map((job) => (
        <JobCard
          key={job.jobId}
          job={job}
          isSaved={savedIds.has(job.jobId)}
          onToggleSave={onToggleSave}
          onViewDetails={onViewDetails}
        />
      ))}

      {hasMore && (
        <button
          type="button"
          onClick={onLoadMore}
          disabled={loadingMore}
          className="mx-auto mt-2 rounded-full border border-line px-6 py-2.5 font-mono text-xs uppercase tracking-widest text-muted transition hover:border-amber hover:text-amber disabled:opacity-50"
        >
          {loadingMore ? "Loading…" : "Load more"}
        </button>
      )}
    </div>
  );
}
