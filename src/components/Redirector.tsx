// src/components/Redirector.tsx
"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function Redirector() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return;

    if (!session) {
      if (typeof window !== "undefined" && window.location.pathname !== "/login") {
        router.push("/login");
      }
    } else {
      const role = session.user?.role;
      const path = typeof window !== "undefined" ? window.location.pathname : "";

      if (path === "/login" || path === "/") {
        if (role === "ADMIN") router.push("/admin");
        else if (role === "TEACHER") router.push("/teacher");
        else if (role === "STUDENT") router.push("/student");
      }
    }
  }, [session, status, router]);

  return null;
}