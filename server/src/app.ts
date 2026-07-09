import express from "express";
import cors from "cors";
import { jobsRouter } from "./routes/jobs.js";
import { savedRouter } from "./routes/saved.js";

export function createApp() {
  const app = express();

  // CLIENT_ORIGIN supports a comma-separated list, so both a local dev
  // frontend and a deployed one (e.g. Vercel) can be allowed at once:
  //   CLIENT_ORIGIN=http://localhost:5173,https://job-search-app.vercel.app
  const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin(origin, callback) {
        // No origin header (curl, server-to-server, health checks) - allow.
        if (!origin || allowedOrigins.includes(origin)) {
          callback(null, true);
        } else {
          callback(new Error(`Origin ${origin} not allowed by CORS`));
        }
      },
    })
  );
  app.use(express.json());

  app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
  app.use("/api/jobs", jobsRouter);
  app.use("/api", savedRouter);

  app.use((_req, res) => {
    res.status(404).json({ error: "Not found" });
  });

  return app;
}