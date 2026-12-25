import { PageContainer } from "@/components/common/layout/page-container";
import { ThemeToggle } from "@/components/common/theme";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen items-center bg-background">
      <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
        <ThemeToggle compact />
      </div>
      <PageContainer className="max-w-md py-12">{children}</PageContainer>
    </div>
  );
}
