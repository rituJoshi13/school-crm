import { z } from "zod";

export const gradeSectionSchema = z.object({
    level: z.string().min(1, "Grade level is required"), // e.g., "10"
    name: z.string().min(1, "Grade name is required"),  // e.g., "Tenth Grade"
    sections: z.array(z.string().min(1, "Section name cannot be empty")).min(1, "Add at least one section"),
});

export type GradeSectionFormValues = z.infer<typeof gradeSectionSchema>;