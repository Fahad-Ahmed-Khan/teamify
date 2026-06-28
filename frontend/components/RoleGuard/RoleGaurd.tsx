import { Role } from "@/constant/role";
import { RootState } from "@/store/store";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";
import { useSelector } from "react-redux";

type RoleGuardProps = {
  allowedRoles: Role[];
  children: ReactNode;
};

export const RoleGuard = ({ allowedRoles, children }: RoleGuardProps) => {
  const user = useSelector((state: RootState) => state.auth.user);
  const userRole = user?.role as Role;
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.replace("/login");
    } else if (!allowedRoles.includes(userRole)) {
      router.replace("/unauthorized");
    }
  }, [allowedRoles, router, user, userRole]);

  if (!user || !allowedRoles.includes(userRole)) return null;

  return <>{children}</>;
};
