import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { getToken } from "@/lib/auth";

export function ProtectedRoute({ children }: { children: ReactNode }) {
  if (!getToken()) {
    return <Navigate replace to="/" />;
  }

  return children;
}
