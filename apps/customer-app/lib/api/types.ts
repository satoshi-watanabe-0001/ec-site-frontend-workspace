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
 * 価格情報
 * バックエンドAPIから返される製品の価格情報
 */
export interface PriceInfo {
  regularPrice: number;
  campaignPrice?: number;
  monthlyPrice?: number;
}

/**
 * 在庫情報
 * 製品の在庫状況と配送予定日数
 */
export interface AvailabilityInfo {
  inStock: boolean;
  estimatedDeliveryDays?: number;
}

/**
 * キャンペーンバッジ
 * 製品に適用されているキャンペーン情報
 */
export interface CampaignBadge {
  id: string;
  label: string;
  discountAmount?: number;
}

/**
 * カラーオプション
 * 製品の色選択肢
 */
export interface ColorOption {
  name: string;
  code: string;
}

/**
 * 製品カードDTO
 * バックエンドAPIから返される製品情報の構造
 */
export interface ProductCardDto {
  productId: number;
  modelName: string;
  manufacturer: string;
  priceInfo: PriceInfo;
  imageUrl: string;
  storageOptions: string[];
  colorOptions: ColorOption[];
  availability?: AvailabilityInfo;
  campaignBadges?: CampaignBadge[];
}

/**
 * カテゴリ詳細レスポンス
 * /api/v1/products/categories/{categoryCode}のレスポンス構造
 */
export interface CategoryDetailResponse {
  categoryCode: string;
  categoryName: string;
  products: ProductCardDto[];
  totalCount: number;
}

/**
 * フィルタパラメータ
 * カテゴリ製品取得時のクエリパラメータ
 */
export interface FilterParams {
  keyword?: string;
  page?: number;
  size?: number;
  sort?: string;
  order?: 'asc' | 'desc';
}

/**
 * フロントエンド用製品型
 * UIコンポーネントで使用する製品データ構造
 */
export interface Device {
  id: string;
  name: string;
  brand: string;
  price: string;
  campaignPrice?: string;
  monthlyPrice?: string;
  imageUrl: string;
  storageOptions: string[];
  colorOptions: ColorOption[];
  labels: string[];
  inStock: boolean;
}
