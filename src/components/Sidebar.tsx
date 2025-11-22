"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users, BookOpen, DollarSign, Bell, FileText, Settings } from "lucide-react";

const adminLinks = [
  { href: "/admin", label: "Dashboard", icon: Home },
  { href: "/admin/students", label: "Students", icon: Users },
  { href: "/admin/fees", label: "Fee Management", icon: DollarSign },
  { href: "/admin/exams", label: "Exams & Results", icon: FileText },
  { href: "/admin/notices", label: "Notices", icon: Bell },
  { href: "/admin/timetable", label: "Timetable", icon: BookOpen },
];

const teacherLinks = [
  { href: "/teacher", label: "Dashboard", icon: Home },
  { href: "/teacher/attendance", label: "Attendance", icon: Users },
  { href: "/teacher/marks", label: "Marks Entry", icon: FileText },
];

const studentLinks = [
  { href: "/student", label: "Dashboard", icon: Home },
  { href: "/student/fees", label: "My Fees", icon: DollarSign },
  { href: "/student/results", label: "Results", icon: FileText },
  { href: "/student/notices", label: "Notices", icon: Bell },
];

export function Sidebar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const role = session?.user?.role?.toLowerCase();

  const links = role === "admin" ? adminLinks :
                role === "teacher" ? teacherLinks : studentLinks;

  return (
    <aside className="w-64 border-r bg-white dark:bg-gray-800 min-h-screen">
      <nav className="p-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all
                ${isActive 
                  ? "bg-blue-600 text-white" 
                  : "hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}