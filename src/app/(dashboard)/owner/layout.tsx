import { DashboardShell } from "@/components/common/layout/dashboard-shell";
import { ownerNav } from "@/config/navigation";

export default function OwnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell title="Owner" nav={ownerNav}>
      {children}
    </DashboardShell>
  );
}
