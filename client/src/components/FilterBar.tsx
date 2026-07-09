import type { DatePosted, EmploymentType } from "../types/job";

interface Props {
  datePosted: DatePosted;
  employmentType: EmploymentType | "";
  onDatePostedChange: (value: DatePosted) => void;
  onEmploymentTypeChange: (value: EmploymentType | "") => void;
}

const DATE_OPTIONS: { value: DatePosted; label: string }[] = [
  { value: "all", label: "Any time" },
  { value: "today", label: "Today" },
  { value: "3days", label: "Last 3 days" },
  { value: "week", label: "This week" },
  { value: "month", label: "This month" },
];

const EMPLOYMENT_OPTIONS: { value: EmploymentType | ""; label: string }[] = [
  { value: "", label: "Any type" },
  { value: "FULLTIME", label: "Full-time" },
  { value: "PARTTIME", label: "Part-time" },
  { value: "CONTRACTOR", label: "Contract" },
  { value: "INTERN", label: "Internship" },
];

export function FilterBar({
  datePosted,
  employmentType,
  onDatePostedChange,
  onEmploymentTypeChange,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-4 px-1 py-3 font-mono text-xs">
      <div className="flex items-center gap-2">
        <span className="uppercase tracking-widest text-muted">Posted</span>
        <div className="flex overflow-hidden rounded-full border border-line">
          {DATE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onDatePostedChange(opt.value)}
              className={`px-3 py-1.5 transition ${
                datePosted === opt.value
                  ? "bg-amber text-ink"
                  : "bg-transparent text-muted hover:text-paper"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="uppercase tracking-widest text-muted">Type</span>
        <div className="flex overflow-hidden rounded-full border border-line">
          {EMPLOYMENT_OPTIONS.map((opt) => (
            <button
              key={opt.value || "any"}
              type="button"
              onClick={() => onEmploymentTypeChange(opt.value)}
              className={`px-3 py-1.5 transition ${
                employmentType === opt.value
                  ? "bg-moss text-ink"
                  : "bg-transparent text-muted hover:text-paper"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
