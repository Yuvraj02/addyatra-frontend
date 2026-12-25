import Link from "next/link";
import { PageContainer } from "@/components/common/layout/page-container";
import { typography } from "@/config/typography";
import { cn } from "@/lib/utils/cn";
import { brand, contact } from "../../config/content";
import {
  footerAccount,
  footerExplore,
  footerLegal,
} from "../../config/navigation";
import { BrandMark } from "../brand-mark";

export function MarketingFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-footer">
      <PageContainer className="py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="max-w-sm">
            <BrandMark />
            <p className={cn(typography.small, "mt-4 text-muted")}>
              {brand.shortDescription}
            </p>
          </div>

          <div>
            <p className={typography.label}>Explore</p>
            <ul className="mt-4 space-y-2">
              {footerExplore.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-sm text-foreground/85 transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={typography.label}>Account</p>
            <ul className="mt-4 space-y-2">
              {footerAccount.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-sm text-foreground/85 transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={typography.label}>Contact</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={contact.phoneHref}
                  className="text-foreground/85 transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={contact.emailHref}
                  className="break-all text-foreground/85 transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className={typography.caption}>
            © {year} {brand.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {footerLegal.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="text-xs text-muted transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>
    </footer>
  );
}
