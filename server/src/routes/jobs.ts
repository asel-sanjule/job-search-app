import { Router, type Request, type Response } from "express";
import { searchJobs, type JSearchParams } from "../services/jsearch.js";
import { SearchQuery } from "../models/SearchQuery.js";

export const jobsRouter = Router();

const VALID_DATE_POSTED = ["all", "today", "3days", "week", "month"];
const VALID_EMPLOYMENT_TYPES = ["FULLTIME", "PARTTIME", "CONTRACTOR", "INTERN"];

jobsRouter.get("/search", async (req: Request, res: Response) => {
  const title = String(req.query.title ?? "").trim();
  const location = req.query.location ? String(req.query.location).trim() : undefined;
  const countryCode = req.query.country ? String(req.query.country).trim() : undefined;
  const datePosted = req.query.datePosted ? String(req.query.datePosted) : undefined;
  const employmentType = req.query.employmentType
    ? String(req.query.employmentType)
    : undefined;
  // Cursor-based pagination (OpenWeb Ninja /search-v2): pass back the cursor
  // from the previous response to fetch the next page. Omit for page one.
  const cursor = req.query.cursor ? String(req.query.cursor) : undefined;

  if (!title) {
    return res.status(400).json({ error: "Job title is required." });
  }
  if (datePosted && !VALID_DATE_POSTED.includes(datePosted)) {
    return res.status(400).json({ error: "Invalid datePosted filter." });
  }
  if (employmentType && !VALID_EMPLOYMENT_TYPES.includes(employmentType)) {
    return res.status(400).json({ error: "Invalid employmentType filter." });
  }

  const params: JSearchParams = {
    title,
    location,
    countryCode,
    datePosted: datePosted as JSearchParams["datePosted"],
    employmentType: employmentType as JSearchParams["employmentType"],
    cursor,
  };

  try {
    const { jobs, requestId, cursor: nextCursor } = await searchJobs(params);

    // Fire-and-forget log of the search query - never blocks or fails the response.
    // Only log page-one searches, so repeated "load more" calls for the same
    // search don't inflate the history with duplicate entries.
    if (!cursor) {
      SearchQuery.create({
        title,
        location,
        countryCode: countryCode ?? "lk",
        datePosted,
        employmentType,
        resultCount: jobs.length,
      }).catch((err) => console.error("[jobs] Failed to log search query:", err));
    }

    res.json({ jobs, requestId, cursor: nextCursor });
  } catch (err) {
    console.error("[jobs] Search failed:", err);
    const message = err instanceof Error ? err.message : "Failed to search jobs.";
    res.status(502).json({ error: message });
  }
});