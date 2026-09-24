import { z } from "zod";

export const reviewSchema = z.object({
  rating: z
    .number()
    .min(1, "Rating must be at least 1 star")
    .max(5, "Rating cannot exceed 5 stars"),
  comment: z
    .string()
    .min(10, "Your review must be at least 10 characters long.")
    .max(500, "Review cannot exceed 500 characters."),
});

export type ReviewFormValues = z.infer<typeof reviewSchema>;