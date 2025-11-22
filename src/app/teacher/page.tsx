import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { redirect } from "next/navigation";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const role = session.user?.role;
  if (role !== "TEACHER") redirect("/login");

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-4xl font-bold text-blue-600">Welcome back, Teacher!</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Total Students</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">1,247</p>
            </CardContent>
          </Card>
          {/* Add more stats */}
        </div>
      </div>
    </DashboardLayout>
  );
}