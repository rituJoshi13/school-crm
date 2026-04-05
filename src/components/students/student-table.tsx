"use client";

import React from "react";
import Link from "next/link";
import { Edit2, Trash2 } from "lucide-react";

interface StudentTableProps {
    data: any[];
}

export function StudentTable({ data }: StudentTableProps) {
    return (
        <div className="overflow-x-auto rounded-2xl border border-gray-800 bg-gray-900">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-gray-800 bg-gray-950/50">
                        <th className="p-4 font-semibold text-gray-400">ID</th>
                        <th className="p-4 font-semibold text-gray-400">Name</th>
                        <th className="p-4 font-semibold text-gray-400">Grade/Section</th>
                        <th className="p-4 font-semibold text-gray-400">Email</th>
                        <th className="p-4 font-semibold text-gray-400 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="text-gray-300">
                    {data.map((student) => (
                        <tr key={student.id} className="border-b border-gray-800 hover:bg-gray-800/30 transition-colors">
                            <td className="p-4 font-medium text-white">{student.studentId}</td>
                            <td className="p-4">{student.profile.firstName} {student.profile.lastName}</td>
                            <td className="p-4">
                                <span className="text-xs bg-blue-900/30 text-blue-400 border border-blue-800/50 px-2 py-1 rounded">
                                    {student.section?.grade?.name} - {student.section?.name}
                                </span>
                            </td>
                            <td className="p-4 text-gray-500">{student.profile.email}</td>
                            <td className="p-4 flex gap-4 justify-end">
                                {/* ... action icons ... */}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}