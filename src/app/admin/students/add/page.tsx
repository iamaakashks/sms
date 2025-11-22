"use client";

import { useForm, useFormContext } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Name too short"),
  fatherName: z.string().min(2),
  motherName: z.string().optional(),
  fatherPhone: z.string().length(10, "Phone must be 10 digits"),
  fatherEmail: z.string().email().optional().or(z.literal("")),
  className: z.string().min(1, "Select a class"),
  dateOfBirth: z.string().optional(),
  address: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const classes = [
  "Nursery", "LKG", "UKG",
  "Class 1", "Class 2", "Class 3", "Class 4", "Class 5",
  "Class 6", "Class 7", "Class 8", "Class 9", "Class 10",
  "Class 11", "Class 12"
];

export default function AddStudentPage() {
  const router = useRouter();
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema)
  });

  const onSubmit = async (data: FormData) => {
    const res = await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      toast.success("Student added successfully! Admission No: " + (await res.json()).student.admissionNo);
      router.push("/admin/students");
    } else {
      toast.error("Failed to add student");
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-green-700">Add New Student</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label>Student Full Name *</Label>
                <Input {...register("name")} placeholder="Rahul Kumar Sharma" />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <Label>Father's Name *</Label>
                <Input {...register("fatherName")} placeholder="Mr. Rajesh Sharma" />
                {errors.fatherName && <p className="text-red-500 text-sm mt-1">{errors.fatherName.message}</p>}
              </div>

              <div>
                <Label>Mother's Name</Label>
                <Input {...register("motherName")} placeholder="Mrs. Anita Sharma" />
              </div>

              <div>
                <Label>Father's Phone (Login Username) *</Label>
                <Input {...register("fatherPhone")} placeholder="9876543210" />
                {errors.fatherPhone && <p className="text-red-500 text-sm mt-1">{errors.fatherPhone.message}</p>}
              </div>

              <div>
                <Label>Father's Email</Label>
                <Input {...register("fatherEmail")} type="email" placeholder="rajesh@gmail.com" />
              </div>

              <div>
                <Label>Class *</Label>
                <Select onValueChange={(value) => setValue("className", value)} required>
                    <SelectTrigger>
                    <SelectValue placeholder="Select Class" />
                    </SelectTrigger>
                    <SelectContent>
                    {classes.map(c => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                    </SelectContent>
                </Select>
                {errors.className && <p className="text-red-500 text-sm mt-1">{errors.className.message}</p>}
              </div>

              <div>
                <Label>Date of Birth</Label>
                <Input {...register("dateOfBirth")} type="date" />
              </div>

              <div className="md:col-span-2">
                <Label>Address</Label>
                <Input {...register("address")} placeholder="123, Green Colony, Delhi" />
              </div>
            </div>

            <div className="flex gap-4">
              <Button type="submit" size="lg" disabled={isSubmitting} className="bg-green-600 hover:bg-green-700">
                {isSubmitting ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Adding...</> : "Add Student"}
              </Button>
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}