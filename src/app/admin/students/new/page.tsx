import { db } from "@/db";
import { StudentForm } from "@/components/students/student-form";
import Link from "next/link";
import { AlertTriangle, Plus } from "lucide-react";

export default async function NewStudentPage() {
    // 1. Fetch lookup data
    const grades = await db.query.grades.findMany();
    const sections = await db.query.sections.findMany();

    // 2. Check if the school structure exists
    const hasGrades = grades.length > 0;
    const hasSections = sections.length > 0;

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6 text-gray-800 font-sans">Register New Student</h1>

            {!hasGrades ? (
                /* Empty State: No Grades Found */
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-8 text-center shadow-sm">
                    <div className="flex justify-center mb-4">
                        <div className="bg-amber-100 p-3 rounded-full">
                            <AlertTriangle className="w-8 h-8 text-amber-600" />
                        </div>
                    </div>
                    <h2 className="text-lg font-semibold text-amber-900 mb-2">No Grades Configured</h2>
                    <p className="text-amber-700 mb-6">
                        You cannot register a student until at least one Grade and Section are created.
                        Please set up your school structure first.
                    </p>
                    <Link
                        href="/admin/grades"
                        className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                    >
                        <Plus className="w-4 h-4" />
                        Create Your First Grade
                    </Link>
                </div>
            ) : !hasSections ? (
                /* Empty State: Grades exist, but no Sections */
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-8 text-center shadow-sm">
                    <div className="flex justify-center mb-4">
                        <div className="bg-blue-100 p-3 rounded-full">
                            <AlertTriangle className="w-8 h-8 text-blue-600" />
                        </div>
                    </div>
                    <h2 className="text-lg font-semibold text-blue-900 mb-2">Almost Ready!</h2>
                    <p className="text-blue-700 mb-6">
                        You have Grades, but no Sections (like "Class A" or "Section B") assigned to them.
                    </p>
                    <Link
                        href="/admin/sections"
                        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                    >
                        <Plus className="w-4 h-4" />
                        Add a Section
                    </Link>
                </div>
            ) : (
                /* Success State: Show the Form */
                <StudentForm grades={grades} sections={sections} />
            )}
        </div>
    );
}