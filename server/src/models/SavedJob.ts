import { Schema, model, type InferSchemaType } from "mongoose";

const savedJobSchema = new Schema({
  jobId: { type: String, required: true, unique: true, index: true },
  title: { type: String, required: true },
  companyName: { type: String, required: true },
  companyLogo: { type: String },
  employerWebsite: { type: String },
  location: { type: String, required: true },
  isRemote: { type: Boolean, default: false },
  employmentType: { type: String },
  datePosted: { type: String },
  datePostedRelative: { type: String },
  description: { type: String },
  applyLink: { type: String, required: true },
  publisher: { type: String },
  salaryString: { type: String },
  minSalary: { type: Number },
  maxSalary: { type: Number },
  salaryPeriod: { type: String },
  benefits: { type: [String], default: [] },
  savedAt: { type: Date, default: Date.now },
});

export type SavedJobDoc = InferSchemaType<typeof savedJobSchema>;
export const SavedJob = model("SavedJob", savedJobSchema);