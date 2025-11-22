import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { School, Users, UserCog } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function LandingPage() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-black dark:to-purple-900">
        {/* Navbar */}
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>

        <div className="container mx-auto px-4 pt-20">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              CPS School Portal
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mt-4">
              Modern • Secure • Beautiful
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Admin */}
            <Link href="/login?role=admin">
              <Card className="p-10 hover:shadow-2xl transition-all hover:scale-105 cursor-pointer border-2 border-transparent hover:border-blue-500">
                <UserCog className="h-16 w-16 mx-auto mb-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-center">Admin / Manager</h2>
                <p className="text-center text-gray-600 mt-2">Full system control</p>
              </Card>
            </Link>

            {/* Teacher */}
            <Link href="/login?role=teacher">
              <Card className="p-10 hover:shadow-2xl transition-all hover:scale-105 cursor-pointer border-2 border-transparent hover:border-green-500">
                <Users className="h-16 w-16 mx-auto mb-6 text-green-600" />
                <h2 className="text-2xl font-bold text-center">Teacher / Staff</h2>
                <p className="text-center text-gray-600 mt-2">Attendance, marks, homework</p>
              </Card>
            </Link>

            {/* Student/Parent */}
            <Link href="/login?role=student">
              <Card className="p-10 hover:shadow-2xl transition-all hover:scale-105 cursor-pointer border-2 border-transparent hover:border-purple-500">
                <School className="h-16 w-16 mx-auto mb-6 text-purple-600" />
                <h2 className="text-2xl font-bold text-center">Student / Parent</h2>
                <p className="text-center text-gray-600 mt-2">Fees, results, notices</p>
              </Card>
            </Link>
          </div>

          <footer className="text-center mt-20 text-gray-500">
            © 2025 CPS School • Built with love
          </footer>
        </div>
      </div>
    </>
  );
}