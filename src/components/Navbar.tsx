"use client";

import { signOut, useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LogOut, User } from "lucide-react";
import Link from "next/link";
import { Badge } from "./ui/badge";

export function Navbar() {
  const { data: session } = useSession();

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-2xl px-4 py-2 rounded-lg">
            CPS
          </div>
          <span className="hidden sm:block text-xl font-semibold">School Portal</span>
        </Link>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 text-sm">
            <User className="h-5 w-5" />
            <span className="font-medium">
              {session?.user?.admissionNo || session?.user?.name}
            </span>
            <Badge variant="secondary" className="ml-2">
              {session?.user?.role}
            </Badge>
          </div>

          <ThemeToggle />

          <Button
            variant="destructive"
            size="sm"
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}