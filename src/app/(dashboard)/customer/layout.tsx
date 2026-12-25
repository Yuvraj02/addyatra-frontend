import { RequireSession } from "@/components/common/auth/require-session";
import { DashboardShell } from "@/components/common/layout/dashboard-shell";
import { customerNav } from "@/config/navigation";
import { ROLES } from "@/lib/constants/roles";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireSession role={ROLES.CUSTOMER}>
      <DashboardShell title="Customer" nav={customerNav}>
        {children}
      </DashboardShell>
    </RequireSession>
  );
}
