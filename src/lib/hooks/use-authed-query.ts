"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { clearSession, getAccessToken } from "@/lib/auth/session";

export function useAuthedQuery<T>(loader: (token: string) => Promise<T>) {
  const router = useRouter();
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const token = getAccessToken();
    if (!token) {
      setData(null);
      setError("Sign in to continue.");
      setLoading(false);
      router.replace("/login");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const result = await loader(token);
      setData(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to load";
      setData(null);
      setError(message);
      if (message === "unauthenticated") {
        clearSession();
        router.replace("/login");
      }
    } finally {
      setLoading(false);
    }
  }, [loader, router]);

  useEffect(() => {
    queueMicrotask(() => {
      void load();
    });
  }, [load]);

  return { data, error, loading, retry: load };
}
