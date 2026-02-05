/**
 * @fileoverview レビューAPIサービス関数
 * @module lib/api/reviews
 * 
 * バックエンドAPIコントラクトが未定義のため、
 * モックデータを使用したプレースホルダー実装
 */

// TODO: バックエンドAPI実装後にapiClientを使用
// import { apiClient } from './client';
import type {
  ReviewResponse,
  ReviewListResponse,
  GetReviewsParams,
  CreateReviewRequest,
  UpdateReviewRequest,
  // TODO: バックエンドAPI実装後にReviewApiResponseを使用
  // ReviewApiResponse,
} from '../types/review.types';

/**
 * モックレビューデータ
 * バックエンドAPI実装後に削除予定
 */
const MOCK_REVIEWS: ReviewResponse[] = [
  {
    id: 'review-001',
    userId: 'user-001',
    product: {
      id: 'product-001',
      name: 'ワイヤレスイヤホン Pro',
      imageUrl: '/images/products/earphones.jpg',
    },
    rating: 5,
    title: '音質が素晴らしい！',
    content: 'ノイズキャンセリング機能が優れており、通勤中でも快適に音楽を楽しめます。バッテリー持ちも良く、一日中使用しても問題ありません。',
    status: 'PUBLISHED',
    helpfulCount: 12,
    createdAt: '2026-01-15T10:30:00Z',
    updatedAt: '2026-01-15T10:30:00Z',
  },
  {
    id: 'review-002',
    userId: 'user-001',
    product: {
      id: 'product-002',
      name: 'スマートウォッチ X',
      imageUrl: '/images/products/smartwatch.jpg',
    },
    rating: 4,
    title: '機能は充実しているが...',
    content: '健康管理機能やスマートフォン連携は非常に便利です。ただ、バッテリーが2日程度しか持たないのが少し残念です。デザインは気に入っています。',
    status: 'PUBLISHED',
    helpfulCount: 8,
    createdAt: '2026-01-20T14:45:00Z',
    updatedAt: '2026-01-21T09:00:00Z',
  },
  {
    id: 'review-003',
    userId: 'user-001',
    product: {
      id: 'product-003',
      name: 'ポータブル充電器 10000mAh',
      imageUrl: '/images/products/charger.jpg',
    },
    rating: 5,
    title: 'コンパクトで大容量',
    content: '軽量でカバンに入れても邪魔にならないサイズ感が良いです。スマートフォンを3回以上フル充電できる容量があり、旅行時に重宝しています。',
    status: 'PUBLISHED',
    helpfulCount: 5,
    createdAt: '2026-02-01T08:15:00Z',
    updatedAt: '2026-02-01T08:15:00Z',
  },
];

/**
 * モックデータを使用してレビュー一覧を返す
 * バックエンドAPI実装後は実際のAPIコールに置き換え
 * 
 * @param params - 取得パラメータ
 * @returns レビュー一覧レスポンス
 */
const getMockReviews = (params: GetReviewsParams): ReviewListResponse => {
  const page = params.page ?? 1;
  const limit = params.limit ?? 10;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  
  let filteredReviews = [...MOCK_REVIEWS];
  
  if (params.status) {
    filteredReviews = filteredReviews.filter(r => r.status === params.status);
  }
  
  if (params.sortBy) {
    filteredReviews.sort((a, b) => {
      const aValue = a[params.sortBy as keyof ReviewResponse];
      const bValue = b[params.sortBy as keyof ReviewResponse];
      if (params.sortOrder === 'asc') {
        return aValue < bValue ? -1 : 1;
      }
      return aValue > bValue ? -1 : 1;
    });
  }
  
  const paginatedReviews = filteredReviews.slice(startIndex, endIndex);
  const totalItems = filteredReviews.length;
  const totalPages = Math.ceil(totalItems / limit);
  
  return {
    reviews: paginatedReviews,
    pagination: {
      currentPage: page,
      totalPages,
      totalItems,
      itemsPerPage: limit,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
};

/**
 * ユーザーのレビュー一覧を取得
 * 
 * GET /api/v1/reviews エンドポイントを呼び出す（将来実装）
 * 現在はモックデータを返す
 * 
 * @param params - 取得パラメータ（ページネーション、フィルタ、ソート）
 * @returns レビュー一覧レスポンス
 * @throws {AxiosError} レビュー取得に失敗した場合
 */
export const getReviews = async (params: GetReviewsParams = {}): Promise<ReviewListResponse> => {
  // TODO: バックエンドAPI実装後に以下のコードに置き換え
  // const response = await apiClient.get<ReviewApiResponse<ReviewListResponse>>('/api/v1/reviews', { params });
  // return response.data.data;
  
  // モックデータを返す（開発用）
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(getMockReviews(params));
    }, 500);
  });
};

