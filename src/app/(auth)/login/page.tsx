"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/components/common/ui/button";
import { Card } from "@/components/common/ui/card";
import { Input } from "@/components/common/ui/input";
import { login } from "@/features/auth/api/auth.api";
import { loginSchema } from "@/features/auth/schemas/auth.schema";
import { saveSession } from "@/lib/auth/session";
import { typography } from "@/config/typography";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    const form = new FormData(event.currentTarget);
    const parsed = loginSchema.safeParse({
      email: form.get("email"),
      password: form.get("password"),
    });

    if (!parsed.success) {
      setError("Enter a valid email and password (min 8 characters).");
      setLoading(false);
      return;
    }

    try {
      const result = await login(parsed.data);
      saveSession(result.access_token, result.role);
      if (result.role === "OWNER") {
        router.push("/owner/dashboard");
      } else if (result.role === "DRIVER") {
        router.push("/driver");
      } else {
        router.push("/customer/dashboard");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
        AddYatra
      </p>
      <h1 className={`${typography.h3} mt-2`}>Sign in</h1>
      <p className="mt-2 text-sm text-muted">
        Access your customer, owner, or driver workspace.
      </p>
      <form className="mt-6 space-y-4" onSubmit={onSubmit}>
        <Input name="email" type="email" label="Email" required />
        <Input name="password" type="password" label="Password" required />
        {error ? <p className="text-sm text-danger">{error}</p> : null}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Signing in…" : "Sign in"}
        </Button>
      </form>
      <p className="mt-4 text-sm text-muted">
        New customer?{" "}
        <Link href="/register" className="text-primary">
          Create an account
        </Link>
      </p>
    </Card>
  );
}
