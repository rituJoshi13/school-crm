import { db } from "@/db";
import { students, teachers, grades } from "@/db/schema";
import { count } from "drizzle-orm";

export default async function DashboardPage() {
    // Fetch quick stats
    const [studentCount] = await db.select({ value: count() }).from(students);
    const [teacherCount] = await db.select({ value: count() }).from(teachers);
    const [gradeCount] = await db.select({ value: count() }).from(grades);

    const stats = [
        { name: "Total Students", value: studentCount.value, color: "text-blue-500" },
        { name: "Total Teachers", value: teacherCount.value, color: "text-purple-500" },
        { name: "Active Grades", value: gradeCount.value, color: "text-green-500" },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <p className="text-gray-400">Quick overview of school performance.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat) => (
                    <div key={stat.name} className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
                        <p className="text-sm font-medium text-gray-500 uppercase">{stat.name}</p>
                        <p className={`text-4xl font-bold mt-2 ${stat.color}`}>{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl text-center">
                <p className="text-gray-500">Charts and Recent Activities will go here...</p>
            </div>
        </div>
    );
}