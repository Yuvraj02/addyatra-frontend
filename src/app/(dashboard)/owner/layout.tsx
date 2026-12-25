import { RequireSession } from "@/components/common/auth/require-session";
import { DashboardShell } from "@/components/common/layout/dashboard-shell";
import { ownerNav } from "@/config/navigation";
import { ROLES } from "@/lib/constants/roles";

export default function OwnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireSession role={ROLES.OWNER}>
      <DashboardShell title="Owner" nav={ownerNav}>
        {children}
      </DashboardShell>
    </RequireSession>
  );
}
