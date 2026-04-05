'use client';
import { useState } from "react";
import GradeForm from "./GradeForm";
import { deleteGrade } from "./actions";

export default function GradesManager({ initialGrades }: { initialGrades: any[] }) {
    const [editingGrade, setEditingGrade] = useState<any>(null);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
                <GradeForm editData={editingGrade} onCancel={() => setEditingGrade(null)} />
            </div>

            <div className="lg:col-span-2 space-y-4">
                {initialGrades.map((grade) => (
                    <div key={grade.id} className="bg-gray-800 border border-gray-700 p-4 rounded-xl flex justify-between items-center">
                        <div>
                            <h3 className="text-lg font-bold text-white">{grade.name} (Level {grade.level})</h3>
                            <div className="flex gap-2 mt-1">
                                {grade.sections.map((s: any) => (
                                    <span key={s.id} className="text-xs bg-blue-900 text-blue-200 px-2 py-0.5 rounded">{s.name}</span>
                                ))}
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setEditingGrade(grade)}
                                className="text-sm bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded transition"
                            >
                                Edit
                            </button>
                            <button
                                onClick={async () => {
                                    if (confirm("Delete this grade?")) await deleteGrade(grade.id);
                                }}
                                className="text-sm bg-red-900/50 hover:bg-red-800 text-red-200 px-3 py-1 rounded transition"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}