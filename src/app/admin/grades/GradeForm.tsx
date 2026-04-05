'use client';
import { useState, useEffect } from "react";
import { createGradeWithSections, updateGradeWithSections } from "./actions";

interface GradeFormProps {
    editData?: { id: number; level: string; name: string; sections: { name: string }[] } | null;
    onCancel?: () => void;
}

export default function GradeForm({ editData, onCancel }: GradeFormProps) {
    const [level, setLevel] = useState("");
    const [name, setName] = useState("");
    const [sectionsList, setSectionsList] = useState(["A"]);

    // Sync state when editData changes
    useEffect(() => {
        if (editData) {
            setLevel(editData.level);
            setName(editData.name);
            setSectionsList(editData.sections.map(s => s.name));
        } else {
            resetForm();
        }
    }, [editData]);

    const resetForm = () => {
        setLevel(""); setName(""); setSectionsList(["A"]);
        if (onCancel) onCancel();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const payload = { level, name, sectionsList };

        const res = editData
            ? await updateGradeWithSections(editData.id, payload)
            : await createGradeWithSections(payload);

        if (res.success) {
            resetForm();
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 bg-gray-800 p-5 rounded-xl border border-gray-700 sticky top-5">
            <h2 className="text-xl font-bold text-white mb-2">
                {editData ? 'Edit Grade' : 'Add New Grade'}
            </h2>

            <div className="grid grid-cols-2 gap-3">
                <input
                    value={level} onChange={(e) => setLevel(e.target.value)}
                    className="bg-gray-900 border border-gray-600 rounded p-2 text-white text-sm"
                    placeholder="Level (e.g. 10)" required
                />
                <input
                    value={name} onChange={(e) => setName(e.target.value)}
                    className="bg-gray-900 border border-gray-600 rounded p-2 text-white text-sm"
                    placeholder="Grade Name" required
                />
            </div>

            <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Sections</label>
                {sectionsList.map((section, index) => (
                    <div key={index} className="flex gap-2">
                        <input
                            value={section}
                            onChange={(e) => {
                                const newList = [...sectionsList];
                                newList[index] = e.target.value;
                                setSectionsList(newList);
                            }}
                            className="flex-1 bg-gray-900 border border-gray-600 rounded p-2 text-white text-sm"
                            required
                        />
                        <button type="button" onClick={() => setSectionsList(sectionsList.filter((_, i) => i !== index))} className="text-red-500">✕</button>
                    </div>
                ))}
                <button type="button" onClick={() => setSectionsList([...sectionsList, ""])} className="text-xs text-blue-400">+ Add Section</button>
            </div>

            <div className="flex gap-2 pt-2">
                <button type="submit" className="flex-1 bg-blue-600 py-2 rounded font-bold hover:bg-blue-500 text-white">
                    {editData ? 'Update' : 'Save'}
                </button>
                {editData && (
                    <button type="button" onClick={resetForm} className="flex-1 bg-gray-700 py-2 rounded font-bold text-white">
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}