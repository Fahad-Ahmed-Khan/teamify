import { RootState } from "@/store/store";
import { useSelector } from "react-redux";

export const useAuth = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  return user
    ? { user: user, isAuthenticated: true }
    : { user: null, isAuthenticated: false };
};
