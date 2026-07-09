import type { Job } from "../types/job";

interface Props {
  job: Job;
  isSaved: boolean;
  onToggleSave: (job: Job) => void;
  onViewDetails: (job: Job) => void;
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "Date unknown";
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return "Date unknown";
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export function JobCard({ job, isSaved, onToggleSave, onViewDetails }: Props) {
  return (
    <article className="group relative rounded-2xl border border-line bg-panel p-5 transition hover:border-amber/50">
      <div className="flex items-start justify-between gap-3">
        <button
          type="button"
          onClick={() => onViewDetails(job)}
          className="flex flex-1 items-start gap-3 text-left"
        >
          {job.companyLogo ? (
            <img
              src={job.companyLogo}
              alt=""
              className="h-11 w-11 shrink-0 rounded-lg border border-line bg-panel-raised object-contain p-1"
            />
          ) : (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-panel-raised font-display text-lg text-muted">
              {job.companyName.charAt(0)}
            </div>
          )}
          <div>
            <h3 className="font-display text-lg font-semibold leading-snug text-paper group-hover:text-amber-bright">
              {job.title}
            </h3>
            <p className="text-sm text-muted">{job.companyName}</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onToggleSave(job)}
          aria-label={isSaved ? "Unsave job" : "Save job"}
          className={`shrink-0 rounded-full border p-2 text-lg transition ${
            isSaved
              ? "border-amber bg-amber/10 text-amber"
              : "border-line text-muted hover:border-amber hover:text-amber"
          }`}
        >
          {isSaved ? "★" : "☆"}
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-wide text-muted">
        <span>{job.location}</span>
        {job.isRemote && (
          <>
            <span className="text-line">•</span>
            <span className="text-moss">Remote</span>
          </>
        )}
        {job.employmentType && (
          <>
            <span className="text-line">•</span>
            <span>{job.employmentType.toLowerCase()}</span>
          </>
        )}
        <span className="text-line">•</span>
        <span>{formatDate(job.datePosted)}</span>
      </div>

      {job.description && (
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-paper/80">
          {job.description}
        </p>
      )}

      <button
        type="button"
        onClick={() => onViewDetails(job)}
        className="mt-4 inline-block font-mono text-xs uppercase tracking-widest text-amber underline decoration-amber/40 underline-offset-4 transition hover:text-amber-bright"
      >
        View details →
      </button>
    </article>
  );
}