"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { PageContainer } from "@/components/common/layout/page-container";
import { ThemeToggle } from "@/components/common/theme";
import { Button } from "@/components/common/ui/button";
import { cn } from "@/lib/utils/cn";
import { authLinks, marketingNav } from "../../config/navigation";
import { BrandMark } from "../brand-mark";

export function MarketingNavbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[border-color,box-shadow,background-color] duration-200",
        scrolled
          ? "marketing-nav-shell border-border shadow-sm"
          : "border-transparent bg-navigation/85",
      )}
    >
      <PageContainer className="flex h-16 items-center justify-between gap-3">
        <BrandMark />

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Primary"
        >
          {marketingNav.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground/85 transition-colors hover:bg-surface hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle compact />
          <Link
            href={authLinks.login.href}
            className="rounded-md px-3 py-2 text-sm font-medium text-foreground/85 transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {authLinks.login.label}
          </Link>
          <Link href={authLinks.getStarted.href}>
            <Button size="md">{authLinks.getStarted.label}</Button>
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle compact />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close" : "Menu"}</span>
            <span aria-hidden className="flex flex-col gap-1.5">
              <span
                className={cn(
                  "block h-0.5 w-5 bg-foreground transition-transform",
                  open && "translate-y-2 rotate-45",
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-5 bg-foreground transition-opacity",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-5 bg-foreground transition-transform",
                  open && "-translate-y-2 -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </PageContainer>

      <div
        id={menuId}
        className={cn(
          "border-t border-border bg-navigation lg:hidden",
          open ? "block" : "hidden",
        )}
      >
        <PageContainer className="flex max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto py-4">
          {marketingNav.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={close}
              className="rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-3 grid gap-2 border-t border-border pt-4">
            <div className="flex items-center justify-between gap-3 rounded-md border border-border bg-surface px-3 py-3">
              <span className="text-sm font-medium text-foreground">
                Appearance
              </span>
              <ThemeToggle />
            </div>
            <Link href={authLinks.login.href} onClick={close}>
              <Button variant="secondary" className="w-full" size="lg">
                {authLinks.login.label}
              </Button>
            </Link>
            <Link href={authLinks.getStarted.href} onClick={close}>
              <Button className="w-full" size="lg">
                {authLinks.getStarted.label}
              </Button>
            </Link>
          </div>
        </PageContainer>
      </div>
    </header>
  );
}
