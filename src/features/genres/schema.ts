import { z } from "zod";

export const addGenreSchema = z.object({
  title: z.string().min(2, "Genre name must be at least 2 characters long"),
  icon: z.string().min(1, "Please select an icon or emoji"),
  badgeColor: z.enum(["red", "amber", "emerald", "sky", "purple", "rose"]),
});

export type AddGenreFormData = z.infer<typeof addGenreSchema>;