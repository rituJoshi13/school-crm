import { db } from "@/db";
import GradesManager from "./GradesManager";

export default async function GradesPage() {
    const allGrades = await db.query.grades.findMany({
        with: { sections: true },
        orderBy: (grades, { asc }) => [asc(grades.level)],
    });

    return (
        <div className="p-8 bg-gray-900 min-h-screen">
            <h1 className="text-3xl font-bold text-blue-400 mb-8">Grades & Sections</h1>
            <GradesManager initialGrades={allGrades} />
        </div>
    );
}