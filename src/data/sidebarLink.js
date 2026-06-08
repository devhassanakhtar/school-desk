import { BookOpen, ClipboardCheck, GraduationCap, LayoutDashboard, School, Settings, Users, Wallet } from "lucide-react";

export const sidebarLink = [
    {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard
    },
    {
        title: "Students",
        href: "/students",
        icon: GraduationCap
    },
    {
        title: "Teachers",
        href: "/teachers",
        icon: Users
    },
    {
        title: "Classes",
        href: "/classes",
        icon: School
    },
    {
        title: "Subjects",
        href: "/subjects",
        icon: BookOpen
    },
    {
        title: "Attendence",
        href: "/attendence",
        icon: ClipboardCheck
    },
    {
        title: "Fees",
        href: "/fees",
        icon: Wallet
    },
    {
        title: "Settings",
        href: "/settings",
        icon: Settings
    },
];