import { useCallback, useMemo, useState } from "react";
import { clearSession, getStoredUser, getToken } from "@/lib/auth";

export function useAuth() {
  const [token, setToken] = useState(() => getToken());
  const [user, setUser] = useState(() => getStoredUser());

  const logout = useCallback(() => {
    clearSession();
    setToken(null);
    setUser(null);
  }, []);

  return useMemo(
    () => ({
      isAuthenticated: Boolean(token),
      token,
      user,
      logout,
    }),
    [logout, token, user],
  );
}
