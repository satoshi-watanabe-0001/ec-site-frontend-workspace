/**
 * @fileoverview API type definitions for authentication service
 * @module lib/api/types
 */

/**
 * User status enum matching backend User.UserStatus
 */
export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'PENDING_VERIFICATION';

/**
 * User response from backend
 */
export interface UserResponse {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
  emailVerified: boolean;
}

/**
 * Authentication token response from backend
 */
export interface AuthTokenResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
}

/**
 * Registration response from backend
 */
export interface RegistrationResponse {
  status: string;
  message: string;
  data: UserResponse;
  tokens: AuthTokenResponse;
}

/**
 * Login request payload
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Registration request payload matching backend CreateUserRequest
 */
export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

/**
 * API error response structure
 */
export interface ApiErrorResponse {
  status: string;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }> | {
    field: string;
    message: string;
  };
  timestamp: string;
}

/**
 * Generic API response wrapper
 */
export interface ApiResponse<T> {
  data?: T;
  error?: ApiErrorResponse;
}

/**
 * 在庫ステータス
 * 商品の在庫状況を表す
 */
export type InventoryStatus = 'available' | 'low' | 'out_of_stock';

/**
 * 在庫アイテム
 * 商品の在庫情報を表す
 */
export interface InventoryItem {
  id: string;
  productName: string;
  stockLevel: number;
  status: InventoryStatus;
  lastUpdated?: string;
}

/**
 * 在庫一覧レスポンス
 * バックエンドからの在庫一覧取得レスポンス
 */
export interface InventoryListResponse {
  status: string;
  message: string;
  data: InventoryItem[];
}
