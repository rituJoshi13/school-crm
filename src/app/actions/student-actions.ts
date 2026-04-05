"use server";

import { db } from "@/db"; // Your Drizzle DB instance
import { profiles, students } from "@/db/schema";
import { createClient } from "@/lib/supabase/server"; // Your Supabase server client
import { StudentFormValues } from "@/lib/validations/student";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";

export async function registerStudent(data: StudentFormValues) {
    const supabase = await createClient();
    const supabaseAdmin = createAdminClient();
    // Now this call will have the permission to bypass email confirmation 
    // and manually create users
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
        email: data.email,
        password: "TemporaryPassword123!",
        email_confirm: true,
        user_metadata: { role: "student" },
    });

    if (authError) {
        console.error("Auth Error:", authError.message);
        return { error: authError.message }; // This is likely where "User not allowed" was coming from
    }

    const userId = authData.user.id;

    try {
        await db.transaction(async (tx) => {
            await tx.insert(profiles).values({
                id: userId,
                email: data.email,
                firstName: data.firstName,
                lastName: data.lastName,
                role: "student",
            });

            await tx.insert(students).values({
                id: userId,
                studentId: data.studentId,
                sectionId: parseInt(data.sectionId),
            });
        });

        revalidatePath("/admin/students");
        return { success: true };
    } catch (dbError) {
        await supabase.auth.admin.deleteUser(userId);
        return { error: "Database sync failed." };
    }
}

export async function updateStudent(id: string, data: StudentFormValues) {
    try {
        await db.transaction(async (tx) => {
            // Update Profiles table
            await tx.update(profiles)
                .set({
                    firstName: data.firstName,
                    lastName: data.lastName,
                    updatedAt: new Date(),
                })
                .where(eq(profiles.id, id));

            // Update Students table
            await tx.update(students)
                .set({
                    studentId: data.studentId,
                    sectionId: parseInt(data.sectionId),
                })
                .where(eq(students.id, id));
        });

        revalidatePath("/admin/students");
        return { success: true };
    } catch (error) {
        return { error: "Update failed" };
    }
}