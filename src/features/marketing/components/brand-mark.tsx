import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { brand } from "../config/content";

type BrandMarkProps = {
  className?: string;
  href?: string;
  tone?: "default" | "inverse";
};

export function BrandMark({
  className,
  href = "/",
  tone = "default",
}: BrandMarkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2.5 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        className,
      )}
      aria-label={`${brand.name} home`}
    >
      <Image
        src="/brand/addyatra-mark.svg"
        alt=""
        width={36}
        height={36}
        className="h-9 w-9"
        priority
      />
      <span
        className={cn(
          "text-lg font-semibold tracking-tight",
          tone === "inverse" ? "text-white" : "text-foreground",
        )}
      >
        {brand.name}
      </span>
    </Link>
  );
}
