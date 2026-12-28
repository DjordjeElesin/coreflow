import { Loading } from "@/components/Loading";
import { useAppSelector } from "@/store/store";
import { Navigate } from "react-router-dom";

export const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const user = useAppSelector((state) => state.auth.user);
  const isInitializing = useAppSelector((state) => state.auth.isInitializing);

  if (isInitializing) return <Loading />;
  if (user) return <Navigate to="/dashboard" replace />;

  return children;
};
