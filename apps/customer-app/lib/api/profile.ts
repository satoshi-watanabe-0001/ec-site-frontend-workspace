/**
 * @fileoverview Profile API service functions
 * @module lib/api/profile
 */

import { apiClient } from './client';
import type { ProfileFormData } from '../schemas/profile.schema';

/**
 * Profile response interface matching backend ProfileResponse
 */
export interface ProfileResponse {
  id: string;
  userId: string;
  name: string;
  phoneNumber?: string;
  postalCode?: string;
  prefecture?: string;
  city?: string;
  streetAddress?: string;
  building?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * API response wrapper interface
 */
export interface ApiResponse<T> {
  status: string;
  message: string;
  data: T;
}

/**
 * Get current user's profile
 * 
 * Calls GET /api/v1/profile endpoint
 * 
 * @returns Profile response with user data
 * @throws {AxiosError} When profile retrieval fails
 */
export const getProfile = async (): Promise<ProfileResponse> => {
  const response = await apiClient.get<ApiResponse<ProfileResponse>>('/api/v1/profile');
  return response.data.data;
};

/**
 * Update current user's profile
 * 
 * Calls PUT /api/v1/profile endpoint
 * 
 * @param data - Profile update request data
 * @returns Updated profile response
 * @throws {AxiosError} When profile update fails
 */
export const updateProfile = async (data: ProfileFormData): Promise<ProfileResponse> => {
  const response = await apiClient.put<ApiResponse<ProfileResponse>>('/api/v1/profile', data);
  return response.data.data;
};
