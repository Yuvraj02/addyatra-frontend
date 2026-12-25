"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/components/common/ui/button";
import { Card } from "@/components/common/ui/card";
import { Input } from "@/components/common/ui/input";
import { typography } from "@/config/typography";
import { saveSession } from "@/lib/auth/session";
import { registerCustomer } from "../api/auth.api";
import { customerRegisterSchema } from "../schemas/auth.schema";

export function CustomerRegisterForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    const form = new FormData(event.currentTarget);
    const parsed = customerRegisterSchema.safeParse({
      email: form.get("email"),
      password: form.get("password"),
      full_name: form.get("full_name"),
      phone: form.get("phone"),
    });

    if (!parsed.success) {
      setError("Check your details and try again.");
      setLoading(false);
      return;
    }

    try {
      const result = await registerCustomer(parsed.data);
      saveSession(result.access_token, result.user.role);
      router.push("/customer/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
        AddYatra
      </p>
      <h1 className={`${typography.h3} mt-2`}>Create customer account</h1>
      <p className="mt-2 text-sm text-muted">
        Register your business to book vehicle advertising campaigns. Driver and
        owner accounts are provisioned separately.
      </p>
      <form className="mt-6 space-y-4" onSubmit={onSubmit}>
        <Input name="full_name" label="Full name" required />
        <Input name="email" type="email" label="Email" required />
        <Input name="phone" type="tel" label="Phone" required />
        <Input name="password" type="password" label="Password" required />
        {error ? <p className="text-sm text-danger">{error}</p> : null}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Creating…" : "Create account"}
        </Button>
      </form>
      <p className="mt-4 text-sm text-muted">
        Already registered?{" "}
        <Link href="/login" className="text-primary">
          Sign in
        </Link>
      </p>
    </Card>
  );
}
