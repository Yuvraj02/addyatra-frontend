import { DashboardShell } from "@/components/common/layout/dashboard-shell";
import { customerNav } from "@/config/navigation";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell title="Customer" nav={customerNav}>
      {children}
    </DashboardShell>
  );
}
