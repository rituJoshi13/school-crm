import { LayoutDashboard, Users, GraduationCap, Settings, BookOpen } from "lucide-react";

export const menuItems = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Students", href: "/admin/students", icon: GraduationCap },
    { name: "Teachers", href: "/admin/teachers", icon: Users },
    { name: "Grades & Sections", href: "/admin/grades", icon: BookOpen },
    { name: "Settings", href: "/admin/settings", icon: Settings },
];