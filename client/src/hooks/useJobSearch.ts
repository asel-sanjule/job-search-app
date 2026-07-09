import { useCallback, useState } from "react";
import { searchJobs } from "../api/client";
import type { Job, SearchFilters } from "../types/job";

interface UseJobSearchState {
  jobs: Job[];
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  hasSearched: boolean;
  cursor: string | null;
  hasMore: boolean;
}

export function useJobSearch() {
  const [state, setState] = useState<UseJobSearchState>({
    jobs: [],
    loading: false,
    loadingMore: false,
    error: null,
    hasSearched: false,
    cursor: null,
    hasMore: false,
  });
  const [lastFilters, setLastFilters] = useState<SearchFilters | null>(null);

  const runSearch = useCallback(async (filters: SearchFilters) => {
    setLastFilters(filters);
    setState((s) => ({ ...s, loading: true, error: null, hasSearched: true }));
    try {
      const { jobs, cursor } = await searchJobs(filters);
      setState((s) => ({
        ...s,
        jobs,
        loading: false,
        cursor,
        hasMore: Boolean(cursor),
      }));
    } catch (err) {
      setState((s) => ({
        ...s,
        loading: false,
        error: err instanceof Error ? err.message : "Something went wrong.",
      }));
    }
  }, []);

  const loadMore = useCallback(async () => {
    if (!lastFilters || !state.cursor) return;
    setState((s) => ({ ...s, loadingMore: true, error: null }));
    try {
      const { jobs, cursor } = await searchJobs(lastFilters, state.cursor);
      setState((s) => ({
        ...s,
        jobs: [...s.jobs, ...jobs],
        loadingMore: false,
        cursor,
        hasMore: Boolean(cursor),
      }));
    } catch (err) {
      setState((s) => ({
        ...s,
        loadingMore: false,
        error: err instanceof Error ? err.message : "Something went wrong.",
      }));
    }
  }, [lastFilters, state.cursor]);

  return { ...state, runSearch, loadMore };
}