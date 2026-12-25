"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { getAccessToken, getRole } from "@/lib/auth/session";
import type { Role } from "@/lib/constants/roles";

type RequireSessionProps = {
  role: Role;
  children: ReactNode;
};

export function RequireSession({ role, children }: RequireSessionProps) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      const token = getAccessToken();
      const currentRole = getRole();
      if (!token || !currentRole) {
        router.replace("/login");
        return;
      }
      if (currentRole !== role) {
        if (currentRole === "OWNER") {
          router.replace("/owner/dashboard");
        } else if (currentRole === "DRIVER") {
          router.replace("/driver");
        } else {
          router.replace("/customer/dashboard");
        }
        return;
      }
      setReady(true);
    });
  }, [role, router]);

  if (!ready) {
    return <p className="p-6 text-sm text-muted">Checking session…</p>;
  }

  return children;
}
