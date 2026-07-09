import { useState, type FormEvent } from "react";
import type { SearchFilters } from "../types/job";

interface Props {
  onSearch: (filters: Omit<SearchFilters, "datePosted" | "employmentType">) => void;
  loading: boolean;
}

export function SearchForm({ onSearch, loading }: Props) {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [countryCode, setCountryCode] = useState("lk");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onSearch({ title: title.trim(), location: location.trim(), countryCode: countryCode.trim() });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-2xl border border-line bg-panel p-5"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-[2fr_1.5fr_0.9fr]">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="title"
            className="font-mono text-[11px] uppercase tracking-widest text-muted"
          >
            Job title
          </label>
          <input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="QA Automation Engineer"
            required
            className="w-full rounded-lg border border-line bg-panel-raised px-3 py-2.5 text-paper placeholder:text-muted/60 outline-none transition focus:border-amber"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="location"
            className="font-mono text-[11px] uppercase tracking-widest text-muted"
          >
            Location
          </label>
          <input
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Colombo"
            className="w-full rounded-lg border border-line bg-panel-raised px-3 py-2.5 text-paper placeholder:text-muted/60 outline-none transition focus:border-amber"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="country"
            className="font-mono text-[11px] uppercase tracking-widest text-muted"
          >
            Country
          </label>
          <input
            id="country"
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value.toLowerCase())}
            placeholder="lk"
            maxLength={2}
            className="w-full rounded-lg border border-line bg-panel-raised px-3 py-2.5 text-paper placeholder:text-muted/60 outline-none transition focus:border-amber"
          />
        </div>
      </div>

      <div className="flex justify-end border-t border-line pt-4">
        <button
          type="submit"
          disabled={loading || !title.trim()}
          className="w-full rounded-lg bg-amber px-6 py-2.5 font-mono text-sm font-medium uppercase tracking-wide text-ink transition hover:bg-amber-bright disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {loading ? "Searching…" : "Search"}
        </button>
      </div>
    </form>
  );
}