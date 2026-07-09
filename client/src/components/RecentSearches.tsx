import type { SearchHistoryEntry } from "../types/job";

interface Props {
  history: SearchHistoryEntry[];
  onSelect: (entry: SearchHistoryEntry) => void;
}

export function RecentSearches({ history, onSelect }: Props) {
  if (history.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 px-1">
      <span className="font-mono text-[11px] uppercase tracking-widest text-muted">Recent</span>
      {history.slice(0, 6).map((entry) => (
        <button
          key={entry._id}
          type="button"
          onClick={() => onSelect(entry)}
          className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted transition hover:border-moss hover:text-moss"
        >
          {entry.title}
          {entry.location ? ` · ${entry.location}` : ""}
        </button>
      ))}
    </div>
  );
}
