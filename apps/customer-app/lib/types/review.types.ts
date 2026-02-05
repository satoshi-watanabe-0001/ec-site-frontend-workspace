/**
 * @fileoverview レビュー関連の型定義
 * @module lib/types/review
 * 
 * バックエンドAPIコントラクトが未定義のため、
 * 合理的な想定に基づいたプレースホルダー型を定義
 */

/**
 * レビューステータス
 */
export type ReviewStatus = 'PUBLISHED' | 'DRAFT' | 'HIDDEN' | 'DELETED';

/**
 * レビュー評価（1-5の星評価）
 */
export type ReviewRating = 1 | 2 | 3 | 4 | 5;

/**
 * 商品情報（レビューに紐づく商品の基本情報）
 */
export interface ReviewProductInfo {
  id: string;
  name: string;
  imageUrl?: string;
}

/**
 * レビューレスポンスインターフェース
 * バックエンドのReviewResponseに対応する想定
 */
export interface ReviewResponse {
  id: string;
  userId: string;
  product: ReviewProductInfo;
  rating: ReviewRating;
  title: string;
  content: string;
  status: ReviewStatus;
  helpfulCount: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * レビュー一覧取得リクエストパラメータ
 */
export interface GetReviewsParams {
  page?: number;
  limit?: number;
  status?: ReviewStatus;
  sortBy?: 'createdAt' | 'updatedAt' | 'rating';
  sortOrder?: 'asc' | 'desc';
}

/**
 * ページネーション情報
 */
export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

/**
 * レビュー一覧レスポンス
 */
export interface ReviewListResponse {
  reviews: ReviewResponse[];
  pagination: PaginationInfo;
}

/**
 * レビュー作成リクエスト
 */
export interface CreateReviewRequest {
  productId: string;
  rating: ReviewRating;
  title: string;
  content: string;
}

/**
 * レビュー更新リクエスト
 */
export interface UpdateReviewRequest {
  rating?: ReviewRating;
  title?: string;
  content?: string;
}

/**
 * APIレスポンスラッパー
 */
export interface ReviewApiResponse<T> {
  status: string;
  message: string;
  data: T;
}
