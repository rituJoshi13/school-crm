import { db } from "@/db";
import { StudentTable } from "@/components/students/student-table";
import Link from "next/link";
import { Plus, Users, GraduationCap } from "lucide-react";

export default async function StudentListPage() {
    const studentList = await db.query.students.findMany({
        with: {
            profile: true,
            section: {
                with: {
                    grade: true,
                },
            },
        },
    });

    const hasStudents = studentList.length > 0;

    return (
        /* Matches your Grades page: bg-gray-900 and p-8 */
        <div className="p-8 bg-gray-900 min-h-screen">
            {/* Header Section */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    {/* Blue-400 heading to match Grades page */}
                    <h1 className="text-3xl font-bold text-blue-400">Students</h1>
                    <p className="text-gray-400 mt-1">Manage student records and academic placement.</p>
                </div>

                {hasStudents && (
                    <Link
                        href="/admin/students/new"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 transition-all shadow-lg active:scale-95"
                    >
                        <Plus className="w-5 h-5" />
                        <span className="font-semibold">Add Student</span>
                    </Link>
                )}
            </div>

            {/* Content Logic */}
            {!hasStudents ? (
                /* Dark Mode Empty State - Matches Dashboard/Grades card style */
                <div className="mt-12 flex flex-col items-center justify-center border border-gray-800 bg-gray-900 rounded-2xl p-16 text-center">
                    <div className="bg-gray-800 p-6 rounded-full mb-6">
                        <Users className="w-12 h-12 text-blue-400" />
                    </div>

                    <h2 className="text-2xl font-bold text-white mb-2">No Students Found</h2>
                    <p className="text-gray-400 max-w-sm mb-8">
                        Your student directory is currently empty. Start by enrolling your first student.
                    </p>

                    <Link
                        href="/admin/students/new"
                        className="group flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold transition-all duration-300"
                    >
                        <GraduationCap className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                        Enroll New Student
                    </Link>
                </div>
            ) : (
                /* Wrapper for the Table */
                <div className="animate-in fade-in duration-500">
                    <StudentTable data={studentList} />
                </div>
            )}
        </div>
    );
}