/**
 * 特定のレビューを取得
 * 
 * GET /api/v1/reviews/{id} エンドポイントを呼び出す（将来実装）
 * 
 * @param id - レビューID
 * @returns レビューレスポンス
 * @throws {AxiosError} レビュー取得に失敗した場合
 */
export const getReviewById = async (id: string): Promise<ReviewResponse> => {
  // TODO: バックエンドAPI実装後に以下のコードに置き換え
  // const response = await apiClient.get<ReviewApiResponse<ReviewResponse>>(`/api/v1/reviews/${id}`);
  // return response.data.data;
  
  // モックデータを返す（開発用）
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const review = MOCK_REVIEWS.find(r => r.id === id);
      if (review) {
        resolve(review);
      } else {
        reject(new Error('レビューが見つかりません'));
      }
    }, 300);
  });
};

/**
 * 新規レビューを作成
 * 
 * POST /api/v1/reviews エンドポイントを呼び出す（将来実装）
 * 
 * @param data - レビュー作成リクエストデータ
 * @returns 作成されたレビューレスポンス
 * @throws {AxiosError} レビュー作成に失敗した場合
 */
export const createReview = async (data: CreateReviewRequest): Promise<ReviewResponse> => {
  // TODO: バックエンドAPI実装後に以下のコードに置き換え
  // const response = await apiClient.post<ReviewApiResponse<ReviewResponse>>('/api/v1/reviews', data);
  // return response.data.data;
  
  // プレースホルダー実装
  return new Promise((resolve) => {
    setTimeout(() => {
      const newReview: ReviewResponse = {
        id: `review-${Date.now()}`,
        userId: 'user-001',
        product: {
          id: data.productId,
          name: '商品名',
        },
        rating: data.rating,
        title: data.title,
        content: data.content,
        status: 'PUBLISHED',
        helpfulCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      resolve(newReview);
    }, 500);
  });
};

/**
 * レビューを更新
 * 
 * PUT /api/v1/reviews/{id} エンドポイントを呼び出す（将来実装）
 * 
 * @param id - レビューID
 * @param data - レビュー更新リクエストデータ
 * @returns 更新されたレビューレスポンス
 * @throws {AxiosError} レビュー更新に失敗した場合
 */
export const updateReview = async (id: string, data: UpdateReviewRequest): Promise<ReviewResponse> => {
  // TODO: バックエンドAPI実装後に以下のコードに置き換え
  // const response = await apiClient.put<ReviewApiResponse<ReviewResponse>>(`/api/v1/reviews/${id}`, data);
  // return response.data.data;
  
  // プレースホルダー実装
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const review = MOCK_REVIEWS.find(r => r.id === id);
      if (review) {
        const updatedReview: ReviewResponse = {
          ...review,
          ...data,
          updatedAt: new Date().toISOString(),
        };
        resolve(updatedReview);
      } else {
        reject(new Error('レビューが見つかりません'));
      }
    }, 500);
  });
};

/**
 * レビューを削除
 * 
 * DELETE /api/v1/reviews/{id} エンドポイントを呼び出す（将来実装）
 * 
 * @param id - レビューID
 * @throws {AxiosError} レビュー削除に失敗した場合
 */
export const deleteReview = async (id: string): Promise<void> => {
  // TODO: バックエンドAPI実装後に以下のコードに置き換え
  // await apiClient.delete(`/api/v1/reviews/${id}`);
  
  // プレースホルダー実装
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const reviewIndex = MOCK_REVIEWS.findIndex(r => r.id === id);
      if (reviewIndex !== -1) {
        resolve();
      } else {
        reject(new Error('レビューが見つかりません'));
      }
    }, 300);
  });
};
