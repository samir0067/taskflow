import * as z from "zod";

export const taskFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Le titre est obligatoire")
    .max(100, "Le titre ne peut pas dépasser 100 caractères"),
});
