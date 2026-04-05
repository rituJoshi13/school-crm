import {
    pgTable,
    text,
    uuid,
    varchar,
    integer,
    serial,
    timestamp,
    pgEnum
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// 1. Define the User Roles
export const roleEnum = pgEnum("user_role", ["admin", "teacher", "student", "parent"]);

// 2. The Base Profile (The "Common" Table)
export const profiles = pgTable("profiles", {
    id: uuid("id").primaryKey(), // Matches Supabase auth.users.id
    email: text("email").unique().notNull(),
    firstName: text("first_name").notNull(),
    lastName: text("last_name").notNull(),
    role: roleEnum("role").default("student").notNull(),
    phoneNumber: varchar("phone_number", { length: 20 }),
    avatarUrl: text("avatar_url"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
export const grades = pgTable("grades", {
    id: serial("id").primaryKey(),
    level: varchar("level", { length: 10 }).notNull(), // "1", "2", "10"
    name: text("name").notNull(), // "First Grade", "Sophomore"
});

// 2. Define the Sections (e.g., Grade 10 - Section A)
export const sections = pgTable("sections", {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 10 }).notNull(), // "A", "B", "Gold", "Blue"
    gradeId: integer("grade_id").references(() => grades.id, { onDelete: "cascade" }),
    roomNumber: text("room_number"),
    // Link a Class Teacher (from the teachers table/profile)
    classTeacherId: uuid("class_teacher_id").references(() => profiles.id),
});
// 3. Student Specific Data
export const students = pgTable("students", {
    id: uuid("id").primaryKey().references(() => profiles.id, { onDelete: "cascade" }),
    studentId: varchar("student_id", { length: 20 }).unique().notNull(),

    // Instead of a string 'grade', we link to the specific section
    sectionId: integer("section_id").references(() => sections.id),

    enrollmentDate: timestamp("enrollment_date").defaultNow(),
    parentId: uuid("parent_id").references(() => profiles.id),
});

export const teachers = pgTable("teachers", {
    id: uuid("id").primaryKey().references(() => profiles.id, { onDelete: "cascade" }),
    employeeId: varchar("employee_id", { length: 20 }).unique().notNull(),
    department: text("department").notNull(),
    specialization: text("specialization"),
    joiningDate: timestamp("joining_date").defaultNow(),
});



// 1. Profile Relations
export const profilesRelations = relations(profiles, ({ one, many }) => ({
    studentData: one(students, {
        fields: [profiles.id],
        references: [students.id],
    }),
    // A profile (as a teacher) can manage many sections
    managedSections: many(sections),
    // A profile (as a parent) can have many student children
    children: many(students),
}));

// 2. Grade Relations
export const gradesRelations = relations(grades, ({ many }) => ({
    sections: many(sections),
}));

// 3. Section Relations
export const sectionsRelations = relations(sections, ({ one, many }) => ({
    grade: one(grades, {
        fields: [sections.gradeId],
        references: [grades.id],
    }),
    classTeacher: one(profiles, {
        fields: [sections.classTeacherId],
        references: [profiles.id],
    }),
    students: many(students),
}));

// 4. Student Relations
export const studentsRelations = relations(students, ({ one }) => ({
    profile: one(profiles, {
        fields: [students.id],
        references: [profiles.id],
    }),
    section: one(sections, {
        fields: [students.sectionId],
        references: [sections.id],
    }),
    parent: one(profiles, {
        fields: [students.parentId],
        references: [profiles.id],
    }),
}));