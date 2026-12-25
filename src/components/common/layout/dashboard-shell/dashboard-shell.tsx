"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/common/ui/button";
import { cn } from "@/lib/utils/cn";
import { typography } from "@/config/typography";
import { clearSession } from "@/lib/auth/session";
import type { DashboardShellProps } from "./dashboard-shell.types";

export function DashboardShell({ title, nav, children }: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);

  function onLogout() {
    setLogoutError(null);
    try {
      clearSession();
      setOpen(false);
      router.replace("/login");
    } catch {
      setLogoutError("Could not sign out. Try again.");
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-30 flex h-dvh w-64 shrink-0 flex-col border-r border-border bg-surface p-5 transition-transform lg:sticky lg:top-0 lg:self-start lg:translate-x-0",
            open ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              AddYatra
            </p>
            <h1 className={cn(typography.h4, "mt-2")}>{title}</h1>
          </div>
          <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
            {nav.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm transition-colors",
                    active
                      ? "brand-gradient text-white"
                      : "text-foreground hover:bg-background",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 border-t border-border pt-4">
            {logoutError ? (
              <p className="mb-2 text-xs text-danger">{logoutError}</p>
            ) : null}
            <Button
              type="button"
              variant="secondary"
              className="w-full"
              onClick={onLogout}
            >
              Log out
            </Button>
          </div>
        </aside>

        {open ? (
          <button
            aria-label="Close navigation"
            className="fixed inset-0 z-20 bg-foreground/30 lg:hidden"
            onClick={() => setOpen(false)}
          />
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center justify-between border-b border-border bg-surface px-4 py-3 lg:px-8">
            <button
              type="button"
              className="rounded-md border border-border px-3 py-1.5 text-sm lg:hidden"
              onClick={() => setOpen(true)}
            >
              Menu
            </button>
            <p className="text-sm text-muted">Operational dashboard</p>
          </header>
          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
