import type { ReactNode } from "react";
import type { NavItem } from "@/config/navigation";

export type DashboardShellProps = {
  title: string;
  nav: NavItem[];
  children: ReactNode;
};
