// src/features/show/schemas/search.schema.ts
import { z } from "zod";

export const searchFilterSchema = z.object({
  query: z
    .string()
    .max(50, "Keyword must be under 50 characters")
    .optional()
    .or(z.literal("")),
  genre: z.enum(["All", "Horror", "Action", "Thriller", "Drama", "Mystery"]),
  sortBy: z.enum(["Popularity", "Latest", "Top Rated"]),
});

export type SearchFilterFormValues = z.infer<typeof searchFilterSchema>;