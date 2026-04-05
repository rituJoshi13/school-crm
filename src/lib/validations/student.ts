import * as z from "zod";

export const studentFormSchema = z.object({
    firstName: z.string().min(2, "First name is required"),
    lastName: z.string().min(2, "Last name is required"),
    email: z.string().email("Invalid email address"),
    studentId: z.string().min(3, "Student ID is required"),
    gradeId: z.string().min(1, "Please select a grade"),
    sectionId: z.string().min(1, "Please select a section"),
});

export type StudentFormValues = z.infer<typeof studentFormSchema>;