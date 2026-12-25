export type NavItem = {
  label: string;
  href: string;
};

export const customerNav: NavItem[] = [
  { label: "Dashboard", href: "/customer/dashboard" },
  { label: "Bookings", href: "/customer/bookings" },
  { label: "Advertisements", href: "/customer/advertisements" },
  { label: "Routes", href: "/customer/routes" },
  { label: "Analytics", href: "/customer/analytics" },
  { label: "Settings", href: "/customer/settings" },
];

export const ownerNav: NavItem[] = [
  { label: "Dashboard", href: "/owner/dashboard" },
  { label: "Vehicles", href: "/owner/vehicles" },
  { label: "Drivers", href: "/owner/drivers" },
  { label: "Bookings", href: "/owner/bookings" },
  { label: "Businesses", href: "/owner/businesses" },
  { label: "Routes", href: "/owner/routes" },
  { label: "Advertisements", href: "/owner/advertisements" },
  { label: "Analytics", href: "/owner/analytics" },
  { label: "Settings", href: "/owner/settings" },
];
