import { Schema, model, type InferSchemaType } from "mongoose";

const searchQuerySchema = new Schema({
  title: { type: String, required: true, trim: true },
  location: { type: String, trim: true },
  countryCode: { type: String, required: true, lowercase: true, trim: true },
  datePosted: { type: String, trim: true },
  employmentType: { type: String, trim: true },
  resultCount: { type: Number, required: true, default: 0 },
  searchedAt: { type: Date, default: Date.now },
});

searchQuerySchema.index({ searchedAt: -1 });

export type SearchQueryDoc = InferSchemaType<typeof searchQuerySchema>;
export const SearchQuery = model("SearchQuery", searchQuerySchema);
