import { ENDPOINTS } from "#/common/endpoint";
import { apiClient } from "#/lib/request";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  user?: {
    id: string;
    email: string;
    name?: string;
  };
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface RegisterResponse {
  message?: string;
  user?: {
    id: string;
    email: string;
    name?: string;
  };
}

export const loginApi = async (data: LoginPayload): Promise<LoginResponse> => {
  return await apiClient.post<LoginResponse>(ENDPOINTS.AUTH.LOGIN, data);
};

export const registerApi = async (
  data: RegisterPayload,
): Promise<RegisterResponse> => {
  return await apiClient.post<RegisterResponse>(ENDPOINTS.AUTH.REGISTER, data);
};

/** The service refuses anything shorter. */
export const MIN_PASSWORD = 8;

export const forgotApi = async (data: { email: string }) =>
  await apiClient.post(ENDPOINTS.AUTH.FORGOT, data);

/** Which account a link from the email is for. It does not use up the link. */
export const resetAccountApi = async (data: { token: string }) =>
  await apiClient.post<{ email: string }>(ENDPOINTS.AUTH.RESET_ACCOUNT, data);

export const resetApi = async (data: { token: string; password: string }) =>
  await apiClient.post<{ message: string; email?: string }>(
    ENDPOINTS.AUTH.RESET,
    data,
  );

export const changePasswordApi = async (data: {
  current: string;
  password: string;
}) => await apiClient.post(ENDPOINTS.AUTH.PASSWORD, data);
