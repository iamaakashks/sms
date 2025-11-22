// src/app/api/students/route.ts
import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from '@prisma/client';
import { generateAdmissionNo, assignSection } from "@/lib/utils";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name, fatherName, motherName, fatherPhone, fatherEmail,
      className, dateOfBirth, address
    } = body;

    // Find or create Class
    let classRecord = await prisma.class.findUnique({
      where: { name: className }
    });

    if (!classRecord) {
      classRecord = await prisma.class.create({
        data: { name: className }
      });
    }

    // Auto assign section (creates B, C... if full)
    const sectionName = await assignSection(classRecord.id);

    // Generate admission number CPS2025XXXX
    const admissionNo = await generateAdmissionNo();

    // Create student
    const student = await prisma.student.create({
      data: {
        admissionNo,
        name,
        fatherName,
        motherName: motherName || null,
        fatherPhone,
        fatherEmail: fatherEmail || null,
        classId: classRecord.id,
        section: sectionName,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
        address: address || null,
      }
    });

    return NextResponse.json({ success: true, student }, { status: 201 });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to add student" },
      { status: 500 }
    );
  }
}

export async function GET() {
  const students = await prisma.student.findMany({
    include: {
      class: true,
    },
    orderBy: { createdAt: 'desc' }
  });
  return NextResponse.json(students);
}