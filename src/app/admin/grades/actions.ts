'use server';
import { db } from "@/db";
import { grades, sections } from "@/db/schema";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";

export async function createGradeWithSections(data: { level: string, name: string, sectionsList: string[] }) {
    try {
        await db.transaction(async (tx) => {
            // 1. Insert Grade
            const [newGrade] = await tx.insert(grades).values({
                level: data.level,
                name: data.name,
            }).returning();

            // 2. Insert Sections linked to that Grade
            if (data.sectionsList.length > 0) {
                const sectionsToInsert = data.sectionsList.map(sName => ({
                    name: sName,
                    gradeId: newGrade.id,
                }));
                await tx.insert(sections).values(sectionsToInsert);
            }
        });

        revalidatePath("/admin/grades");
        return { success: true };
    } catch (error) {
        return { success: false, error: "Failed to save grade and sections" };
    }
}
export async function updateGradeWithSections(id: number, data: { level: string, name: string, sectionsList: string[] }) {
    try {
        await db.transaction(async (tx) => {
            // Update Grade details
            await tx.update(grades)
                .set({ level: data.level, name: data.name })
                .where(eq(grades.id, id));

            // Simple Sync Strategy: Delete old sections and insert new ones
            // (Better for small lists like sections)
            await tx.delete(sections).where(eq(sections.gradeId, id));

            const sectionsToInsert = data.sectionsList.map(sName => ({
                name: sName,
                gradeId: id,
            }));
            await tx.insert(sections).values(sectionsToInsert);
        });

        revalidatePath("/admin/grades");
        return { success: true };
    } catch (error) {
        return { success: false, error: "Failed to update" };
    }
}

// 2. DELETE Action
export async function deleteGrade(id: number) {
    try {
        // Because of onDelete: "cascade" in our schema, sections are deleted automatically
        await db.delete(grades).where(eq(grades.id, id));
        revalidatePath("/admin/grades");
        return { success: true };
    } catch (error) {
        return { success: false, error: "Failed to delete" };
    }
}