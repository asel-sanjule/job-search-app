import { Router, type Request, type Response } from "express";
import { SavedJob } from "../models/SavedJob.js";
import { SearchQuery } from "../models/SearchQuery.js";

export const savedRouter = Router();

// GET /api/saved-jobs - list all starred jobs, most recent first
savedRouter.get("/saved-jobs", async (_req: Request, res: Response) => {
  try {
    const jobs = await SavedJob.find().sort({ savedAt: -1 }).lean();
    res.json({ jobs });
  } catch (err) {
    console.error("[saved] Failed to list saved jobs:", err);
    res.status(500).json({ error: "Failed to load saved jobs." });
  }
});

// POST /api/saved-jobs - star a job (upsert by jobId, safe to call twice)
savedRouter.post("/saved-jobs", async (req: Request, res: Response) => {
  const {
    jobId,
    title,
    companyName,
    companyLogo,
    employerWebsite,
    location,
    isRemote,
    employmentType,
    datePosted,
    datePostedRelative,
    description,
    applyLink,
    publisher,
    salaryString,
    minSalary,
    maxSalary,
    salaryPeriod,
    benefits,
  } = req.body ?? {};

  if (!jobId || !title || !companyName || !location || !applyLink) {
    return res.status(400).json({ error: "Missing required job fields." });
  }

  try {
    const saved = await SavedJob.findOneAndUpdate(
      { jobId },
      {
        jobId,
        title,
        companyName,
        companyLogo,
        employerWebsite,
        location,
        isRemote,
        employmentType,
        datePosted,
        datePostedRelative,
        description,
        applyLink,
        publisher,
        salaryString,
        minSalary,
        maxSalary,
        salaryPeriod,
        benefits,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.status(201).json({ job: saved });
  } catch (err) {
    console.error("[saved] Failed to save job:", err);
    res.status(500).json({ error: "Failed to save job." });
  }
});

// DELETE /api/saved-jobs/:jobId - unstar a job
savedRouter.delete("/saved-jobs/:jobId", async (req: Request, res: Response) => {
  try {
    await SavedJob.deleteOne({ jobId: req.params.jobId });
    res.status(204).send();
  } catch (err) {
    console.error("[saved] Failed to remove saved job:", err);
    res.status(500).json({ error: "Failed to remove saved job." });
  }
});

// GET /api/search-history - recent search queries (for a "recent searches" panel)
savedRouter.get("/search-history", async (_req: Request, res: Response) => {
  try {
    const history = await SearchQuery.find().sort({ searchedAt: -1 }).limit(20).lean();
    res.json({ history });
  } catch (err) {
    console.error("[saved] Failed to load search history:", err);
    res.status(500).json({ error: "Failed to load search history." });
  }
});
