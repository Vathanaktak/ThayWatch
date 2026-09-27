import { z } from "zod";

export const actorSchema = z.object({
  name: z.string().min(2, "Actor name must be at least 2 characters long"),
  nationality: z.string().min(2, "Please enter a valid nationality"),
  knownFor: z.string().min(2, "Please enter the primary film or show"),
  birthday: z.string().min(1, "Birthday is required"),
  biography: z.string().min(20, "Biography must be at least 20 characters long"),
  avatarUrl: z.string().url("Please provide a valid image URL"),
});

export type ActorFormValues = z.infer<typeof actorSchema>;