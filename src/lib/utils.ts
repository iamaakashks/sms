// src/lib/utils.ts
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: any[]) {
  return twMerge(clsx(inputs))
}

export async function generateAdmissionNo(): Promise<string> {
  const currentYear = new Date().getFullYear();
  
  const counter = await prisma.admissionCounter.upsert({
    where: { year: currentYear },
    update: { count: { increment: 1 } },
    create: { year: currentYear, count: 1 },
  });

  return `CPS${currentYear}${String(counter.count).padStart(4, '0')}`;
}

export async function assignSection(classId: number): Promise<string> {
  const sections = await prisma.section.findMany({
    where: { classId },
    include: { students: true },
    orderBy: { name: 'asc' }
  });

  // Find first section with < 40 students
  for (const sec of sections) {
    if (sec.students.length < 40) {
      return sec.name;
    }
  }

  // All sections full → create new one (A, B, C…)
  const lastSection = sections[sections.length - 1];
  const nextLetter = lastSection 
    ? String.fromCharCode(lastSection.name.charCodeAt(0) + 1)
    : 'A';

  const newSection = await prisma.section.create({
    data: {
      name: nextLetter,
      classId,
    }
  });

  return newSection.name;
}