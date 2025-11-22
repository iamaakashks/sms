// prisma/seed-admin.ts
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashed = await bcrypt.hash('admin123', 10);
  
  await prisma.user.upsert({
    where: { admissionNo: 'ADMIN001' },
    update: {},
    create: {
      admissionNo: 'ADMIN001',
      name: 'Super Admin',
      email: 'admin@school.com',
      password: hashed,
      role: 'ADMIN',
    },
  });

  console.log('Admin created!');
  console.log('Login with:');
  console.log('Username: ADMIN001');
  console.log('Password: admin123');
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());