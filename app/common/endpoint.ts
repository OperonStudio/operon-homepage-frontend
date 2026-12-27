export const ENDPOINTS = {
  AUTH: {
    LOGIN: "/api/auth/login",
    REGISTER: "/api/auth/register",
    REFRESH: "/api/auth/refresh",
    LOGOUT: "/api/auth/logout",
    FORGOT: "/api/auth/forgot",
    RESET: "/api/auth/reset",
    RESET_ACCOUNT: "/api/auth/reset/account",
    PASSWORD: "/api/auth/password",
  },
} as const;
