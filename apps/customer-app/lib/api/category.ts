/**
 * @fileoverview カテゴリ製品API
 * @module lib/api/category
 * 
 * カテゴリ別製品一覧を取得するAPIサービス
 * バックエンドの/api/v1/products/categories/{categoryCode}エンドポイントを呼び出す
 */

import { apiClient, extractErrorMessage } from './client';
import type { CategoryDetailResponse, FilterParams } from './types';

/**
 * カテゴリ別製品一覧を取得
 * 
 * @param categoryCode - カテゴリコード（例: 'iphone', 'android', 'docomo-certified'）
 * @param filters - フィルタパラメータ（オプション）
 * @returns カテゴリ詳細レスポンス
 * @throws APIエラー時にエラーメッセージをスロー
 */
export const getCategoryProducts = async (
  categoryCode: string,
  filters?: FilterParams
): Promise<CategoryDetailResponse> => {
  try {
    const params = new URLSearchParams();

    if (filters) {
      if (filters.keyword) params.append('keyword', filters.keyword);
      if (filters.page !== undefined) params.append('page', filters.page.toString());
      if (filters.size !== undefined) params.append('size', filters.size.toString());
      if (filters.sort) params.append('sort', filters.sort);
      if (filters.order) params.append('order', filters.order);
    }

    const queryString = params.toString();
    const url = `/api/v1/products/categories/${categoryCode}${queryString ? `?${queryString}` : ''}`;

    const response = await apiClient.get<{ data: CategoryDetailResponse }>(url);

    return response.data.data;
  } catch (error) {
    const errorMessage = extractErrorMessage(error);
    console.error(`カテゴリ製品の取得に失敗しました: ${errorMessage}`);
    throw new Error(errorMessage);
  }
};
