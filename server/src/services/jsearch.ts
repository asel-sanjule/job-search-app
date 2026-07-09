// JSearch via OpenWeb Ninja's direct API (api.openwebninja.com), not RapidAPI.
// Auth is a plain `x-api-key` header, and /search-v2 uses cursor-based
// pagination instead of page numbers - each response can include a `cursor`
// you pass back on the next request to get the following page.

export interface JSearchParams {
  title: string;
  location?: string;
  countryCode?: string;
  datePosted?: "all" | "today" | "3days" | "week" | "month";
  employmentType?: "FULLTIME" | "PARTTIME" | "CONTRACTOR" | "INTERN";
  cursor?: string;
}

export interface NormalizedJob {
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

interface JSearchRawJob {
  job_id: string;
  job_title: string;
  employer_name: string;
  employer_logo: string | null;
  employer_website: string | null;
  job_publisher: string | null;
  job_city: string | null;
  job_state: string | null;
  job_country: string | null;
  job_is_remote: boolean | null;
  job_employment_type: string | null;
  job_posted_at: string | null;
  job_posted_at_datetime_utc: string | null;
  job_description: string | null;
  job_apply_link: string;
  job_salary_string: string | null;
  job_min_salary: number | null;
  job_max_salary: number | null;
  job_salary_period: string | null;
  job_benefits_strings: string[] | null;
}

interface JSearchResponse {
  status: string;
  request_id: string;
  data: {
    jobs: JSearchRawJob[];
    cursor?: string | null;
  };
}

function buildQuery(params: JSearchParams): string {
  const parts = [params.title.trim()];
  if (params.location?.trim()) parts.push(params.location.trim());
  return parts.join(" in ");
}

function normalize(raw: JSearchRawJob): NormalizedJob {
  const locationParts = [raw.job_city, raw.job_state, raw.job_country].filter(Boolean);
  return {
    jobId: raw.job_id,
    title: raw.job_title,
    companyName: raw.employer_name ?? "Unknown company",
    companyLogo: raw.employer_logo,
    employerWebsite: raw.employer_website,
    location: locationParts.length ? locationParts.join(", ") : "Not specified",
    isRemote: Boolean(raw.job_is_remote),
    employmentType: raw.job_employment_type,
    datePosted: raw.job_posted_at_datetime_utc,
    datePostedRelative: raw.job_posted_at,
    description: raw.job_description ?? "",
    applyLink: raw.job_apply_link,
    publisher: raw.job_publisher,
    salaryString: raw.job_salary_string,
    minSalary: raw.job_min_salary,
    maxSalary: raw.job_max_salary,
    salaryPeriod: raw.job_salary_period,
    benefits: raw.job_benefits_strings ?? [],
  };
}

export async function searchJobs(
  params: JSearchParams
): Promise<{ jobs: NormalizedJob[]; requestId: string; cursor: string | null }> {
  const apiKey = process.env.JSEARCH_API_KEY;
  const apiUrl = process.env.JSEARCH_API_URL;

  if (!apiKey) {
    throw new Error("JSEARCH_API_KEY is not set. Check your .env file.");
  }
  if (!apiUrl) {
    throw new Error("JSEARCH_API_URL is not set. Check your .env file.");
  }

  const url = new URL(apiUrl);
  url.searchParams.set("query", buildQuery(params));

  if (params.countryCode) {
    url.searchParams.set("country", params.countryCode.toLowerCase());
  }
  if (params.datePosted && params.datePosted !== "all") {
    url.searchParams.set("date_posted", params.datePosted);
  }
  if (params.employmentType) {
    url.searchParams.set("employment_types", params.employmentType);
  }
  if (params.cursor) {
    url.searchParams.set("cursor", params.cursor);
  }

  const response = await fetch(url.toString(), {
    method: "GET",
    headers: {
      "x-api-key": apiKey,
    },
  });

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("JSearch rate limit reached. Try again shortly.");
    }
    throw new Error(`JSearch request failed with status ${response.status}`);
  }

  const data = (await response.json()) as JSearchResponse;
  const jobs = (data.data?.jobs ?? []).map(normalize);

  return { jobs, requestId: data.request_id, cursor: data.data?.cursor ?? null };
}
