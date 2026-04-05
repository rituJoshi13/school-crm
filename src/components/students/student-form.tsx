"use client";

import React, { useMemo, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { studentFormSchema, StudentFormValues } from "@/lib/validations/student";
import { registerStudent, updateStudent } from "@/app/actions/student-actions";
import { AlertCircle, CheckCircle2, Loader2, UserPlus, Save, ArrowLeft } from "lucide-react";
import Link from "next/link"; // Import Link

interface StudentFormProps {
    initialData?: StudentFormValues & { id: string };
    grades: any[];
    sections: any[];
}

export function StudentForm({ initialData, grades, sections }: StudentFormProps) {
    const [serverError, setServerError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);
    const isEditMode = !!initialData;

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors, isSubmitting }
    } = useForm<StudentFormValues>({
        resolver: zodResolver(studentFormSchema),
        defaultValues: initialData || {
            firstName: "",
            lastName: "",
            email: "",
            studentId: "",
            gradeId: "",
            sectionId: "",
        },
    });

    const selectedGradeId = watch("gradeId");

    useEffect(() => {
        if (!isEditMode && selectedGradeId) {
            setValue("sectionId", "");
        }
    }, [selectedGradeId, setValue, isEditMode]);

    const filteredSections = useMemo(() => {
        if (!selectedGradeId) return [];
        return sections.filter((s) => s.gradeId.toString() === selectedGradeId);
    }, [selectedGradeId, sections]);

    async function onSubmit(data: StudentFormValues) {
        setServerError(null);
        setSuccess(false);

        try {
            const result = isEditMode && initialData?.id
                ? await updateStudent(initialData.id, data)
                : await registerStudent(data);

            if (result?.error) {
                setServerError(result.error);
            } else {
                setSuccess(true);
                if (!isEditMode) reset();
            }
        } catch (err: any) {
            setServerError("An unexpected error occurred. Please try again.");
        }
    }

    const inputClasses = `
        w-full px-4 py-2.5 rounded-xl
        bg-gray-950 border border-gray-800 
        text-gray-100 placeholder:text-gray-600
        focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500
        transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
    `;

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-xl">
            {/* Form Header with Back Button */}
            <div className="px-6 py-4 border-b border-gray-800 bg-gray-900/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                        {isEditMode ? <Save className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
                    </div>
                    <h2 className="text-xl font-semibold text-white">
                        {isEditMode ? "Edit Student Profile" : "Register New Student"}
                    </h2>
                </div>

                {/* Back Link */}
                <Link
                    href="/admin/students"
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Back to Students
                </Link>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
                {/* Status Messages */}
                {serverError && (
                    <div className="flex items-center gap-3 p-4 text-sm text-red-400 border border-red-500/20 rounded-xl bg-red-500/5 animate-in fade-in zoom-in duration-300">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <span>{serverError}</span>
                    </div>
                )}

                {success && (
                    <div className="flex items-center gap-3 p-4 text-sm text-green-400 border border-green-500/20 rounded-xl bg-green-500/5 animate-in fade-in zoom-in duration-300">
                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                        <span>Student {isEditMode ? "updated" : "registered"} successfully!</span>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* First Name */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400 ml-1">First Name</label>
                        <input
                            {...register("firstName")}
                            placeholder="John"
                            className={`${inputClasses} ${errors.firstName ? 'border-red-500/50 ring-2 ring-red-500/10' : ''}`}
                        />
                        {errors.firstName && <span className="text-xs text-red-400 ml-1">{errors.firstName.message}</span>}
                    </div>

                    {/* Last Name */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400 ml-1">Last Name</label>
                        <input
                            {...register("lastName")}
                            placeholder="Doe"
                            className={`${inputClasses} ${errors.lastName ? 'border-red-500/50 ring-2 ring-red-500/10' : ''}`}
                        />
                        {errors.lastName && <span className="text-xs text-red-400 ml-1">{errors.lastName.message}</span>}
                    </div>

                    {/* Email */}
                    <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-medium text-gray-400 ml-1">Email Address</label>
                        <input
                            {...register("email")}
                            type="email"
                            placeholder="student@school.com"
                            disabled={isEditMode}
                            className={`${inputClasses} disabled:bg-gray-900 disabled:text-gray-500`}
                        />
                        {errors.email && <span className="text-xs text-red-400 ml-1">{errors.email.message}</span>}
                    </div>

                    {/* Student ID */}
                    <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-medium text-gray-400 ml-1">Student ID / Roll Number</label>
                        <input
                            {...register("studentId")}
                            placeholder="e.g. STU-2026-001"
                            className={inputClasses}
                        />
                        {errors.studentId && <span className="text-xs text-red-400 ml-1">{errors.studentId.message}</span>}
                    </div>

                    {/* Grade Dropdown */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400 ml-1">Assigned Grade</label>
                        <select
                            {...register("gradeId")}
                            className={`${inputClasses} appearance-none`}
                        >
                            <option value="" className="bg-gray-950">Select Grade</option>
                            {grades.map((g) => (
                                <option key={g.id} value={g.id.toString()} className="bg-gray-950">
                                    {g.name}
                                </option>
                            ))}
                        </select>
                        {errors.gradeId && <span className="text-xs text-red-400 ml-1">{errors.gradeId.message}</span>}
                    </div>

                    {/* Section Dropdown */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400 ml-1">Assigned Section</label>
                        <select
                            {...register("sectionId")}
                            disabled={!selectedGradeId}
                            className={`${inputClasses} appearance-none`}
                        >
                            <option value="" className="bg-gray-950">Select Section</option>
                            {filteredSections.map((s) => (
                                <option key={s.id} value={s.id.toString()} className="bg-gray-950">
                                    {s.name}
                                </option>
                            ))}
                        </select>
                        {errors.sectionId && <span className="text-xs text-red-400 ml-1">{errors.sectionId.message}</span>}
                    </div>
                </div>

                <div className="pt-4">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3.5 rounded-xl font-bold transition-all duration-200 shadow-lg shadow-blue-900/20 flex justify-center items-center gap-2 disabled:opacity-50 disabled:bg-blue-800"
                    >
                        {isSubmitting ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            isEditMode ? <Save className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />
                        )}
                        {isSubmitting ? "Processing..." : (isEditMode ? "Update Student Profile" : "Enroll Student")}
                    </button>
                </div>
            </form>
        </div>
    );
}