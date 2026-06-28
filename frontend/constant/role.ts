export const ROLES = {
  ADMIN: "admin",
  INVESTOR: "investor",
  FOUNDER: "founder",
  SKILLER: "skiller",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];
