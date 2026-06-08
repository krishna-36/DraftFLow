import type { AuthUser, LoginResponse } from "@/types/auth";

const TOKEN_KEY = "token";
const USER_KEY = "draftflow:user";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser(): AuthUser | null {
  const value = localStorage.getItem(USER_KEY);

  if (!value) {
    return null;
  }

  try {
    return JSON.parse(value) as AuthUser;
  } catch {
    localStorage.removeItem(USER_KEY);
    return null;
  }
}

export function storeSession(response: LoginResponse, fallbackEmail: string) {
  localStorage.setItem(TOKEN_KEY, response.token);

  if (response.user) {
    localStorage.setItem(USER_KEY, JSON.stringify(response.user));
    return;
  }

  localStorage.setItem(
    USER_KEY,
    JSON.stringify({
      id: "current-user",
      email: fallbackEmail,
    }),
  );
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}
