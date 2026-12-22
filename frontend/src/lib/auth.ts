export const AUTH_TOKEN_KEY = "taskflow.authToken";
export const AUTH_USER_KEY = "taskflow.authUser";
const AUTH_EXPIRES_KEY = "taskflow.authExpiresAt";
const MOCK_SESSION_DURATION_MS = 12 * 60 * 60 * 1000;

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  const token = window.localStorage.getItem(AUTH_TOKEN_KEY);
  const expiresAt = Number(window.localStorage.getItem(AUTH_EXPIRES_KEY));
  if (!token || !Number.isFinite(expiresAt) || expiresAt <= Date.now()) {
    clearAuthSession();
    return null;
  }
  return token;
}

export function getAuthUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  const value = window.localStorage.getItem(AUTH_USER_KEY);
  if (!value) return null;

  try {
    return JSON.parse(value) as AuthUser;
  } catch {
    return null;
  }
}

export function setAuthSession(user: AuthUser, mockToken?: string) {
  if (mockToken) {
    window.localStorage.setItem(AUTH_TOKEN_KEY, mockToken);
    window.localStorage.setItem(
      AUTH_EXPIRES_KEY,
      String(Date.now() + MOCK_SESSION_DURATION_MS),
    );
  } else {
    window.localStorage.removeItem(AUTH_TOKEN_KEY);
    window.localStorage.removeItem(AUTH_EXPIRES_KEY);
  }
  window.localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
}

export function clearAuthSession() {
  window.localStorage.removeItem(AUTH_TOKEN_KEY);
  window.localStorage.removeItem(AUTH_EXPIRES_KEY);
  window.localStorage.removeItem(AUTH_USER_KEY);
}
