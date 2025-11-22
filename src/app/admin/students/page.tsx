import { DataTable } from "@/components/students/DataTable";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus } from "lucide-react";

export default async function StudentsPage() {
  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-green-700">Students Management</h1>
        <Link href="/admin/students/add">
          <Button className="bg-green-600 hover:bg-green-700">
            <Plus className="mr-2 h-5 w-5" /> Add New Student
          </Button>
        </Link>
      </div>

      <DataTable />
    </div>
  );
}