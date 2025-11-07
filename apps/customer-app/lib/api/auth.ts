/**
 * @fileoverview Authentication API service functions
 * @module lib/api/auth
 */

import { apiClient } from './client';
import type {
  LoginRequest,
  RegisterRequest,
  RegistrationResponse,
} from './types';

/**
 * Register a new user account
 * 
 * Calls POST /api/v1/auth/register endpoint
 * 
 * @param data - Registration request data
 * @returns Registration response with user data and JWT tokens
 * @throws {AxiosError} When registration fails
 */
export const registerUser = async (
  data: RegisterRequest
): Promise<RegistrationResponse> => {
  const response = await apiClient.post<RegistrationResponse>(
    '/api/v1/auth/register',
    data
  );
  return response.data;
};

/**
 * Login with email and password
 * 
 * Note: POST /api/v1/auth/login endpoint is not yet implemented in backend
 * This function is prepared for future implementation
 * 
 * @param data - Login request data
 * @returns Registration response with user data and JWT tokens
 * @throws {AxiosError} When login fails
 */
export const loginUser = async (
  data: LoginRequest
): Promise<RegistrationResponse> => {
  const response = await apiClient.post<RegistrationResponse>(
    '/api/v1/auth/login',
    data
  );
  return response.data;
};

/**
 * Refresh access token using refresh token
 * 
 * Note: This endpoint is not yet implemented in backend
 * This function is prepared for future implementation
 * 
 * @param refreshToken - Refresh token
 * @returns New authentication tokens
 * @throws {AxiosError} When token refresh fails
 */
export const refreshAccessToken = async (
  refreshToken: string
): Promise<{ accessToken: string; expiresIn: number }> => {
  const response = await apiClient.post<{ accessToken: string; expiresIn: number }>(
    '/api/v1/auth/refresh',
    { refreshToken }
  );
  return response.data;
};

/**
 * Logout user and invalidate tokens
 * 
 * Note: This endpoint is not yet implemented in backend
 * This function is prepared for future implementation
 * 
 * @throws {AxiosError} When logout fails
 */
export const logoutUser = async (): Promise<void> => {
  await apiClient.post('/api/v1/auth/logout');
};
