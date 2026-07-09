import type { Job } from "../types/job";

interface Props {
  job: Job;
  isSaved: boolean;
  onToggleSave: (job: Job) => void;
  onBack: () => void;
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "Date unknown";
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return "Date unknown";
  return date.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function formatSalary(job: Job): string | null {
  if (job.salaryString) return job.salaryString;
  if (job.minSalary && job.maxSalary) {
    const period = job.salaryPeriod ? `/${job.salaryPeriod.toLowerCase()}` : "";
    return `${job.minSalary.toLocaleString()} – ${job.maxSalary.toLocaleString()}${period}`;
  }
  return null;
}

export function JobDetails({ job, isSaved, onToggleSave, onBack }: Props) {
  const salary = formatSalary(job);

  return (
    <div className="flex flex-col gap-5">
      <button
        type="button"
        onClick={onBack}
        className="flex w-fit items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted transition hover:text-amber"
      >
        ← Back to results
      </button>

      <div className="rounded-2xl border border-line bg-panel p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            {job.companyLogo ? (
              <img
                src={job.companyLogo}
                alt=""
                className="h-14 w-14 shrink-0 rounded-xl border border-line bg-panel-raised object-contain p-1.5"
              />
            ) : (
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-line bg-panel-raised font-display text-2xl text-muted">
                {job.companyName.charAt(0)}
              </div>
            )}
            <div>
              <h1 className="font-display text-2xl font-semibold leading-tight text-paper md:text-3xl">
                {job.title}
              </h1>
              {job.employerWebsite ? (
                <a
                  href={job.employerWebsite}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted underline decoration-line underline-offset-4 transition hover:text-amber"
                >
                  {job.companyName}
                </a>
              ) : (
                <p className="text-sm text-muted">{job.companyName}</p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onToggleSave(job)}
            aria-label={isSaved ? "Unsave job" : "Save job"}
            className={`shrink-0 rounded-full border p-2.5 text-xl transition ${
              isSaved
                ? "border-amber bg-amber/10 text-amber"
                : "border-line text-muted hover:border-amber hover:text-amber"
            }`}
          >
            {isSaved ? "★" : "☆"}
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-wide text-muted">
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
          {job.publisher && (
            <>
              <span className="text-line">•</span>
              <span>via {job.publisher}</span>
            </>
          )}
        </div>

        <p className="mt-2 font-mono text-xs text-muted">
          Posted {job.datePostedRelative ?? formatDate(job.datePosted)}
        </p>

        {salary && (
          <div className="mt-4 inline-block rounded-full border border-moss/40 bg-moss/10 px-4 py-1.5 font-mono text-sm text-moss">
            {salary}
          </div>
        )}

        <a
          href={job.applyLink}
          target="_blank"
          rel="noreferrer"
          className="mt-6 block w-full rounded-lg bg-amber px-5 py-3 text-center font-mono text-sm font-medium uppercase tracking-wide text-ink transition hover:bg-amber-bright md:inline-block md:w-auto"
        >
          Apply on original posting →
        </a>

        {(job.benefits?.length ?? 0) > 0 && (
          <div className="mt-8">
            <h2 className="font-mono text-xs uppercase tracking-widest text-muted">Benefits</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {job.benefits.map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-line px-3 py-1 text-xs text-paper/80"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted">
            Full description
          </h2>
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-paper/90">
            {job.description || "No description provided."}
          </p>
        </div>

        <a
          href={job.applyLink}
          target="_blank"
          rel="noreferrer"
          className="mt-8 block w-full rounded-lg bg-amber px-5 py-3 text-center font-mono text-sm font-medium uppercase tracking-wide text-ink transition hover:bg-amber-bright md:inline-block md:w-auto"
        >
          Apply on original posting →
        </a>
      </div>
    </div>
  );
}