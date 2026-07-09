import type { Job, SavedJob } from "../types/job";
import { JobCard } from "./JobCard";

interface Props {
  jobs: SavedJob[];
  loading: boolean;
  savedIds: Set<string>;
  onToggleSave: (job: Job) => void;
  onViewDetails: (job: Job) => void;
}

export function SavedJobsView({ jobs, loading, savedIds, onToggleSave, onViewDetails }: Props) {
  if (loading) {
    return (
      <div className="flex flex-col gap-3 py-4">
        {[0, 1].map((i) => (
          <div key={i} className="h-32 animate-pulse rounded-2xl border border-line bg-panel" />
        ))}
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line p-10 text-center">
        <p className="font-display text-lg text-paper">No starred jobs yet.</p>
        <p className="mt-1 text-sm text-muted">
          Star a job from your search results to keep it here.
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
    </div>
  );
}
