import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function GuestRoute() {
  const { user, loading } = useAuth();
  if (loading) return <p className="p-8 text-center text-sm text-slate-500">Loading...</p>;
  return user ? <Navigate to="/dashboard" replace /> : <Outlet />;
}
