"use client";

import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const roleConfig: any = {
  admin: { title: "Admin Login", hint: "Use ADMIN001", color: "blue" },
  teacher: { title: "Teacher Login", hint: "Admission No / Phone", color: "green" },
  student: { title: "Student / Parent Login", hint: "Use Parent Phone Number", color: "purple" },
};

export default function LoginPage() {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "student";
  const config = roleConfig[role];
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const username = formData.get("username") as string;
    const password = formData.get("password") as string;

    const res = await signIn("credentials", {
      username,
      password,
      redirect: false,
    });

    if (res?.error) {
      setError("Invalid credentials");
      setLoading(false);
    } else {
      router.push("/");
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="text-center">
            <Link href="/" className="inline-block mb-4">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <CardTitle className={`text-3xl font-bold text-${config.color}-600`}>
              {config.title}
            </CardTitle>
            <p className="text-sm text-gray-600 mt-2">{config.hint}</p>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label>Username / Phone</Label>
              <Input name="username" placeholder={role === "admin" ? "ADMIN001" : "9876543210"} required />
            </div>
            <div>
              <Label>Password</Label>
              <Input name="password" type="password" required />
            </div>
            {error && <p className="text-red-500 text-center">{error}</p>}
            <Button className="w-full" type="submit" disabled={loading}>
              {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Logging in...</> : "Login"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}