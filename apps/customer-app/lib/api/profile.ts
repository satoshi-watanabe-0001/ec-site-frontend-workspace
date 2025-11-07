/**
 * @fileoverview プロフィールAPIサービス関数
 * @module lib/api/profile
 */

import { apiClient } from './client';
import type { ProfileFormData } from '../schemas/profile.schema';

/**
 * バックエンドのProfileResponseに対応するプロフィールレスポンスインターフェース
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
 * APIレスポンスラッパーインターフェース
 */
export interface ApiResponse<T> {
  status: string;
  message: string;
  data: T;
}

/**
 * 現在のユーザーのプロフィールを取得
 * 
 * GET /api/v1/profile エンドポイントを呼び出す
 * 
 * @returns ユーザーデータを含むプロフィールレスポンス
 * @throws {AxiosError} プロフィール取得に失敗した場合
 */
export const getProfile = async (): Promise<ProfileResponse> => {
  const response = await apiClient.get<ApiResponse<ProfileResponse>>('/api/v1/profile');
  return response.data.data;
};

/**
 * 現在のユーザーのプロフィールを更新
 * 
 * PUT /api/v1/profile エンドポイントを呼び出す
 * 
 * @param data - プロフィール更新リクエストデータ
 * @returns 更新されたプロフィールレスポンス
 * @throws {AxiosError} プロフィール更新に失敗した場合
 */
export const updateProfile = async (data: ProfileFormData): Promise<ProfileResponse> => {
  const response = await apiClient.put<ApiResponse<ProfileResponse>>('/api/v1/profile', data);
  return response.data.data;
};
