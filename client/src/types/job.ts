export interface Job {
  jobId: string;
  title: string;
  companyName: string;
  companyLogo: string | null;
  employerWebsite: string | null;
  location: string;
  isRemote: boolean;
  employmentType: string | null;
  datePosted: string | null;
  datePostedRelative: string | null;
  description: string;
  applyLink: string;
  publisher: string | null;
  salaryString: string | null;
  minSalary: number | null;
  maxSalary: number | null;
  salaryPeriod: string | null;
  benefits: string[];
}

export interface SavedJob extends Job {
  savedAt: string;
}

export interface SearchHistoryEntry {
  _id: string;
  title: string;
  location?: string;
  countryCode: string;
  datePosted?: string;
  employmentType?: string;
  resultCount: number;
  searchedAt: string;
}

export type DatePosted = "all" | "today" | "3days" | "week" | "month";
export type EmploymentType = "FULLTIME" | "PARTTIME" | "CONTRACTOR" | "INTERN";

export interface SearchFilters {
  title: string;
  location: string;
  countryCode: string;
  datePosted: DatePosted;
  employmentType: EmploymentType | "";
}