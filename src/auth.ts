// src/auth.ts
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          return null;
        }

        // First try to find in User table (Admin/Teacher)
        let user = await prisma.user.findUnique({
          where: { admissionNo: credentials.username }
        });

        // If not found in User, try Student (parent login via fatherPhone)
        if (!user) {
          const student = await prisma.student.findUnique({
            where: { fatherPhone: credentials.username }
          });

          if (student) {
            // Create a virtual user object for session
            return {
              id: student.id.toString(),
              admissionNo: student.admissionNo,
              name: student.name + " (Parent)",
              role: "STUDENT" as const,
              isStudentLogin: true
            };
          }
          return null;
        }

        // For Admin/Teacher — check password
        if (user.password) {
          const isValid = await bcrypt.compare(credentials.password, user.password);
          if (!isValid) return null;
        }

        return {
          id: user.id,
          admissionNo: user.admissionNo!,
          name: user.name || "User",
          role: user.role,
        };
      }
    })
  ],
  pages: {
    signIn: '/login',
  },
  session: {
    strategy: "jwt" as const,
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.admissionNo = user.admissionNo;
        token.isStudentLogin = (user as any).isStudentLogin;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role as string;
        session.user.admissionNo = token.admissionNo as string;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};

export default NextAuth(authOptions);