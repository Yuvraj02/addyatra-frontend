export const ROLES = {
  CUSTOMER: "CUSTOMER",
  DRIVER: "DRIVER",
  OWNER: "OWNER",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];
