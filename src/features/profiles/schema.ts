import { z } from "zod";

export const profileFormSchema = z.object({
  name: z.string().trim().min(1, "Full name is required"),
  email: z.string().trim().email("Valid email address required"),
  bio: z.string().trim().min(1, "Bio cannot be empty"),
  avatar: z.string().trim().min(1, "Avatar URL is required"),
  favoriteGenre: z.string().trim().min(1, "Favorite genre is required"),
  joinedDate: z.string().trim().min(1, "Joined date is required"),
});

export const movieFormSchema = z.object({
  title: z.string().trim().min(1, "Movie title is required"),
  year: z.string().trim().min(1, "Release year is required"),
  rating: z.string().trim().min(1, "Rating is required"),
  genre: z.string().trim().min(1, "Genre is required"),
});

export type ProfileFormData = z.infer<typeof profileFormSchema>;
export type MovieFormData = z.infer<typeof movieFormSchema>;
