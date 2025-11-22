"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";

type Student = {
  id: number;
  admissionNo: string;
  name: string;
  fatherName: string;
  fatherPhone: string;
  class: { name: string };
  section: string;
  createdAt: string;
};

export function DataTable() {
  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/students")
      .then(r => r.json())
      .then(data => setStudents(data));
  }, []);

  const filtered = students.filter(s =>
    s.admissionNo.toLowerCase().includes(search.toLowerCase()) ||
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.fatherPhone.includes(search)
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <Search className="h-5 w-5 text-gray-500" />
        <Input
          placeholder="Search by Admission No, Name or Phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm"
        />
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Adm No</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Father</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Class</TableHead>
              <TableHead>Section</TableHead>
              <TableHead>Joined</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((s) => (
              <TableRow key={s.id}>
                <TableCell className="font-mono font-bold text-green-700">{s.admissionNo}</TableCell>
                <TableCell className="font-medium">{s.name}</TableCell>
                <TableCell>{s.fatherName}</TableCell>
                <TableCell>{s.fatherPhone}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{s.class.name}</Badge>
                </TableCell>
                <TableCell>
                  <Badge>{s.section}</Badge>
                </TableCell>
                <TableCell>{new Date(s.createdAt).toLocaleDateString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}